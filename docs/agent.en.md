# teaching-experiment-video · Lookup and reuse

[简体中文](agent.md) · [README](../README.en.md) · [Pages](https://yuxuan6426.github.io/teaching-experiment-video/?lang=en) · [JSON](../agent.json)

Base each claim on a recording you have permission to use. The RGB spots and four cue tones are generated. Check lighting, exposure and white balance against the original camera footage.

Run these from the repository root. Lookup reads task metadata and the selected file. It does not run the example commands. Python 3.11+

```sh
python tools/reuse.py list
python tools/reuse.py search cutlist
python tools/reuse.py show cutlist
```

Read one JSON object on success (exit 0). Empty search results are valid. Invalid input or unknown IDs return 2. Missing or stale sources return 1. Errors go to stderr. Cite `source.path` and `source.line` from your checkout.

## cutlist · Check all four cuts

Check the four shots. Report both durations and read the third question in examples/rgb/lesson.json. Label the simulation clearly.

```sh
python tools/reuse.py show cutlist
```

Shot 3 uses seconds 8 to 12. Both tables use integer microseconds. Row order sets the timeline. [`tools/cutlist.py`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/tools/cutlist.py#L44)

Four cuts total 16,000,000 µs. Shot 3 asks where white appears. Review playback separately.

Verify at the root

```sh
python -B tools/cutlist.py demo
```


## evidence · Separate observation and interpretation

Describe what the third simulated shot illustrates. Name three conditions to check in the original footage.

```sh
python tools/reuse.py show evidence
```

Keep the observed color separate from what an additive model predicts. [`references/workflow.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/workflow.md#L7)

The model illustrates RGB addition. Check light levels, exposure and white balance.


## resume · Resume an existing lesson

Identify the two CSV destinations. Explain how to resume a project without changing its files.

```sh
python tools/reuse.py show resume
```

The initializer creates empty evidence and shot templates. [`references/execution.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/execution.md#L11)

Read state.json and inspect evidence/index.csv and storyboard/shots.csv.


## audio · Align captions with real audio

Explain how recorded WAVs form one track. What should be checked if speech overflows or text differs?

```sh
python tools/reuse.py show audio
```

The timeline includes padding. A slot shorter than its speech is rejected. [`references/audio.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/audio.md#L26)

Review placement.json and audio hashes, revise the script or timing and align against final audio.


## draft · Hand off a playable copy

Draft a handoff checklist and identify pending checks if the editor is unavailable.

```sh
python tools/reuse.py show draft
```

A handoff requires the original, a backup and playback in the target editor. [`references/draft.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/draft.md#L9)

Distinguish files ready for import from confirmed playback.


## audit · Check the export tracks

Read examples/rgb/check-mp4.json against scripts/media_audit.py, report stream details and identify checks left to a human.

```sh
python tools/reuse.py show audit
```

The checker fully decodes the streams and records duration, size and digest. [`examples/rgb/check-mp4.json`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/examples/rgb/check-mp4.json#L24)

The sample is 1280×720, 24 fps and 16 seconds. Review images, tones and transitions separately.


## parity · Check the 1.1.0 source boundary

Check packaged files against the baseline. State whether the release attachment was also checked.

```sh
python tools/reuse.py show parity
```

Only documented metadata and line-ending adjustments are allowed. [`docs/release-parity.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/docs/release-parity.md#L9)

The default checks 36 files. An original attachment is checked only when supplied.

Verify at the root

```sh
python -B tools/verify_release_parity.py
```

## Scope and maintenance

Preserve source files and active drafts. Keep footage local and leave paid services off. The editor prepares normal-speed cuts from one source. Cloud speech, transcription and images require separate setup and consent. Review the final export in the target editor.

Preserve the 36 packaged skill files. Run the release parity and both offline suites. Keep repository helpers outside the original source directories.

Yuxuan Miao · Original code and sample MIT · Third-party component Apache-2.0 · Original course video rights apply
