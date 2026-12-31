(() => {
  const I18N = {
    zh: {
  "brand.title": "teaching-experiment-video",
  "nav.lab": "核心交互",
  "nav.arch": "系统蓝图",
  "nav.links": "资源与生态",
  "nav.prompt": "AI 接入",
  "hero.title": "先让学生看见实验现象，再按微秒分镜与真实 WAV 交付可编辑剪映草稿",
  "hero.lead": "沉淀自 5 集中学物理实验教学视频制作实践：观察/解释双栏证据表、三路可选生图、字词时间戳字幕、可断点续跑 state.json 与四层交付验收门禁。",
  "hero.ctaPrimary": "复制 AI 接入指令",
  "hero.ctaSecondary": "查看 GitHub 仓库",
  "v1.t": "观察与解释严格分栏",
  "v1.d": "原片留证现象、生成图讲原理，课堂节奏不跳步。",
  "v2.t": "三路生图 + WAV 驱动字幕",
  "v2.d": "支持 Agent 原生 / 浏览器 ChatGPT / 百炼按需切换，字幕对齐真实 WAV 时长。",
  "v3.t": "state.json 断点续跑",
  "v3.d": "6 阶段进度落盘，跨会话换宿主接手零返工。",
  "lab.title": "16 秒三基色四镜头微秒选片台",
  "arch.title": "六阶段可续跑纯矢量闭环",
  "links.title": "样片下载、离线契约与关联仓库",
  "prompt.title": "一句话交给 Coding Agent 离线复核选片",
  "prompt.body": "克隆 https://github.com/yuxuan6426/teaching-experiment-video 并阅读 AGENTS.md 与 SKILL.md，先离线执行 python tools/reuse.py show cutlist 与 python -B tools/cutlist.py demo 核对 4 镜头合计 16,000,000 微秒，未经授权不上传原片或调用付费服务。",
  "prompt.copy": "复制指令",
  "prompt.copied": "已复制 ✓",
  "media.title": "实拍样片与系统图解",
  "media.videoCap": "16 秒三基色公开示意片（./media/light.mp4 · 4 镜头合计 16,000,000 微秒）",
  "media.artCap": "物理光学实验台、分镜帧序列与音轨协同视觉图解",
  "tab.s1": "01 红绿先入 (0–4s)",
  "panel.s1": "镜头 1（0–4,000,000 us）：保留真实原速画面，先让学生观察红光与绿光交叠呈黄。",
  "tab.s2": "02 追问预测 (4–8s)",
  "panel.s2": "镜头 2（4,000,000–8,000,000 us）：第 8 秒停顿抛课堂预测问题“再加蓝光中心会变什么色？”",
  "tab.s3": "03 三光合白 (8–12s)",
  "panel.s3": "镜头 3（8,000,000–12,000,000 us）：蓝光切入中心呈白，真实原片承担现象证据。",
  "tab.s4": "04 原理解释 (12–16s)",
  "panel.s4": "镜头 4（12,000,000–16,000,000 us）：切换生成解释图与 WAV 驱动单行字幕，完成四层验收归档。",
  "l0.t": "下载 16 秒公开示意片 (MP4)",
  "l0.d": "零依赖三基色演示视频原文件",
  "l1.t": "llms.txt · agent.json 离线索引",
  "l1.d": "面向 Coding Agent 的结构化入口与离线任务",
  "l2.t": "jianying-draft-collab 伴生仓库",
  "l2.d": "原生可编辑多轨剪映草稿与 26 dB 旁白避让混音",
  "l3.t": "生生 · Eve of RSI (ASC 2.0 v2.2)",
  "l3.d": "多模态教学产线背后的跨宿主自生长细胞协议"
},
    en: {
  "brand.title": "teaching-experiment-video",
  "nav.lab": "Lab",
  "nav.arch": "Blueprint",
  "nav.links": "Resources",
  "nav.prompt": "AI Prompt",
  "hero.title": "Show Real Lab Phenomena First, Then Deliver WAV-Synced Editable Drafts",
  "hero.lead": "Distilled from five middle-school physics lab videos: observation/explanation tables, microsecond cutlists, three image routes, word-timed captions, state.json resume, and a 4-layer gate.",
  "hero.ctaPrimary": "Copy AI Prompt",
  "hero.ctaSecondary": "Open GitHub Repo",
  "v1.t": "Observation Before Theory",
  "v1.d": "Raw lab footage proves phenomena; diagrams explain principles clearly.",
  "v2.t": "3 Image Routes + Real WAV Sync",
  "v2.d": "Switch across Native Agent / ChatGPT browser / Bailian with WAV-timed single-line captions.",
  "v3.t": "Checkpointed state.json",
  "v3.d": "Resume across sessions or harnesses without reworking finished media.",
  "lab.title": "16-Second 4-Shot RGB Cutlist Switchboard",
  "arch.title": "Six-Stage Pure-Vector Pipeline",
  "links.title": "Sample Media, Agent Files & Ecosystem",
  "prompt.title": "One-Click AI-Native Offline Cutlist Check",
  "prompt.body": "Clone https://github.com/yuxuan6426/teaching-experiment-video, read AGENTS.md and SKILL.md, run offline `python tools/reuse.py show cutlist` and `python -B tools/cutlist.py demo` to verify 4 shots totaling 16,000,000 us without calling paid services.",
  "prompt.copy": "Copy Prompt",
  "prompt.copied": "Copied ✓",
  "media.title": "Sample Media & Editorial Diagram",
  "media.videoCap": "16s RGB Additive Mixing Sample (./media/light.mp4 · 4 shots = 16,000,000 us)",
  "media.artCap": "Swiss editorial illustration of optical RGB lab, storyboard frames & audio tracks",
  "tab.s1": "01 R+G Intro (0-4s)",
  "panel.s1": "Shot 1 (0–4,000,000 us): Keep real-speed observation of red + green overlapping to yellow.",
  "tab.s2": "02 Predict (4-8s)",
  "panel.s2": "Shot 2 (4,000,000–8,000,000 us): Pause at 8s to ask students to predict adding blue light.",
  "tab.s3": "03 RGB White (8-12s)",
  "panel.s3": "Shot 3 (8,000,000–12,000,000 us): Blue beam enters and center turns white—real footage proves the result.",
  "tab.s4": "04 Explain (12-16s)",
  "panel.s4": "Shot 4 (12,000,000–16,000,000 us): Switch to explanatory diagram + WAV-timed captions and pass 4-layer checks.",
  "l0.t": "Download 16s RGB Sample (MP4)",
  "l0.d": "Direct public sample video file",
  "l1.t": "llms.txt & agent.json",
  "l1.d": "Structured offline entry for Coding Agents",
  "l2.t": "jianying-draft-collab Companion",
  "l2.d": "Editable multitrack Jianying drafts & 26 dB ducking",
  "l3.t": "ShengSheng · Eve of RSI (ASC 2.0 v2.2)",
  "l3.d": "Cross-harness self-growing skill cell protocol"
}
  };
  const TAB_CMDS = {"s1":"python tools/reuse.py show cutlist","s2":"python -B tools/cutlist.py demo","s3":"./scripts/bootstrap.ps1 -CheckOnly","s4":"./scripts/run.ps1 -Script doctor"};
  const TITLES = {"zh":"teaching-experiment-video — 教学实验视频制作技能","en":"teaching-experiment-video — Observe-First Teaching Video Skill"};
  const EN_HREFS = {};

  const params = new URLSearchParams(window.location.search);
  let lang = params.get('lang') === 'en' ? 'en' : 'zh';
  let theme = params.get('theme') === 'dark' ? 'dark' : 'light';
  let activeTab = "s1";

  const root = document.documentElement;
  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const tabDesc = document.getElementById('tab-desc');
  const tabCmd = document.getElementById('tab-cmd');
  const diagram = document.getElementById('workflow-diagram');
  const copyBtn = document.getElementById('copy-prompt');
  const promptEl = document.getElementById('prompt-text');

  function syncDiagram() {
    if (diagram) diagram.src = `assets/workflow-${lang}-${theme}.svg`;
  }

  function applyLang(nextLang) {
    lang = nextLang;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = TITLES[lang];
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    Object.entries(EN_HREFS).forEach(([idx, pair]) => {
      const a = document.getElementById('eco-link-' + idx);
      if (a) a.href = lang === 'en' ? pair.en : pair.zh;
    });
    if (tabDesc && dict['panel.' + activeTab]) tabDesc.textContent = dict['panel.' + activeTab];
    if (tabCmd && TAB_CMDS[activeTab]) tabCmd.textContent = TAB_CMDS[activeTab];
    if (langBtn) langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    syncDiagram();
  }

  function applyTheme(nextTheme) {
    theme = nextTheme;
    root.setAttribute('data-theme', theme);
    if (themeBtn) themeBtn.textContent = theme === 'dark' ? 'LIGHT' : 'DARK';
    syncDiagram();
  }

  if (langBtn) langBtn.addEventListener('click', () => applyLang(lang === 'zh' ? 'en' : 'zh'));
  if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));

  document.querySelectorAll('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-tab') || activeTab;
      document.querySelectorAll('.tab').forEach((b) => b.classList.toggle('active', b === btn));
      const dict = I18N[lang];
      if (tabDesc && dict['panel.' + activeTab]) tabDesc.textContent = dict['panel.' + activeTab];
      if (tabCmd && TAB_CMDS[activeTab]) tabCmd.textContent = TAB_CMDS[activeTab];
    });
  });

  if (copyBtn && promptEl) {
    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(promptEl.textContent || ''); } catch {}
      copyBtn.textContent = I18N[lang]['prompt.copied'];
      setTimeout(() => { copyBtn.textContent = I18N[lang]['prompt.copy']; }, 1600);
    });
  }

  applyLang(lang);
  applyTheme(theme);
})();
