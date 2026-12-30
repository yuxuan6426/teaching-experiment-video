[简体中文](README.md) · [Product tour](https://yuxuan6426.github.io/teaching-experiment-video/?lang=en) · [Source lookup](docs/agent.en.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg">
  <img src="docs/reuse/cover-en-light.svg" width="100%" alt="From observations to a cut list · 4 shots  /  16 s  /  24 fps">
</picture>

# Teaching Experiment Video

Turn a classroom recording into a sequence students can follow. Try the 16-second RGB example or open an authorized local video. Record the action, observation and explanation separately. Export two timed CSVs for the next steps in narration, captions and editing.

[Open the editor](https://yuxuan6426.github.io/teaching-experiment-video/?lang=en) · [Watch the RGB example](https://yuxuan6426.github.io/teaching-experiment-video/media/light.mp4) · [Reproduce both tables](docs/light-lab.en.md) · [Skill entry](SKILL.md) · [Release 1.1.0](https://github.com/yuxuan6426/teaching-experiment-video/releases/tag/v1.1.0)

Pause at 8 seconds. Ask what the center will look like when blue arrives. Compare the third and fourth shots. The web editor and `tools/` are repository extensions. The 36 files from the original skill release are unchanged.

For a full production, review the [first-run guide](references/first-run.md) and [execution stages](references/execution.md) in Chinese. Start in a separate project, inspect the source, review timing and finalize your text before recording. Align captions to actual speech. Check a copy of the editing project, then run the [export review](references/delivery.md). [Source and rights](docs/assets-and-licenses.md).

## Ask an agent

> Use a checkout of https://github.com/yuxuan6426/teaching-experiment-video. Read AGENTS.md, preserve local changes and run `python tools/reuse.py show cutlist` at the root. Check the four shots. Report both durations and read the third question in examples/rgb/lesson.json. Label the simulation clearly. Cite the command and source lines. Identify anything unverified. Preserve source files and active drafts. Keep footage local and leave paid services off.

Local lookup requires Python 3.11+ and works offline.

```sh
python tools/reuse.py list
python tools/reuse.py show cutlist
python -B tools/cutlist.py demo
```

Four cuts total 16,000,000 µs. Shot 3 asks where white appears. Review playback separately. [Inspect source](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/tools/cutlist.py#L44)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [Tasks and checks](docs/agent.en.md)

## Where to start

### Check all four cuts

Shot 3 uses seconds 8 to 12. Both tables use integer microseconds. Row order sets the timeline. [`tools/cutlist.py`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/tools/cutlist.py#L44)

### Separate observation and interpretation

Keep the observed color separate from what an additive model predicts. [`references/workflow.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/workflow.md#L7)

### Resume an existing lesson

The initializer creates empty evidence and shot templates. [`references/execution.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/execution.md#L11)

### Align captions with real audio

The timeline includes padding. A slot shorter than its speech is rejected. [`references/audio.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/audio.md#L26)

### Hand off a playable copy

A handoff requires the original, a backup and playback in the target editor. [`references/draft.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/draft.md#L9)

### Check the export tracks

The checker fully decodes the streams and records duration, size and digest. [`examples/rgb/check-mp4.json`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/examples/rgb/check-mp4.json#L24)

### Check the 1.1.0 source boundary

Only documented metadata and line-ending adjustments are allowed. [`docs/release-parity.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/docs/release-parity.md#L9)

Base each claim on a recording you have permission to use. The RGB spots and four cue tones are generated. Check lighting, exposure and white balance against the original camera footage.

The editor prepares normal-speed cuts from one source. Cloud speech, transcription and images require separate setup and consent. Review the final export in the target editor.

Featured as a multimodal teaching-video pipeline practice in **[ShengSheng · Eve of RSI (ASC 2.0)](https://github.com/yuxuan6426/eve-of-rsi)**.

Yuxuan Miao · Original code and sample MIT · Third-party component Apache-2.0 · Original course video rights apply
