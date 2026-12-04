from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / "work" / "ai-labs-hit-the-brakes-2026-12-04"
WORDS_PATH = WORK / "words.json"
SCRIPT_PATH = WORK / "script.md"
OUTPUT_PATH = ROOT / "packaging" / "captions.en.vtt"


def stamp(seconds: float) -> str:
    total_ms = max(0, round(seconds * 1000))
    hours, rem = divmod(total_ms, 3_600_000)
    minutes, rem = divmod(rem, 60_000)
    secs, millis = divmod(rem, 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d}.{millis:03d}"


payload = json.loads(WORDS_PATH.read_text(encoding="utf-8"))
timed_words = payload["words"]
script_tokens = re.findall(r"\S+", SCRIPT_PATH.read_text(encoding="utf-8"))

if len(script_tokens) != len(timed_words):
    raise SystemExit(
        f"Locked script token count {len(script_tokens)} does not match timing count {len(timed_words)}"
    )

cues: list[list[int]] = []
current: list[int] = []
for index, word in enumerate(timed_words):
    current.append(index)
    next_word = timed_words[index + 1] if index + 1 < len(timed_words) else None
    duration = word["end"] - timed_words[current[0]]["start"]
    pause = (next_word["start"] - word["end"]) if next_word else 999
    paragraph_break = bool(next_word and next_word["paragraph"] != word["paragraph"])
    sentence_end = script_tokens[index].rstrip().endswith((".", "?", "!"))
    if (
        len(current) >= 11
        or duration >= 3.8
        or paragraph_break
        or pause >= 0.72
        or (sentence_end and len(current) >= 5)
        or next_word is None
    ):
        cues.append(current)
        current = []

lines = ["WEBVTT", ""]
for cue_number, indices in enumerate(cues, start=1):
    first = timed_words[indices[0]]
    last = timed_words[indices[-1]]
    text = " ".join(script_tokens[index] for index in indices)
    lines.extend(
        [
            str(cue_number),
            f"{stamp(first['start'])} --> {stamp(last['end'])}",
            text,
            "",
        ]
    )

OUTPUT_PATH.write_text("\n".join(lines), encoding="utf-8")
print(f"Wrote {len(cues)} cues to {OUTPUT_PATH}")

