# Make a four-shot lesson

[Open the editor](https://yuxuan6426.github.io/teaching-experiment-video/?lang=en) · [MP4](https://yuxuan6426.github.io/teaching-experiment-video/media/light.mp4) · [Shot notes](../examples/rgb/lesson.json) · [中文](light-lab.md)

Pause at eight seconds. Ask students to predict what will happen where all three beams overlap. Bring in the blue channel, then remove it. Which regions return to yellow? This original RGB simulation uses four cue tones. Use the on-screen questions for discussion. It contains no recorded experiment or spoken narration.

For your own lesson, choose a video you have permission to use. Set the source in and out points. Write down the visible action and result separately from your explanation. Note any limits due to lighting or camera exposure. Export both CSVs before reloading, closing the tab or replacing your clip. The page only plays the file through a local object URL. No transfer or browser storage is required. Keep a local mapping of the generic source alias to your original file. The exporter prefixes formula-like text with an apostrophe. Import notes as text.

## Reproduce the edit

Use Python 3.11+ in a repository checkout. The checker uses the standard library.

```sh
python -B tools/cutlist.py demo --lang en --export ../rgb-notes
python -B tools/cutlist.py check ../rgb-notes/index.csv ../rgb-notes/shots.csv --duration-us 16000000
```

You should see four rows in each table and a 16,000,000 µs timeline. To check a browser export, use the actual paths and the full source duration. The checker expects the same row order, one source, contiguous cuts at normal speed and half-open time intervals. It reads only the tables. It cannot verify physical claims or replace a playback review.

Both files match the headers produced by [project.py](../scripts/project.py). Review permissions, restore the source alias locally and merge rows into `evidence/index.csv` and `storyboard/shots.csv`. Keep existing rows in a project that has already started. Generated shots are marked `illustration`, your selections are marked `needs-review`, and narration IDs stay empty until you have real audio.

## Render the original animation and check the result

Install Pillow 11+ and provide FFmpeg with libx264, AAC, VP9 and Opus, plus ffprobe. Choose a new directory outside the repository.

```sh
python -B tools/render_light.py ../rgb-preview
python -B scripts/media_audit.py ../rgb-preview/light.mp4 --expected-duration 16 --max-bytes 4000000 --report ../rgb-preview/check.json
```

The [sample report](../examples/rgb/check-mp4.json) refers to the published MP4. Local encoders may produce different bytes. Inspect both tracks, duration and full decode status. Play the transitions near 0, 4, 8 and 12 seconds. A classroom film also needs a review of what was actually visible and audible and how well it matches the narration, captions and timing.

The original example, its code, cue tones and generated clip follow the repository [MIT license](../LICENSE). Keep the attribution and license notice. The five existing course films are linked on their original platform. See [rights and provenance](assets-and-licenses.md). These repository tools are separate from the original 1.1.0 release files.
