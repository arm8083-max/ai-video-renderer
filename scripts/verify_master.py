from __future__ import annotations

import argparse
import json
import re
import subprocess
from pathlib import Path


def run(command: list[str]) -> subprocess.CompletedProcess[str]:
    return subprocess.run(command, text=True, capture_output=True, check=False)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--video", type=Path, required=True)
    parser.add_argument("--report", type=Path, required=True)
    parser.add_argument("--frames-dir", type=Path, required=True)
    parser.add_argument("--expected-duration", type=float, required=True)
    args = parser.parse_args()

    probe = run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_format",
            "-show_streams",
            "-of",
            "json",
            str(args.video),
        ]
    )
    if probe.returncode:
        raise RuntimeError(probe.stderr)
    media = json.loads(probe.stdout)
    streams = media["streams"]
    video_stream = next(stream for stream in streams if stream["codec_type"] == "video")
    audio_stream = next(stream for stream in streams if stream["codec_type"] == "audio")
    duration = float(media["format"]["duration"])
    fps_num, fps_den = (int(value) for value in video_stream["r_frame_rate"].split("/"))
    fps = fps_num / fps_den

    decode = run(["ffmpeg", "-v", "error", "-i", str(args.video), "-f", "null", "-"])
    black = run(
        [
            "ffmpeg",
            "-hide_banner",
            "-i",
            str(args.video),
            "-vf",
            "blackdetect=d=0.5:pic_th=0.98",
            "-an",
            "-f",
            "null",
            "-",
        ]
    )
    freeze = run(
        [
            "ffmpeg",
            "-hide_banner",
            "-i",
            str(args.video),
            "-vf",
            "freezedetect=n=-50dB:d=3",
            "-an",
            "-f",
            "null",
            "-",
        ]
    )
    loudness = run(
        [
            "ffmpeg",
            "-hide_banner",
            "-i",
            str(args.video),
            "-af",
            "loudnorm=I=-14:LRA=7:TP=-1:print_format=json",
            "-vn",
            "-f",
            "null",
            "-",
        ]
    )
    match = re.search(r'\{\s*"input_i".*?\}', loudness.stderr, re.S)
    loudness_data = json.loads(match.group(0)) if match else {}

    args.frames_dir.mkdir(parents=True, exist_ok=True)
    frame_times = [5, 95, 235, 405, 575, 745, 803]
    for index, timestamp in enumerate(frame_times, start=1):
        frame = run(
            [
                "ffmpeg",
                "-v",
                "error",
                "-ss",
                str(timestamp),
                "-i",
                str(args.video),
                "-frames:v",
                "1",
                "-q:v",
                "2",
                str(args.frames_dir / f"frame-{index:02d}-{timestamp:03d}s.jpg"),
                "-y",
            ]
        )
        if frame.returncode:
            raise RuntimeError(frame.stderr)

    black_events = [line.strip() for line in black.stderr.splitlines() if "black_start:" in line]
    freeze_events = [line.strip() for line in freeze.stderr.splitlines() if "freeze_" in line]
    integrated = float(loudness_data.get("input_i", -99))
    checks = {
        "full_decode_clean": decode.returncode == 0 and not decode.stderr.strip(),
        "resolution_1920x1080": (video_stream.get("width"), video_stream.get("height")) == (1920, 1080),
        "frame_rate_30": abs(fps - 30.0) < 0.001,
        "duration_expected": abs(duration - args.expected_duration) <= 0.5,
        "h264_video": video_stream.get("codec_name") == "h264",
        "aac_audio": audio_stream.get("codec_name") == "aac",
        "integrated_loudness_near_minus_14": -15.5 <= integrated <= -12.5,
        "no_long_black_events": not black_events,
    }
    report = {
        "video": str(args.video),
        "duration_seconds": duration,
        "video_stream": video_stream,
        "audio_stream": audio_stream,
        "loudness": loudness_data,
        "black_events": black_events,
        "freeze_events_for_manual_review": freeze_events,
        "sample_frames": [str(path) for path in sorted(args.frames_dir.glob("*.jpg"))],
        "checks": checks,
    }
    args.report.parent.mkdir(parents=True, exist_ok=True)
    args.report.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2), flush=True)
    if not all(checks.values()):
        failed = [name for name, passed in checks.items() if not passed]
        raise RuntimeError(f"Master verification failed: {', '.join(failed)}")


if __name__ == "__main__":
    main()
