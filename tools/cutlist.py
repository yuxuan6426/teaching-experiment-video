"""Rehearse a single-source, 1x teaching edit without a network or a media editor."""
from __future__ import annotations

import argparse
import csv
import json
from pathlib import Path
import re
import sys

DEMO = Path(__file__).resolve().parents[1] / "examples/rgb/lesson.json"
EVIDENCE = "source in_us out_us observed_action observed_result interpretation limits".split()
SHOTS = "shot_id source in_us out_us start_us end_us narration_id on_screen_text status".split()


def demo(lang="zh"):
    data = json.loads(DEMO.read_text(encoding="utf-8"))
    i = int(lang == "en")
    evidence, shots = [], []
    for j, piece in enumerate(data["stages"], 1):
        start, end = str(piece["at"]), str(piece["end"])
        times = [data["source"], start, end]
        notes = [piece[k][i] for k in ("action", "result", "explain")]
        evidence.append(dict(zip(EVIDENCE, [*times, *notes, data["warning"][i]], strict=True)))
        fields = [f"S{j:02d}", *times, start, end, "", piece["cue"][i], "illustration"]
        shots.append(dict(zip(SHOTS, fields, strict=True)))
    return evidence, shots, data["duration_us"]


def load(path, fields):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream, strict=True)
        if reader.fieldnames != fields:
            raise ValueError("Header mismatch, expected " + ",".join(fields))
        return list(reader)


def micros(value):
    if not isinstance(value, str) or not re.fullmatch(r"[0-9]{1,15}", value):
        raise ValueError("Expected non-negative integer microseconds")
    return int(value)


def check(evidence, shots, duration):
    if type(duration) is not int or duration <= 0:
        raise ValueError("Source duration must be a positive integer in microseconds")
    if not shots or len(shots) != len(evidence):
        raise ValueError("Expected one evidence entry per shot")
    cursor, ids, source = 0, set(), None
    for line, (note, cut) in enumerate(zip(evidence, shots, strict=True), 2):
        for row, fields in ((note, EVIDENCE), (cut, SHOTS)):
            if set(row) != set(fields) or any(not isinstance(x, str) for x in row.values()):
                raise ValueError(f"Row {line} has missing or extra fields")
            if any(not row[key].strip() for key in fields if key != "narration_id"):
                raise ValueError(f"Row {line} needs a complete observation, interpretation and edit")
        if cut["shot_id"] in ids:
            raise ValueError(f"Repeated shot ID on row {line}")
        ids.add(cut["shot_id"])
        source = source or cut["source"]
        if cut["source"] != source or any(note[key] != cut[key] for key in ("source", "in_us", "out_us")):
            raise ValueError(f"Source or evidence mismatch on row {line}")
        begin, end, start, finish = (micros(cut[k]) for k in ("in_us", "out_us", "start_us", "end_us"))
        if not (0 <= begin < end <= duration):
            raise ValueError(f"Row {line} falls outside the source or has an empty cut")
        if start != cursor or finish - start != end - begin:
            raise ValueError(f"Row {line} is not a continuous, normal-speed edit")
        cursor = finish
    return dict(shots=len(shots), source_duration_us=duration, edit_duration_us=cursor,
                timing="continuous-1x", evidence_rows=len(evidence), visual_review="required")


def export(folder, evidence, shots):
    folder.mkdir(exist_ok=False)
    for name, fields, rows in (("index.csv", EVIDENCE, evidence), ("shots.csv", SHOTS, shots)):
        with (folder / name).open("x", encoding="utf-8-sig", newline="") as stream:
            writer = csv.DictWriter(stream, fieldnames=fields)
            writer.writeheader()
            writer.writerows(rows)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_subparsers(dest="mode", required=True)
    example = mode.add_parser("demo", help="Check the four-shot RGB example")
    example.add_argument("--lang", choices=("zh", "en"), default="zh")
    example.add_argument("--export", type=Path, help="Create a new adjacent pair of CSV files in a new folder")
    user = mode.add_parser("check", help="Read two CSVs only. Supply the original video duration.")
    user.add_argument("evidence", type=Path)
    user.add_argument("shots", type=Path)
    user.add_argument("--duration-us", type=int, required=True)
    args = parser.parse_args()
    try:
        if args.mode == "demo":
            a, b, length = demo(args.lang)
        else:
            a, b, length = load(args.evidence, EVIDENCE), load(args.shots, SHOTS), args.duration_us
        result = check(a, b, length)
        if args.mode == "demo" and args.export:
            export(args.export, a, b)
    except FileExistsError:
        parser.error("Use a new folder. Existing files were preserved.")
    except (OSError, TypeError, ValueError, KeyError, IndexError, csv.Error) as exc:
        parser.error(str(exc))
    print(json.dumps(result))


if __name__ == "__main__":
    sys.exit(main())
