window.COURSE = {
  "title": [
    "把实验里的关键几秒，剪成学生能跟上的一课",
    "Teaching Experiment Video"
  ],
  "kicker": [
    "教学实验视频制作",
    "From footage to a lesson"
  ],
  "lead": [
    "先让学生看，再让他们解释。用 16 秒三色光示例练习选片，或在浏览器本地打开有权使用的录像。把看见的动作、现象和解释分栏记录，导出带时间码的证据表和分镜表，接着用技能制作旁白、字幕和剪映草稿。",
    "Turn a classroom recording into a sequence students can follow. Try the 16-second RGB example or open an authorized local video. Record the action, observation and explanation separately. Export two timed CSVs for the next steps in narration, captions and editing."
  ],
  "heading": [
    "把一个制作步骤交给助手",
    "Hand off a production step"
  ],
  "search": [
    "选择当前卡住的环节，复制原文件位置、离线命令和验收要求。",
    "Choose a step for a source link, a local check and a brief with a concrete acceptance test."
  ],
  "placeholder": [
    "试试 分镜、字幕、验收",
    "Try storyboard, captions or audit"
  ],
  "sourceTitle": [
    "哪些镜头能作证？",
    "What counts as evidence?"
  ],
  "source": [
    "课堂结论需要回到有授权的原片。示例中的 RGB 光斑和四次提示音由代码生成。实拍的亮度、曝光和白平衡要单独检查。",
    "Base each claim on a recording you have permission to use. The RGB spots and four cue tones are generated. Check lighting, exposure and white balance against the original camera footage."
  ],
  "rights": [
    "缪雨轩 · 原创代码和示例 MIT · 第三方组件 Apache-2.0 · 课程视频保留原有权利",
    "Yuxuan Miao · Original code and sample MIT · Third-party component Apache-2.0 · Original course video rights apply"
  ],
  "limits": [
    "浏览器只整理单一源片的原速取段。云配音、识别和生图需另行配置和授权，剪映成片需在目标版本回放。",
    "The editor prepares normal-speed cuts from one source. Cloud speech, transcription and images require separate setup and consent. Review the final export in the target editor."
  ],
  "guard": [
    "保留原片和在编草稿，不上传素材，不触发付费服务。",
    "Preserve source files and active drafts. Keep footage local and leave paid services off."
  ],
  "name": "实验剪辑室",
  "repo": "https://github.com/yuxuan6426/teaching-experiment-video",
  "drill": false,
  "first": "cutlist",
  "runtime": "Python 3.11+",
  "docs": [
    "https://github.com/yuxuan6426/teaching-experiment-video/blob/main/README.md",
    "https://github.com/yuxuan6426/teaching-experiment-video/blob/main/README.en.md"
  ],
  "maintain": "https://github.com/yuxuan6426/teaching-experiment-video/blob/main/AGENTS.md",
  "assets": [
    [
      "agent.json",
      "./agent.json"
    ],
    [
      "llms.txt",
      "./llms.txt"
    ],
    [
      "llms-full.txt",
      "./llms-full.txt"
    ]
  ]
};
window.PRODUCT_DATA = {
  "source": "light.mp4",
  "duration_us": 16000000,
  "kind": "simulation",
  "warning": [
    "RGB 颜色示意。实拍结论要回看原片，记录光源配比、曝光和白平衡。",
    "RGB illustration. Check source footage, light balance, exposure and white balance before reporting observations."
  ],
  "stages": [
    {
      "at": 0,
      "end": 4000000,
      "short": [
        "分开",
        "Separate"
      ],
      "action": [
        "先分开红光和绿光。",
        "Begin with red and green apart."
      ],
      "result": [
        "能看到两个分开的光斑。",
        "The two patches are separate."
      ],
      "explain": [
        "先辨认两个独立的颜色通道。",
        "Identify each channel before combining them."
      ],
      "cue": [
        "先看两束光各是什么颜色。",
        "Which two colors do you see?"
      ]
    },
    {
      "at": 4000000,
      "end": 8000000,
      "short": [
        "重叠",
        "Overlap"
      ],
      "action": [
        "让红、绿两个光斑靠近并重叠。",
        "Bring the red and green patches together."
      ],
      "result": [
        "重叠区域呈黄色，两边仍为红色和绿色。",
        "The overlap is yellow. Red and green remain at the sides."
      ],
      "explain": [
        "在 RGB 示意中，叠加红、绿通道得到黄色。",
        "In this RGB model, red and green together give yellow."
      ],
      "cue": [
        "交叠的地方变成了什么颜色？",
        "What color appears in the overlap?"
      ]
    },
    {
      "at": 8000000,
      "end": 12000000,
      "short": [
        "加蓝",
        "Add blue"
      ],
      "action": [
        "保持红、绿通道点亮，逐渐加入蓝光。",
        "Keep red and green on, then add blue."
      ],
      "result": [
        "三色共同覆盖的区域变白，旁边出现青色和品红。",
        "The center becomes white. Cyan and magenta appear alongside it."
      ],
      "explain": [
        "这里三个通道取相同的最大值。真实画面的颜色还受光强和相机设置影响。",
        "All three channels reach the same maximum here. Lighting and camera settings affect a real recording."
      ],
      "cue": [
        "找一找，白色只出现在哪里？",
        "Where exactly does white appear?"
      ]
    },
    {
      "at": 12000000,
      "end": 16000000,
      "short": [
        "撤蓝",
        "Remove blue"
      ],
      "action": [
        "逐渐关掉蓝色通道，再看中心。",
        "Fade out blue and look at the center again."
      ],
      "result": [
        "原来的白色区域重新显出黄色。",
        "Yellow returns where white was visible."
      ],
      "explain": [
        "回到两通道状态，比较加蓝前后的画面。",
        "Compare this two-channel state with the view before blue was added."
      ],
      "cue": [
        "蓝光撤掉后，中心还会是白色吗？",
        "Will the center stay white without blue?"
      ]
    }
  ]
};
