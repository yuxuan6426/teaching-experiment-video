<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/cover-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/cover-zh-light.svg" />
    <img alt="教学实验视频制作 · Teaching Experiment Video — 观察、分镜、配音与剪映草稿一体化 Agent Skill" src="docs/assets/cover-zh-light.svg" width="100%" />
  </picture>
</p>

<p align="center">
  <strong>简体中文</strong> · <a href="README.en.md">English</a> · <a href="https://yuxuan6426.github.io/teaching-experiment-video/">在线选片台与产品页</a> · <a href="SKILL.md">技能入口 (SKILL.md)</a> · <a href="https://github.com/yuxuan6426/eve-of-rsi">生生 · Eve of RSI (ASC 2.0 v2.2)</a>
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
> **一只闭合金属环跃起、三束色光在中心交叠成白——把一段物理实验录像剪成不跳步、有板书配图、有精准字幕与可编辑剪映工程的成片，最怕在换会话或手工返工中失控。**

**教学实验视频制作（`teaching-experiment-video`）** 将 5 集「中学物理实验教学研究」实战沉淀为自包含的 **Agent Skill（`1.1.0`）**——从原片核对、观察/解释双栏证据表、三路可选生图、字词级时间戳配音字幕、剪映草稿构建到四层成片验收，全部固化进可断点续跑的 `state.json` 闭环，并作为 **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** 复杂多模态教学产线案例持续演进。

<p align="center">
  <img alt="物理光学实验台、分镜帧序列与音轨同步技术插画" src="docs/assets/editorial.webp" width="88%" />
</p>

## 为什么要用它？你能直接获得的 5 个好处

- **1. 剪辑跳过关键现象，学生没看清就听结论 → 教学节奏先观察后解释**
  强制先建「动作 / 现象 / 解释」分栏证据表与微秒级分镜表（如第 8 秒停顿提问再给三基色叠加），原片留证现象、生成图负责原理解释。
- **2. 配音时长、字幕与镜头频繁错位 → 声画字幕严丝合缝**
  基于真实导出 WAV 时长与字词时间戳驱动单行字幕，严检空档不足的镜头并拒收截断。
- **3. 生图渠道绑死单一付费 API → 零门槛灵活起步**
  原生支持 **Agent 原生生图 / Chrome·Edge ChatGPT / 阿里云百炼** 三路切换（先 `dry-run` 再实跑），Key 严格保存在本机 `.env` 不入仓。
- **4. 多阶段制作中途断线、换 Agent 就失忆 → 跨会话无缝接手**
  6 大环节明确输入/输出/验收字段，由项目内 `state.json` 持久记录进度与检查结果，沿已有证据表与 `checks/` 直接续跑。
- **5. 导出的成片在剪映打不开或漏帧丢素材 → 交付前把隐患拦下来**
  内置「媒体参数 → 完整解码 → 关键片段抽查 → 成果归档」四层门禁，同步交付可编辑剪映草稿、成片、导入包与验收回执。

## AI-Native 一键接入（复制给任意 Coding Agent）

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
3. 若进入真实录像制作：先执行 scripts/bootstrap.ps1（或 scripts/bootstrap.sh）与 doctor 预检，建立观察/解释证据表与分镜，按我指定的生图路径分阶段推进并同步更新 state.json。
4. 完成后汇报实际文件路径、检验记录（checks/）与交付清单（delivery/），标明需我在剪映编辑器中复查的播放项。
```

## 它是怎么运转的？（六阶段可续跑闭环）

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/workflow-zh-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/workflow-zh-light.svg" />
    <img alt="从物理实验原片到观察证据表、三路生图、配音字幕、剪映草稿与四层验收闭环" src="docs/assets/workflow-zh-light.svg" width="92%" />
  </picture>
</p>

1. **证据与解释分离**：先用 [在线选片台](https://yuxuan6426.github.io/teaching-experiment-video/) 或 `tools/cutlist.py` 导出带微秒时间码的证据表与分镜表。
2. **环境与生图按需隔离**：通过 `bootstrap` 建独立 Python 环境与本机 `.env`，三路生图按需切换（[生图指南](references/images.md) · [配置指南](references/configuration.md)）。
3. **四层验收才算交付**：围绕真实 WAV 时长生成字幕并构建可编辑剪映草稿副本，逐层核验后归档至 `checks/` 与 `delivery/`（[配音字幕](references/audio.md) · [草稿与交付](references/delivery.md)）。

## 五集真实教学作品与 16 秒公开示例

来自「中学物理实验教学研究」合集（[观看五集公开合集](https://www.douyin.com/collection/7691177993527363599/1)，2026-10-25 核对），随仓附带零依赖 16 秒三基色公开示意片（[在线试看与选片台](https://yuxuan6426.github.io/teaching-experiment-video/) · [下载 16 秒示意片 MP4](https://yuxuan6426.github.io/teaching-experiment-video/media/light.mp4) · [示例字段](docs/light-lab.md)）：

- **尖端放电（`04:30`）** — 从放电现象切入，自然过渡到避雷针原理解释。
- **锥体向上滚（`04:03`）** — 从“看似向上滚”的反直觉观察出发，讨论重心与轨道几何变化。
- **跳环式楞次定律（`05:28`）** — 保留连续原速观察对比闭合环与切口环，引出感应电流与阻碍作用。
- **阴极射线（`03:19`）** — 观察荧光屏电子束偏转，进入带电粒子在场中的运动规律。
- **三基色（`01:55`）** — 第 8 秒停顿预测加蓝后中心颜色，归纳红绿蓝加色混合并联系屏幕 RGB。

## 3 分钟亲自上手

```bash
# 1. 零配置离线验证（Python 3.11+，无需联网）
git clone https://github.com/yuxuan6426/teaching-experiment-video.git
cd teaching-experiment-video
python tools/reuse.py list
python tools/reuse.py show cutlist
python -B tools/cutlist.py demo
```

```powershell
# 2. 完整制作环境预检（Windows PowerShell；Linux/macOS 使用 scripts/bootstrap.sh）
& ./scripts/bootstrap.ps1 -CheckOnly
& ./scripts/bootstrap.ps1
& ./scripts/run.ps1 -Script doctor
```

> **发行包下载（v1.1.0）**：[GitHub 技能包 (.zip)](https://github.com/yuxuan6426/teaching-experiment-video/releases/download/v1.1.0/teaching-experiment-video-1.1.0.zip) · [联想原始上传包 (.zip)](https://github.com/yuxuan6426/teaching-experiment-video/releases/download/v1.1.0/teaching-experiment-video-1.1.0-lenovo-original.zip) · 原包 36 项功能文件一致性核验见 [docs/release-parity.md](docs/release-parity.md)。

## 文档导航

- **[SKILL.md](SKILL.md)** · **[AGENTS.md](AGENTS.md)** — 技能总入口与 Agent 协作边界约定
- **[references/first-run.md](references/first-run.md)** · **[references/agent-adapter.md](references/agent-adapter.md)** — 首次启动与跨 Agent 宿主适配
- **[references/workflow.md](references/workflow.md)** · **[references/execution.md](references/execution.md)** — 六阶段验收标准与 `state.json` 执行表
- **[docs/validation.md](docs/validation.md)** · **[docs/release-parity.md](docs/release-parity.md)** — 行为验证记录与 1.1.0 原包 SHA-256 核验
- **[docs/agent.md](docs/agent.md)** · **[agent.json](agent.json)** · **[llms.txt](llms.txt)** — 面向 Coding Agent 的结构化索引与离线复用任务
- **[docs/assets-and-licenses.md](docs/assets-and-licenses.md)** · **[CITATION.cff](CITATION.cff)** — 插图来源、第三方许可与学术引用

## 开源协议与生态联动

- **作者**：[缪雨轩](https://www.yuxuan.wiki/)（[GitHub](https://github.com/yuxuan6426) · [ORCID](https://orcid.org/0009-0007-3369-452X)）。
- **许可协议**：原创代码与文档采用 **[MIT License](LICENSE)**；第三方草稿编解码源码遵循 Apache-2.0；原始课程素材保留各自权利。
- **生态联动**：作为 **[生生 · Eve of RSI (ASC 2.0 v2.2)](https://github.com/yuxuan6426/eve-of-rsi)** 复杂多模态教学产线案例；剪映多轨协作与 9 技能组合套件见 [`jianying-draft-collab`](https://github.com/yuxuan6426/jianying-draft-collab) 与 [`Monica-423/jianying-editing-suite`](https://github.com/Monica-423/jianying-editing-suite)。
