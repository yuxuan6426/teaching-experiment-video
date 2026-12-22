"""Verify the runtime source against the submitted Lenovo release baseline."""
from __future__ import annotations

import argparse
import hashlib
import json
import re
from pathlib import Path
import sys
import zipfile


SOURCE_ROOTS = ("assets", "references", "scripts")


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def normalize(data: bytes) -> bytes:
    """Only CRLF -> LF is permitted; no whitespace or content rewriting."""
    return data.replace(b"\r\n", b"\n")


def adapted_skill(data: bytes, version: str) -> bytes:
    value = normalize(data)
    parts = value.split(b"---\n", 2)
    if len(parts) != 3 or parts[0]:
        raise ValueError("SKILL.md must start with YAML front matter")
    old = f"version: {version}\n".encode()
    if parts[1].splitlines(keepends=True).count(old) != 1:
        raise ValueError("Expected exactly one top-level upstream version field")
    parts[1] = parts[1].replace(old, f'metadata:\n  version: "{version}"\n'.encode(), 1)
    return b"---\n".join(parts)


def source_files(root: Path) -> set[str]:
    paths = {"SKILL.md"} if (root / "SKILL.md").is_file() else set()
    for directory in SOURCE_ROOTS:
        parent = root / directory
        if parent.exists():
            paths.update(p.relative_to(root).as_posix() for p in parent.rglob("*") if p.is_file())
    return paths


def verify(root: Path, baseline: dict, archive: Path | None = None) -> dict:
    errors = []
    records = baseline.get("files") if isinstance(baseline, dict) else None
    if not isinstance(records, list) or not records or not isinstance(baseline.get("version"), str):
        raise ValueError("Expected a version and a non-empty file list")
    expected = {}
    for item in records:
        if not isinstance(item, dict) or not isinstance(item.get("path"), str):
            raise ValueError("Expected one source path per record")
        name = item["path"]
        if name in expected or not name or name != Path(name).as_posix() or (
                name != "SKILL.md" and ("/" not in name or name.split("/")[0] not in SOURCE_ROOTS)
        ) or ".." in Path(name).parts or chr(92) in name:
            raise ValueError("Duplicate or invalid source path in baseline")
        for key in ("lenovo_sha256", "github_lf_sha256"):
            if not isinstance(item.get(key), str) or not re.fullmatch("[0-9a-f]{64}", item[key]):
                raise ValueError(f"Expected a full {key} value")
        expected[name] = item
    if "SKILL.md" not in expected:
        raise ValueError("Missing skill entry point in baseline")
    release = baseline.get("lenovo_archive")
    if not isinstance(release, dict) or not isinstance(release.get("sha256"), str) or not re.fullmatch(
        "[0-9a-f]{64}", release["sha256"]
    ) or type(release.get("bytes")) is not int or release["bytes"] < 1:
        raise ValueError("Expected a valid archive size and digest")
    if release.get("file_count", len(records)) != len(records):
        raise ValueError("Archive count does not match the baseline")
    actual = source_files(root)
    for name in sorted(set(expected) - actual):
        errors.append({"kind": "missing", "path": name})
    for name in sorted(actual - set(expected)):
        errors.append({"kind": "unexpected_source", "path": name})
    for name in sorted(actual & set(expected)):
        path = root / name
        if path.is_symlink() or root.resolve() not in path.resolve().parents:
            errors.append({"kind": "source_path", "path": name})
            continue
        if digest(normalize(path.read_bytes())) != expected[name]["github_lf_sha256"]:
            errors.append({"kind": "content_drift", "path": name})
    if archive is not None:
        raw = archive.read_bytes()
        if digest(raw) != baseline["lenovo_archive"]["sha256"]:
            errors.append({"kind": "archive_sha256"})
        if len(raw) != baseline["lenovo_archive"]["bytes"]:
            errors.append({"kind": "archive_size"})
        try:
            with zipfile.ZipFile(archive) as package:
                names = [i.filename for i in package.infolist() if not i.is_dir()]
                if len(names) != len(set(names)) or set(names) != set(expected):
                    errors.append({"kind": "archive_inventory"})
                for name in sorted(set(names) & set(expected)):
                    upstream = package.read(name)
                    if digest(upstream) != expected[name]["lenovo_sha256"]:
                        errors.append({"kind": "archive_content", "path": name})
                    adapted = adapted_skill(upstream, baseline["version"]) if name == "SKILL.md" else normalize(upstream)
                    if digest(adapted) != expected[name]["github_lf_sha256"]:
                        errors.append({"kind": "adaptation_mismatch", "path": name})
        except (zipfile.BadZipFile, ValueError) as exc:
            errors.append({"kind": "archive_format", "detail": str(exc)})
    return {"ok": not errors, "version": baseline["version"], "checked_source_files": len(expected),
            "archive_checked": archive is not None, "errors": errors}


def main() -> int:
    repo = Path(__file__).resolve().parents[1]
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=repo)
    parser.add_argument("--baseline", type=Path, default=repo / "docs/release-baseline.json")
    parser.add_argument("--archive", type=Path, help="Original Lenovo ZIP, copied without repacking")
    args = parser.parse_args()
    try:
        result = verify(args.root, json.loads(args.baseline.read_text(encoding="utf-8")), args.archive)
    except (OSError, ValueError, KeyError) as exc:
        result = {"ok": False, "errors": [{"kind": "input_error", "detail": str(exc)}]}
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if result["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
