from __future__ import annotations

import json
import re
from pathlib import Path


FILM = Path(__file__).resolve().parents[1]


def stamp(seconds: float) -> str:
    millis = max(0, round(seconds * 1000))
    hours, millis = divmod(millis, 3_600_000)
    minutes, millis = divmod(millis, 60_000)
    secs, millis = divmod(millis, 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d}.{millis:03d}"


def main() -> None:
    data = json.loads((FILM / "words.json").read_text(encoding="utf-8"))
    words = data["words"]
    script = (FILM / "script.txt").read_text(encoding="utf-8")
    matches = list(re.finditer(r"[A-Za-z0-9]+(?:['’][A-Za-z0-9]+)*", script))
    if len(matches) != len(words):
        raise SystemExit(f"Locked script has {len(matches)} words; alignment has {len(words)}")

    display_tokens: list[str] = []
    for index, match in enumerate(matches):
        next_start = matches[index + 1].start() if index + 1 < len(matches) else len(script)
        token = script[match.start():next_start]
        display_tokens.append(re.sub(r"\s+", " ", token).strip())

    cues: list[tuple[float, float, str]] = []
    start = 0
    while start < len(words):
        end = start
        while end + 1 < len(words):
            count = end - start + 1
            duration = words[end]["end"] - words[start]["start"]
            sentence_end = bool(re.search(r"[.!?][\"']?$", display_tokens[end]))
            if count >= 8 or duration >= 3.8 or (sentence_end and count >= 4):
                break
            if words[end + 1]["paragraph"] != words[start]["paragraph"]:
                break
            end += 1
        text = " ".join(display_tokens[start:end + 1]).strip()
        cues.append((words[start]["start"], max(words[end]["end"], words[start]["start"] + 0.6), text))
        start = end + 1

    lines = ["WEBVTT", ""]
    for cue_start, cue_end, text in cues:
        lines.extend([f"{stamp(cue_start)} --> {stamp(cue_end)}", text, ""])
    (FILM / "packaging" / "captions.en.vtt").write_text("\n".join(lines), encoding="utf-8")
    print(f"WROTE {len(cues)} captions")


if __name__ == "__main__":
    main()
