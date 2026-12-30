<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/reuse/cover-zh-light.svg" />
    <img alt="教学实验视频制作 · Teaching Experiment Video — 观察、分镜、配音与剪映草稿一体化 Agent Skill" src="docs/reuse/cover-zh-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="https://yuxuan6426.github.io/teaching-experiment-video/">在线选片台与用法</a> · <a href="SKILL.md">技能入口 (SKILL.md)</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi">生生 · Eve of RSI (ASC 2.0)</a>
</p>

<p align="center">
  <a href="https://github.com/yuxuan6426/teaching-experiment-video/actions/workflows/tests.yml"><img alt="Offline Tests" src="https://github.com/yuxuan6426/teaching-experiment-video/actions/workflows/tests.yml/badge.svg" /></a>
  <img alt="Skill 1.1.0" src="https://img.shields.io/badge/Skill-1.1.0-C2410C?style=flat-square" />
  <img alt="Python 3.11+" src="https://img.shields.io/badge/Python-3.11%2B-1E3A5F?style=flat-square" />
  <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-334155?style=flat-square" />
</p>

---

> **「先让学生看见现象，再一起推演解释。」**
>
> **一只闭合金属环跃起、三束色光在中心交叠成白——实验课堂的魅力就在那关键几秒，但把一段原始录像剪成“不跳步、不断档、有板书配图、有精准字幕与可编辑剪映工程”的成片，却最容易在换会话或手工返工中失控。**

拍完一节物理实验课录像后，真正耗光精力的从来不是按下录制键，而是后续漫长的手工拼接：镜头起止时间靠肉眼反复拉进度条，旁白文案和实际语音时长对不上，讲解配图与真实实验画面混为一谈，换个窗口接着剪又忘了做到哪一步。

**教学实验视频制作（`teaching-experiment-video`）** 将 5 集「中学物理实验教学研究」实战沉淀为自包含的 **Agent Skill（1.1.0）**——从原片核对、观察/解释双栏证据表、三路可选生图、字词级时间戳配音字幕、剪映草稿构建到四层成片验收，全部固化进可断点续跑的 `state.json` 闭环，并作为 **[生生 · Eve of RSI (ASC 2.0)](https://github.com/yuxuan6426/eve-of-rsi)** 复杂多模态教学产线案例持续演进。

## 为什么要用它？你能直接获得的 5 个好处

| 你正在被折磨的问题 | `teaching-experiment-video` 怎么解决 | 用了之后带来的实际好处 |
| :--- | :--- | :--- |
| **1. 剪辑跳过关键现象，学生没看清就听结论** | 强制先建「动作 / 现象 / 解释」分栏证据表与微秒级分镜表（如第 8 秒停顿提问再给三基色叠加） | **教学节奏先观察后解释**：原片承担现象证据，生成图承担原理解释，课堂主线清晰不跳步 |
| **2. 配音时长、字幕与镜头频繁错位** | 基于真实导出 WAV 时长与字词时间戳驱动单行字幕，严检空档不足的镜头并拒收截断 | **声画字幕严丝合缝**：不再手工逐帧拖字幕条，返工成本大幅下降 |
| **3. 生图渠道绑死单一付费 API** | 原生提供 **Agent 原生生图 / Chrome·Edge ChatGPT / 阿里云百炼** 三路按需切换（先 `dry-run` 再实跑） | **零门槛灵活起步**：手头有什么工具就用哪条路，Key 严格保存在本机 `.env` 不入仓 |
| **4. 多阶段制作中途断线，换个 Agent 就失忆** | 6 大环节明确输入/输出/验收字段，由项目内 `state.json` 持久记录阶段进度与检查结果 | **跨会话无缝接手**：中途暂停或切换宿主，沿已有证据表与 `checks/` 直接续跑不返工 |
| **5. 导出的成片在剪映打不开或漏帧丢素材** | 内置「媒体参数 → 完整解码 → 关键片段抽查 → 成果归档」四层门禁与 `delivery/` 结构 | **交付前就把隐患拦下来**：同时带走可编辑剪映草稿、成片、导入包与完整验收回执 |

## AI-Native 一键接入（复制给任意 Coding Agent）

把下面的 Prompt 直接贴给 **Codex / Antigravity / Claude Code / Cursor**，即可先用内置 16 秒三基色示例离线验证，再按需接手你的真实实验录像：

```text
请使用 teaching-experiment-video 技能帮我体验离线选片复核，或处理我指定文件夹中的物理实验录像。

【参考来源】
- 仓库主页：https://github.com/yuxuan6426/teaching-experiment-video
- 技能入口：https://github.com/yuxuan6426/teaching-experiment-video/blob/main/SKILL.md
- 首次运行：https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/first-run.md
- 代理约定：https://github.com/yuxuan6426/teaching-experiment-video/blob/main/AGENTS.md

【执行步骤】
1. 克隆仓库到固定本地目录并阅读 AGENTS.md 与 SKILL.md（保留原片与在编草稿，未经授权不上传素材、不触发付费服务）。
2. 先运行离线样例自检，核对 4 镜头合计 16,000,000 微秒与 examples/rgb/lesson.json 第 3 段课堂提问：
   python tools/reuse.py show cutlist
   python -B tools/cutlist.py demo
3. 若进入真实录像制作：先执行 scripts/bootstrap.ps1（或 scripts/bootstrap.sh）与 doctor 预检，建立观察/解释证据表与分镜，按我指定的生图路径（Agent 原生 / 浏览器 ChatGPT / 百炼）分阶段推进并同步更新 state.json。
4. 完成后汇报实际文件路径、检验记录（checks/）与交付清单（delivery/），标明需我在剪映编辑器中复查的播放项。
```

<details>
<summary><strong>AI-Native Prompt：零配置在线/离线 16 秒三基色选片练习</strong></summary>

```text
请基于 https://github.com/yuxuan6426/teaching-experiment-video 的本地副本，在不联网、不调用任何付费服务的前提下：
1. 运行 python tools/reuse.py list 与 python tools/reuse.py show cutlist。
2. 核对 4 个镜头的源片时长、成片时长与 examples/rgb/lesson.json 第 3 段的课堂提问。
3. 明确区分合成示意与真实拍摄证据，附上执行命令、源文件与行号后向我汇报。
```

</details>

## 它是怎么运转的？（六步闭环工作流）

<p align="center">
  <img src="docs/images/workflow.png" alt="一体化技能六步流程：观察证据、分镜旁白、图像素材、配音字幕、剪映草稿、验收归档" width="90%" />
</p>

核心工作逻辑只有三句话：
1. **证据与解释分离**：先用 [在线选片台](https://yuxuan6426.github.io/teaching-experiment-video/) 或本地脚本导出带微秒时间码的证据表与分镜表，把“看见什么”和“为什么”拆清，原片与生成解释图各司其职。
2. **工具与环境按需隔离**：通过 `bootstrap` 建立独立 Python 环境与本机 `.env`，支持三条生图路径自由切换（Agent 原生 / Chrome·Edge ChatGPT / 阿里云百炼），不污染全局环境。
3. **四层验收才算交付**：围绕真实 WAV 时长生成字词级字幕并构建可编辑剪映草稿副本，逐层通过媒体参数、完整解码、关键帧核对与归档检查后落盘至 `checks/` 与 `delivery/`。

<details>
<summary><strong>查看三路生图路径与六阶段操作指南速查表</strong></summary>

| 环节 / 路径 | 帮助你完成什么 / 准备条件 | 入口 |
| :--- | :--- | :--- |
| **首次启动** | 检查 Conda，建立独立 Python 环境，初始化本机 `.env` | [references/first-run.md](references/first-run.md) |
| **跨 Agent 接手** | 核实当前宿主的文件、终端、浏览器与图像工具能力 | [references/agent-adapter.md](references/agent-adapter.md) |
| **三路生图选择** | ① Agent 原生生图 · ② Chrome/Edge ChatGPT · ③ 阿里云百炼（`DASHSCOPE_API_KEY` + `BAILIAN_REGION`，先 `dry-run`） | [references/images.md](references/images.md) · [配置指南](references/configuration.md) |
| **配音与字幕** | 连续音轨、真实 WAV 时长、字词时间戳与单行字幕校验 | [references/audio.md](references/audio.md) |
| **草稿与交付验收** | 草稿副本、编解码核验、四层交付检查与成果归档 | [references/draft.md](references/draft.md) · [references/delivery.md](references/delivery.md) |

</details>

## 五集真实教学作品与 16 秒公开示例

这套方法来自「中学物理实验教学研究」合集的实际制作（[观看五集公开合集](https://www.douyin.com/collection/7691177993527363599/1)，信息核对于 2026-10-25），同时随仓提供零依赖 16 秒三基色公开示意片（[打开选片台](https://yuxuan6426.github.io/teaching-experiment-video/) · [下载 16 秒示意片](https://yuxuan6426.github.io/teaching-experiment-video/media/light.mp4) · [示例字段](docs/light-lab.md)）：

| 作品 | 时长 | 核心观察问题与教学主线 |
| :--- | :---: | :--- |
| **尖端放电** | `04:30` | 从放电现象切入，自然过渡到避雷针原理解释 |
| **锥体向上滚** | `04:03` | 从“看似向上滚”的反直觉观察出发，讨论重心与轨道几何变化 |
| **跳环式楞次定律** | `05:28` | 保留连续原速观察对比闭合环与切口环，引出感应电流与阻碍作用 |
| **阴极射线** | `03:19` | 观察荧光屏电子束偏转，进入带电粒子在场中的运动规律 |
| **三基色** | `01:55` | 第 8 秒停顿预测加蓝后中心颜色，归纳红绿蓝加色混合并联系屏幕 RGB |

<p align="center">
  <img src="docs/images/portfolio.png" alt="五集中学物理实验教学视频主题与时长总览" width="84%" />
</p>

## 3 分钟亲自上手（支持离线体验与完整环境预检）

### 1. 零配置离线验证（Python 3.11+，无需联网）

```bash
git clone https://github.com/yuxuan6426/teaching-experiment-video.git
cd teaching-experiment-video
python tools/reuse.py list
python tools/reuse.py show cutlist
python -B tools/cutlist.py demo
```

### 2. 完整制作环境预检（Windows PowerShell / Linux & macOS）

```powershell
# Windows PowerShell
& ./scripts/bootstrap.ps1 -CheckOnly
& ./scripts/bootstrap.ps1
& ./scripts/run.ps1 -Script doctor
```

```bash
# Linux / Apple Silicon macOS
bash scripts/bootstrap.sh --check-only
bash scripts/bootstrap.sh
bash scripts/run.sh doctor
```

> **发行包下载与一致性基准（v1.1.0）**：[GitHub 技能包 (.zip)](https://github.com/yuxuan6426/teaching-experiment-video/releases/download/v1.1.0/teaching-experiment-video-1.1.0.zip) · [联想原始上传包 (.zip)](https://github.com/yuxuan6426/teaching-experiment-video/releases/download/v1.1.0/teaching-experiment-video-1.1.0-lenovo-original.zip) · 网页选片台与 `tools/` 为仓库扩展，原 1.1.0 发行包 36 个功能文件保持原样（核验见 [docs/release-parity.md](docs/release-parity.md)）。

## 文档导航

| 文档 | 内容 |
| :--- | :--- |
| [SKILL.md](SKILL.md) · [AGENTS.md](AGENTS.md) | 技能总入口与 Agent 协作边界约定 |
| [references/workflow.md](references/workflow.md) · [execution.md](references/execution.md) | 六阶段制作验收标准与 `state.json` 执行表 |
| [docs/validation.md](docs/validation.md) · [docs/release-parity.md](docs/release-parity.md) | Windows 17 项行为测试记录与 1.1.0 原包 SHA-256 核验 |
| [docs/agent.md](docs/agent.md) · [agent.json](agent.json) · [llms.txt](llms.txt) | 面向 Coding Agent 的结构化索引与离线复用任务 |
| [docs/assets-and-licenses.md](docs/assets-and-licenses.md) · [CITATION.cff](CITATION.cff) | 插图来源、视频链接、第三方组件许可与学术引用 |

## 开源协议与生态联动

- **作者**：[缪雨轩](https://www.yuxuan.wiki/)（[GitHub](https://github.com/yuxuan6426) · [ORCID](https://orcid.org/0009-0007-3369-452X)）。
- **许可协议**：原创代码与技能文档采用 **[MIT License](LICENSE)**；第三方草稿编解码源码遵循其 Apache-2.0 许可；原始课程视频素材保留各自权利。
- **生态联动**：本仓库作为 **[生生 · Eve of RSI (ASC 2.0)](https://github.com/yuxuan6426/eve-of-rsi)** 复杂多模态教学产线案例展示；底层剪映多轨协作与新一代 9 技能组合套件见 [`jianying-draft-collab`](https://github.com/yuxuan6426/jianying-draft-collab) 与 [`Monica-423/jianying-editing-suite`](https://github.com/Monica-423/jianying-editing-suite)。
