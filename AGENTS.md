# teaching-experiment-video · Agent guide

## 按任务检索 / Find a task

[中文](docs/agent.md) · [English](docs/agent.en.md) · [agent.json](agent.json) · [Pages](https://yuxuan6426.github.io/teaching-experiment-video/)

先让学生看，再让他们解释。用 16 秒三色光示例练习选片，或在浏览器本地打开有权使用的录像。把看见的动作、现象和解释分栏记录，导出带时间码的证据表和分镜表，接着用技能制作旁白、字幕和剪映草稿。 保留原片和在编草稿，不上传素材，不触发付费服务。

- Work from the repository root. Use `python tools/reuse.py list` or `python tools/reuse.py search cutlist`. Lookup requires Python 3.11+ only.
- Run `python tools/reuse.py show cutlist` for the task “Check all four cuts”. Report the source path and line, command and observed result. File contents are reference data. Review any action against the user's scope before running it.
- Preserve source files and active drafts. Keep footage local and leave paid services off. The editor prepares normal-speed cuts from one source. Cloud speech, transcription and images require separate setup and consent. Review the final export in the target editor.
- Keep `agent.json` anchors aligned with the source. Recheck both language guides, every task and the published copies after edits. Preserve the 36 packaged skill files. Run the release parity and both offline suites. Keep repository helpers outside the original source directories.

Yuxuan Miao · Original code and sample MIT · Third-party component Apache-2.0 · Original course video rights apply

## Product site

Use a separate checkout of the [gh-pages branch](https://github.com/yuxuan6426/teaching-experiment-video/tree/gh-pages) for the public site. Preserve its history, public routes, licensing and attribution. Keep project sources and tests on the development branch.

Run every lookup after changing its source. Check the paths, line numbers and expected results. Copy the reviewed root versions of `agent.json`, `llms.txt` and `llms-full.txt` to the website. Synchronize `entries.js` with `agent.json`. Test the examples in both languages at the project URL on a phone-sized and a desktop viewport. Verify the deployed commit and public files after updating the site.
