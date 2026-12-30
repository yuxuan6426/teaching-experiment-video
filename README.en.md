<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-en-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/reuse/cover-en-light.svg" />
    <img alt="Teaching Experiment Video — From Classroom Footage to Timed Storyboard, Voiceover & Jianying Draft" src="docs/reuse/cover-en-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong> · <a href="https://yuxuan6426.github.io/teaching-experiment-video/?lang=en">Interactive Cutlist Lab</a> · <a href="SKILL.md">Skill Entry (SKILL.md)</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi/blob/main/README.en.md">ShengSheng · Eve of RSI (ASC 2.0)</a>
</p>

<p align="center">
  <a href="https://github.com/yuxuan6426/teaching-experiment-video/actions/workflows/tests.yml"><img alt="Offline Tests" src="https://github.com/yuxuan6426/teaching-experiment-video/actions/workflows/tests.yml/badge.svg" /></a>
  <img alt="Skill 1.1.0" src="https://img.shields.io/badge/Skill-1.1.0-C2410C?style=flat-square" />
  <img alt="Python 3.11+" src="https://img.shields.io/badge/Python-3.11%2B-1E3A5F?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **"Let students observe first—then guide them into the physical explanation."**
>
> **A jumping closed aluminum ring, three overlapping colored beams turning white at the center—the magic of physics demonstrations lives in a few crucial seconds, yet turning raw lab footage into a timed, narrated, captioned, and editable classroom video easily unravels across ad-hoc edits and broken sessions.**

After filming a classroom experiment, most hours vanish into tedious post-production: scrubbing timelines by eye, fighting mismatched narration and caption timings, blurring generated explanatory diagrams with real camera evidence, and losing state whenever you resume in a new chat.

**Teaching Experiment Video (`teaching-experiment-video`)** packages the full workflow distilled from five published middle-school physics teaching videos into a standalone **Agent Skill (v1.1.0)**—covering source inspection, observation-vs-interpretation evidence tables, three pluggable image paths, word-timestamped narration & captions, editable Jianying Pro draft assembly, and four-layer export verification tracked in `state.json`. It also serves as a featured multimodal pipeline case in **[ShengSheng · Eve of RSI (ASC 2.0)](https://github.com/yuxuan6426/eve-of-rsi)**.

## Why Use It? Five Concrete Benefits

| The Pain You Hit Today | How `teaching-experiment-video` Solves It | What You Gain Immediately |
| :--- | :--- | :--- |
| **1. Edits rush past the key phenomenon** | Enforces separate Action / Observation / Interpretation columns and microsecond cutlists (e.g. pausing at 8s to ask students before revealing RGB white) | **Observation before explanation**: real camera footage stays untouched as empirical evidence while diagrams carry the model |
| **2. Narration, captions & cuts drift out of sync** | Drives single-line captions directly from actual exported WAV duration and word timestamps, rejecting undersized slots | **Frame-accurate alignment**: no manual timeline nudging or clipped spoken lines |
| **3. Locked into one paid image API** | Supports **Agent-native image tools**, **Chrome/Edge ChatGPT**, or **Alibaba Bailian** (`dry-run` first) with local `.env` keys | **Flexible zero-lock-in setup**: start offline with storyboard & cutlist, plug in whichever image backend you already have |
| **4. Multi-stage edits lose state across sessions** | Defines strict I/O and check schemas across 6 stages recorded in project-local `state.json` | **Seamless cross-agent handoff**: pause anytime or switch harnesses without repeating completed steps |
| **5. Exported drafts break or miss media in Jianying** | Runs 4-layer verification (stream metadata, full decode, key-segment checks, and `delivery/` packaging) | **Verified handoffs**: walk away with an editable draft copy, final video, import bundle, and `checks/` receipts |

## AI-Native One-Click Entry (Paste into Any Coding Agent)

Paste the prompt below into **Codex / Antigravity / Claude Code / Cursor** to inspect the offline 16-second RGB fixture first or run a real classroom video production:

```text
Use a local checkout of teaching-experiment-video to inspect the offline 16s RGB cutlist example (or process my authorized classroom experiment footage).

[Reference Paths]
- Repository: https://github.com/yuxuan6426/teaching-experiment-video
- Skill Entry: https://github.com/yuxuan6426/teaching-experiment-video/blob/main/SKILL.md
- Agent Conventions: https://github.com/yuxuan6426/teaching-experiment-video/blob/main/AGENTS.md
- Source Lookup Guide: https://github.com/yuxuan6426/teaching-experiment-video/blob/main/docs/agent.en.md

[Steps]
1. Clone into a fixed local folder and read AGENTS.md and SKILL.md (preserve originals and active drafts; never upload footage or trigger paid APIs without explicit consent).
2. Run the offline verification first and report total duration (16,000,000 us across 4 shots) and the shot-3 classroom prompt in examples/rgb/lesson.json:
   python tools/reuse.py show cutlist
   python -B tools/cutlist.py demo
3. For a real video task: run bootstrap + doctor preflight, build the observation-vs-interpretation evidence table and storyboard, choose my preferred image path, and update state.json after every verified stage.
4. Report exact commands, source lines, checks/ logs, delivery/ outputs, and playback items I should verify in Jianying Pro.
```

## How It Works (6-Stage Resumable Loop)

<p align="center">
  <img src="docs/images/workflow.png" alt="Six-stage workflow: evidence, storyboard, images, narration & captions, Jianying draft, verification & archive" width="90%" />
</p>

1. **Evidence First, Explanation Second**: Use the [Interactive Cutlist Lab](https://yuxuan6426.github.io/teaching-experiment-video/?lang=en) or local CLI to build microsecond evidence & shot tables, clearly separating observed phenomena from theoretical diagrams.
2. **Isolated Runtime & Pluggable Backends**: `bootstrap` creates a dedicated Python environment and local `.env`, supporting Agent-native, browser ChatGPT, or Bailian image pipelines without polluting global tools.
3. **Four-Layer Delivery Gate**: Aligns captions to real WAV speech timestamps, assembles a safe draft copy, and verifies full stream decoding and archival integrity under `checks/` and `delivery/`.

## Five Published Lessons & Offline 16s RGB Example

Distilled from five middle-school physics teaching episodes ([watch collection](https://www.douyin.com/collection/7691177993527363599/1), verified 2026-10-25), paired with a zero-dependency 16-second RGB interactive fixture ([open editor](https://yuxuan6426.github.io/teaching-experiment-video/?lang=en) · [watch 16s sample](https://yuxuan6426.github.io/teaching-experiment-video/media/light.mp4) · [table schema](docs/light-lab.en.md)):

| Lesson | Duration | Observation Anchor |
| :--- | :---: | :--- |
| **Point Discharge** | `04:30` | Observe point-discharge glow and connect to lightning rods |
| **Uphill Rolling Cone** | `04:03` | Challenge the illusion of upward rolling via center-of-mass geometry |
| **Jumping Ring (Lenz's Law)** | `05:28` | Preserve unedited real-speed comparison of closed vs. slotted rings |
| **Cathode Rays** | `03:19` | Observe electron-beam deflection into charged-particle motion |
| **Primary Colors of Light (RGB)** | `01:55` | Pause at 8s to predict center color before revealing additive white |

## 3-Minute Quickstart

```bash
# 1. Offline verification (Python 3.11+, zero network required)
git clone https://github.com/yuxuan6426/teaching-experiment-video.git
cd teaching-experiment-video
python tools/reuse.py list
python tools/reuse.py show cutlist
python -B tools/cutlist.py demo
```

```powershell
# 2. Full production environment preflight (Windows PowerShell)
& ./scripts/bootstrap.ps1 -CheckOnly
& ./scripts/bootstrap.ps1
& ./scripts/run.ps1 -Script doctor
```

> **Release Artifacts (v1.1.0)**: [GitHub Skill Zip](https://github.com/yuxuan6426/teaching-experiment-video/releases/download/v1.1.0/teaching-experiment-video-1.1.0.zip) · [Release Parity Spec](docs/release-parity.md) (the 36 original v1.1.0 skill files remain unchanged; web editor and `tools/` are repository extensions).

## Documentation

| Document | Scope |
| :--- | :--- |
| [SKILL.md](SKILL.md) · [AGENTS.md](AGENTS.md) | Skill entry point and agent safety/boundary rules |
| [docs/light-lab.en.md](docs/light-lab.en.md) · [docs/agent.en.md](docs/agent.en.md) | RGB cutlist reproduction, offline tasks & source lookup |
| [references/first-run.md](references/first-run.md) · [execution.md](references/execution.md) | Environment setup, 6-stage checklist & `state.json` schema (ZH) |
| [docs/validation.md](docs/validation.md) · [docs/release-parity.md](docs/release-parity.md) | 17 behavior tests and v1.1.0 byte-parity receipts |
| [agent.json](agent.json) · [llms.txt](llms.txt) · [docs/assets-and-licenses.md](docs/assets-and-licenses.md) | Machine-readable indexes, asset provenance & rights |

## License & Ecosystem

- **Author**: [Yuxuan Miao](https://www.yuxuan.wiki/) ([GitHub](https://github.com/yuxuan6426) · [ORCID](https://orcid.org/0009-0007-3369-452X)) · Citation: [CITATION.cff](CITATION.cff).
- **License**: Original code and docs under **[MIT License](LICENSE)**; third-party draft codec under Apache-2.0; original classroom recordings retain their respective rights.
- **Ecosystem**: Featured as a multimodal teaching-video pipeline practice in **[ShengSheng · Eve of RSI (ASC 2.0)](https://github.com/yuxuan6426/eve-of-rsi)**, paired with [`jianying-draft-collab`](https://github.com/yuxuan6426/jianying-draft-collab) and [`Monica-423/jianying-editing-suite`](https://github.com/Monica-423/jianying-editing-suite).
