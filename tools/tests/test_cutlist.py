import importlib.util
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("cutlist", ROOT / "tools/cutlist.py")
cuts = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cuts)


class CutlistTests(unittest.TestCase):
    def test_demo_matches_empty_project_templates(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder) / "scratch"
            subprocess.run([sys.executable, "-B", str(ROOT / "scripts/project.py"), "init",
                            "--directory", str(root), "--title", "RGB", "--provider", "manual"],
                           check=True, capture_output=True)
            for file, fields in (("evidence/index.csv", cuts.EVIDENCE), ("storyboard/shots.csv", cuts.SHOTS)):
                self.assertEqual(cuts.load(root / file, fields), [])

    def test_exports_round_trip_and_preserve_existing_tables(self):
        with tempfile.TemporaryDirectory() as folder:
            for lang in ("zh", "en"):
                output = Path(folder) / lang
                a, b, n = cuts.demo(lang)
                a[0]["observed_result"] += ', "R"'
                cuts.export(output, a, b)
                self.assertEqual(cuts.load(output / "index.csv", cuts.EVIDENCE), a)
                self.assertEqual(cuts.load(output / "shots.csv", cuts.SHOTS), b)
                self.assertEqual(cuts.check(a, b, n)["edit_duration_us"], 16000000)
                with self.assertRaises(FileExistsError):
                    cuts.export(output, a, b)

    def test_mismatched_notes_and_empty_fields(self):
        for field, value in (("in_us", "42"), ("observed_result", " "), ("source", "another.mp4"),
                             ("interpretation", None), (None, ["extra"])):
            a, b, n = cuts.demo()
            a[0][field] = value
            with self.assertRaises(ValueError):
                cuts.check(a, b, n)

    def test_gaps_speed_changes_and_duplicate_ids(self):
        for field, value in (("start_us", "4000001"), ("end_us", "7600000"), ("shot_id", "S01"),
                             ("start_us", "1.2"), ("end_us", "-1")):
            a, b, n = cuts.demo()
            b[1][field] = value
            with self.assertRaises(ValueError):
                cuts.check(a, b, n)

    def test_duration_or_row_count_mismatch(self):
        a, b, n = cuts.demo()
        for duration in (0, 1.5, -1, True, n-1):
            with self.assertRaises(ValueError):
                cuts.check(a, b, duration)
        with self.assertRaises(ValueError):
            cuts.check(a[:2], b, n)

    def test_reordered_source_with_continuous_edits(self):
        a, b, n = cuts.demo()
        for rows in (a, b):
            rows[0]["in_us"] = "12000000"
            rows[0]["out_us"] = "16000000"
        self.assertEqual(cuts.check(a[:1], b[:1], n)["edit_duration_us"], 4000000)


if __name__ == "__main__":
    unittest.main()
