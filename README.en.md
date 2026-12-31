<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-en-light.svg" />
    <img alt="Teaching Experiment Video — Observe-First Storyboard, Voice Sync & Editable Jianying Draft Agent Skill" src="docs/assets/cover-en-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://yuxuan6426.github.io/teaching-experiment-video/?lang=en">Interactive Cutlist &amp; Site</a> · <a href="SKILL.md">Skill Entry (SKILL.md)</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi/blob/main/README.en.md">ShengSheng · Eve of RSI (ASC 2.0 v2.2)</a>
</p>

<p align="center">
  <a href="https://github.com/yuxuan6426/teaching-experiment-video/actions/workflows/tests.yml"><img alt="Offline Tests" src="https://github.com/yuxuan6426/teaching-experiment-video/actions/workflows/tests.yml/badge.svg" /></a>
  <img alt="Skill 1.1.0" src="https://img.shields.io/badge/Skill-1.1.0-C2410C?style=flat-square" />
  <img alt="Python 3.11+" src="https://img.shields.io/badge/Python-3.11%2B-1E3A5F?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **"Let students observe the real phenomenon first, then derive the explanation together."**
>
> **Turning raw classroom lab footage into a paced, diagrammed, word-timed, editable Jianying video easily breaks down across manual edits and multi-session handoffs.**

**`teaching-experiment-video`** distills five middle-school physics lab videos into a self-contained **Agent Skill (`1.1.0`)** covering observation/explanation evidence tables, microsecond cutlists, three optional image routes, WAV-timed narration & captions, editable Jianying draft copies, and a 4-layer verification gate persisted in `state.json`—featured as a multimodal teaching case in **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)**.

<p align="center">
  <img alt="Swiss technical editorial illustration of an RGB optics lab bench linked to storyboard frames and audio tracks" src="docs/assets/editorial.webp" width="88%" />
</p>

## Why Use It? Five Concrete Benefits

- **1. Edits skip key visual phenomena → Observe-first pedagogy**
  Enforces an Action / Phenomenon / Explanation evidence table and microsecond cutlist (such as pausing at 8s to predict RGB overlap) so raw footage proves observations and diagrams explain theory.
- **2. Voiceovers, captions, and cuts drift apart → Frame-tight audio/subtitle sync**
  Builds single-line captions directly from actual exported WAV durations and word timestamps, blocking clipped windows automatically.
- **3. Image generation locked to one paid vendor → Three flexible image routes**
  Switches cleanly across **Native Agent Image / Chrome·Edge ChatGPT / Alibaba Bailian** (`dry-run` first), keeping API keys strictly inside local `.env`.
- **4. Long pipelines lose state across sessions → Checkpointed `state.json` resume**
  Every stage defines explicit inputs, outputs, and checks so another session or harness resumes cleanly without reworking finished media.
- **5. Exported drafts fail inside Jianying → 4-layer pre-delivery gate**
  Runs media-spec, full-decode, keyframe spot-check, and archival checks before outputting editable drafts, previews, and receipts under `delivery/`.

## AI-Native One-Click Entry (Paste into Any Coding Agent)

```text
Use teaching-experiment-video to run the offline 16s RGB cutlist check or process my physics experiment footage.

[Reference Paths]
- Repository: https://github.com/yuxuan6426/teaching-experiment-video
- Skill Entry: https://github.com/yuxuan6426/teaching-experiment-video/blob/main/SKILL.md
- First Run: https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/first-run.md
- Agent Rules: https://github.com/yuxuan6426/teaching-experiment-video/blob/main/AGENTS.md

[Steps]
1. Clone into a permanent directory and read AGENTS.md and SKILL.md (preserve raw clips and drafts; never upload media or trigger paid APIs without approval).
2. Run offline verification first and check the 4 shots totaling 16,000,000 microseconds plus the segment-3 classroom prompt in examples/rgb/lesson.json:
   python tools/reuse.py show cutlist
   python -B tools/cutlist.py demo
3. For real footage, run bootstrap and doctor checks, compile the observation/explanation table, advance through the chosen image route, and keep state.json updated.
4. Report verified file paths, checks/, delivery/ artifacts, and items to review inside Jianying.
```

## How It Works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-en-light.svg" />
    <img alt="Six-stage observe-first video production workflow from lab footage to verified editable draft" src="docs/assets/workflow-en-light.svg" width="92%" />
  </picture>
</p>

1. **Separate Observation from Theory**: Export microsecond evidence tables and cutlists on the [interactive site](https://yuxuan6426.github.io/teaching-experiment-video/?lang=en) or via `tools/cutlist.py`.
2. **Isolate Tools & Image Routes**: Bootstrap a private Python env + local `.env` and select your preferred image route ([images.md](references/images.md) · [configuration.md](references/configuration.md)).
3. **Gate Before Handoff**: Align captions to real WAV duration, generate an editable Jianying draft copy, and clear all four checks ([audio.md](references/audio.md) · [delivery.md](references/delivery.md)).

## Five Classroom Lessons & 16s Open Sample

Built from five published physics lab lessons ([5-video collection](https://www.douyin.com/collection/7691177993527363599/1)), paired with a zero-dependency 16s RGB sample ([interactive cutlist](https://yuxuan6426.github.io/teaching-experiment-video/?lang=en) · [download 16s MP4](https://yuxuan6426.github.io/teaching-experiment-video/media/light.mp4) · [fields](docs/light-lab.md)):

- **Point Discharge (`04:30`)** — Moves from real spark observation to lightning-rod principles.
- **Double Cone Rolling Uphill (`04:03`)** — Investigates center-of-mass geometry behind the uphill illusion.
- **Jumping Ring Lenz's Law (`05:28`)** — Contrasts closed vs. slotted rings at real speed to introduce induced opposition.
- **Cathode Ray (`03:19`)** — Tracks fluorescent beam deflection into charged-particle field motion.
- **RGB Additive Mixing (`01:55`)** — Pauses at 8s to predict center color before adding blue light.

## 3-Minute Quickstart

```bash
git clone https://github.com/yuxuan6426/teaching-experiment-video.git
cd teaching-experiment-video
python tools/reuse.py list
python tools/reuse.py show cutlist
python -B tools/cutlist.py demo
```

> **v1.1.0 Releases**: [GitHub Skill Package (.zip)](https://github.com/yuxuan6426/teaching-experiment-video/releases/download/v1.1.0/teaching-experiment-video-1.1.0.zip) · [Original Package (.zip)](https://github.com/yuxuan6426/teaching-experiment-video/releases/download/v1.1.0/teaching-experiment-video-1.1.0-lenovo-original.zip) · Parity proof in [docs/release-parity.md](docs/release-parity.md).

## Documentation

- **[SKILL.md](SKILL.md)** · **[AGENTS.md](AGENTS.md)** — Skill entry and agent collaboration boundaries
- **[references/first-run.md](references/first-run.md)** · **[references/agent-adapter.md](references/agent-adapter.md)** — Bootstrap setup and cross-agent capability checks
- **[references/workflow.md](references/workflow.md)** · **[references/execution.md](references/execution.md)** — Six-stage acceptance rules and `state.json` schema
- **[docs/validation.md](docs/validation.md)** · **[docs/release-parity.md](docs/release-parity.md)** — Windows behavior checks & v1.1.0 SHA-256 parity
- **[docs/agent.md](docs/agent.md)** · **[agent.json](agent.json)** · **[llms.txt](llms.txt)** — Machine index and offline agent tasks
- **[docs/assets-and-licenses.md](docs/assets-and-licenses.md)** · **[CITATION.cff](CITATION.cff)** — Media provenance, licenses & citation

## License & Ecosystem

- **Author**: [Yuxuan Miao](https://www.yuxuan.wiki/) ([GitHub](https://github.com/yuxuan6426) · [ORCID](https://orcid.org/0009-0007-3369-452X)).
- **License**: **[MIT License](LICENSE)** for original code and docs; third-party draft codecs retain Apache-2.0.
- **Ecosystem**: Multimodal teaching pipeline for **[ShengSheng · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)**; see also [`jianying-draft-collab`](https://github.com/yuxuan6426/jianying-draft-collab) and [`Monica-423/jianying-editing-suite`](https://github.com/Monica-423/jianying-editing-suite).
