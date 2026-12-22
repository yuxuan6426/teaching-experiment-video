window.ENTRIES = [
  {
    "id": "cutlist",
    "title": "核对四个镜头能否连续剪接",
    "en": "Check all four cuts",
    "path": "tools/cutlist.py",
    "anchor": "def check(evidence, shots, duration)",
    "tags": [
      "分镜",
      "剪辑",
      "时间",
      "shot list",
      "cut list",
      "storyboard",
      "timing"
    ],
    "evidence": [
      "第 3 镜使用原片第 8 至 12 秒。示例两张表以整数微秒计时，镜号顺序决定成片。",
      "Shot 3 uses seconds 8 to 12. Both tables use integer microseconds. Row order sets the timeline."
    ],
    "request": [
      "检查四镜头示例，报告源片时长、成片时长。读取 examples/rgb/lesson.json 中第 3 段的课堂提问。区分示意和拍摄证据。",
      "Check the four shots. Report both durations and read the third question in examples/rgb/lesson.json. Label the simulation clearly."
    ],
    "expected": [
      "4 段合计 16,000,000 微秒，第 3 段请学生找出白色区域。画面仍需回放。",
      "Four cuts total 16,000,000 µs. Shot 3 asks where white appears. Review playback separately."
    ],
    "command": "python -B tools/cutlist.py demo",
    "url": "https://github.com/yuxuan6426/teaching-experiment-video/blob/main/tools/cutlist.py#L44",
    "lookup": "python tools/reuse.py show cutlist"
  },
  {
    "id": "evidence",
    "title": "把三色光的观察和解释分开",
    "en": "Separate observation and interpretation",
    "path": "references/workflow.md",
    "anchor": "画面中心只是接近白色",
    "tags": [
      "三色光",
      "观察",
      "曝光",
      "RGB",
      "evidence"
    ],
    "evidence": [
      "原片中能看到的颜色与加色模型的预测分开记录。",
      "Keep the observed color separate from what an additive model predicts."
    ],
    "request": [
      "在没有实拍记录的情况下，给出第 3 镜示意能说明的内容和需要回看片源的三项条件。",
      "Describe what the third simulated shot illustrates. Name three conditions to check in the original footage."
    ],
    "expected": [
      "能演示 RGB 通道叠加。需核对光源强度、曝光和白平衡。",
      "The model illustrates RGB addition. Check light levels, exposure and white balance."
    ],
    "url": "https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/workflow.md#L7",
    "lookup": "python tools/reuse.py show evidence",
    "command": "python tools/reuse.py show evidence"
  },
  {
    "id": "resume",
    "title": "从已有教学项目继续",
    "en": "Resume an existing lesson",
    "path": "references/execution.md",
    "anchor": "已有目录不要重新初始化",
    "tags": [
      "目录",
      "接续",
      "项目",
      "state.json",
      "resume"
    ],
    "evidence": [
      "项目初始化器生成证据表和镜头表的表头。",
      "The initializer creates empty evidence and shot templates."
    ],
    "request": [
      "说明两张 CSV 的目标位置和恢复已有项目的步骤。只写操作清单。",
      "Identify the two CSV destinations. Explain how to resume a project without changing its files."
    ],
    "expected": [
      "先读 state.json，再检查 evidence/index.csv 与 storyboard/shots.csv。",
      "Read state.json and inspect evidence/index.csv and storyboard/shots.csv."
    ],
    "url": "https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/execution.md#L11",
    "lookup": "python tools/reuse.py show resume",
    "command": "python tools/reuse.py show resume"
  },
  {
    "id": "audio",
    "title": "让旁白和字幕共用真实时间",
    "en": "Align captions with real audio",
    "path": "references/audio.md",
    "anchor": "未设 slot_ms",
    "tags": [
      "字幕",
      "配音",
      "静默",
      "ASR",
      "caption",
      "narration"
    ],
    "evidence": [
      "合成时长与导入时长需区分。时间槽过短时脚本会拒绝截断。",
      "The timeline includes padding. A slot shorter than its speech is rejected."
    ],
    "request": [
      "说明已有 WAV 如何得到连续音轨，语音溢出或字幕文稿不匹配时该检查什么。",
      "Explain how recorded WAVs form one track. What should be checked if speech overflows or text differs?"
    ],
    "expected": [
      "复核 placement.json 和音频哈希，修正脚本或时长，字幕与最终音频对齐。",
      "Review placement.json and audio hashes, revise the script or timing and align against final audio."
    ],
    "url": "https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/audio.md#L26",
    "lookup": "python tools/reuse.py show audio",
    "command": "python tools/reuse.py show audio"
  },
  {
    "id": "draft",
    "title": "交接一个可回放的剪辑副本",
    "en": "Hand off a playable copy",
    "path": "references/draft.md",
    "anchor": "文件路线仅操作副本",
    "tags": [
      "剪映",
      "草稿",
      "副本",
      "draft",
      "jianying"
    ],
    "evidence": [
      "草稿交接依赖原件保留、备份和目标软件的播放检查。",
      "A handoff requires the original, a backup and playback in the target editor."
    ],
    "request": [
      "列一份交接检查表，注明没有目标编辑器时哪些状态需要保留待核。",
      "Draft a handoff checklist and identify pending checks if the editor is unavailable."
    ],
    "expected": [
      "区分文件就绪与在目标版本中实际播放通过。",
      "Distinguish files ready for import from confirmed playback."
    ],
    "url": "https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/draft.md#L9",
    "lookup": "python tools/reuse.py show draft",
    "command": "python tools/reuse.py show draft"
  },
  {
    "id": "audit",
    "title": "检查导出件的两个轨道",
    "en": "Check the export tracks",
    "path": "examples/rgb/check-mp4.json",
    "anchor": "\"full_decode_passed\": true",
    "tags": [
      "成片",
      "验收",
      "时长",
      "ffmpeg",
      "decode",
      "media audit"
    ],
    "evidence": [
      "检查器完整解码视频和音频，报告时长、字节数与摘要。",
      "The checker fully decodes the streams and records duration, size and digest."
    ],
    "request": [
      "读取 examples/rgb/check-mp4.json，对照 scripts/media_audit.py，提取格式及完整解码结果，并给出还需人工检查的事项。",
      "Read examples/rgb/check-mp4.json against scripts/media_audit.py, report stream details and identify checks left to a human."
    ],
    "expected": [
      "示例为 1280×720、24 帧每秒、16 秒。另行检查画面、提示音和转场。",
      "The sample is 1280×720, 24 fps and 16 seconds. Review images, tones and transitions separately."
    ],
    "url": "https://github.com/yuxuan6426/teaching-experiment-video/blob/main/examples/rgb/check-mp4.json#L24",
    "lookup": "python tools/reuse.py show audit",
    "command": "python tools/reuse.py show audit"
  },
  {
    "id": "parity",
    "title": "核对 1.1.0 的原包范围",
    "en": "Check the 1.1.0 source boundary",
    "path": "docs/release-parity.md",
    "anchor": "功能文件",
    "tags": [
      "版本",
      "发布",
      "联想",
      "release",
      "parity"
    ],
    "evidence": [
      "原包只接受记录过的元数据和换行适配。",
      "Only documented metadata and line-ending adjustments are allowed."
    ],
    "request": [
      "核对受保护的功能文件及仓库扩展的边界，并说明是否读取了原始附件。",
      "Check packaged files against the baseline. State whether the release attachment was also checked."
    ],
    "expected": [
      "默认检查 36 份文件，只有显式传入附件才检查原包。",
      "The default checks 36 files. An original attachment is checked only when supplied."
    ],
    "command": "python -B tools/verify_release_parity.py",
    "url": "https://github.com/yuxuan6426/teaching-experiment-video/blob/main/docs/release-parity.md#L9",
    "lookup": "python tools/reuse.py show parity"
  }
];
