# teaching-experiment-video · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/teaching-experiment-video/) · [JSON](../agent.json)

课堂结论需要回到有授权的原片。示例中的 RGB 光斑和四次提示音由代码生成。实拍的亮度、曝光和白平衡要单独检查。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Python 3.11+

```sh
python tools/reuse.py list
python tools/reuse.py search cutlist
python tools/reuse.py show cutlist
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## cutlist · 核对四个镜头能否连续剪接

检查四镜头示例，报告源片时长、成片时长。读取 examples/rgb/lesson.json 中第 3 段的课堂提问。区分示意和拍摄证据。

```sh
python tools/reuse.py show cutlist
```

第 3 镜使用原片第 8 至 12 秒。示例两张表以整数微秒计时，镜号顺序决定成片。 [`tools/cutlist.py`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/tools/cutlist.py#L44)

4 段合计 16,000,000 微秒，第 3 段请学生找出白色区域。画面仍需回放。

在根目录复核

```sh
python -B tools/cutlist.py demo
```


## evidence · 把三色光的观察和解释分开

在没有实拍记录的情况下，给出第 3 镜示意能说明的内容和需要回看片源的三项条件。

```sh
python tools/reuse.py show evidence
```

原片中能看到的颜色与加色模型的预测分开记录。 [`references/workflow.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/workflow.md#L7)

能演示 RGB 通道叠加。需核对光源强度、曝光和白平衡。


## resume · 从已有教学项目继续

说明两张 CSV 的目标位置和恢复已有项目的步骤。只写操作清单。

```sh
python tools/reuse.py show resume
```

项目初始化器生成证据表和镜头表的表头。 [`references/execution.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/execution.md#L11)

先读 state.json，再检查 evidence/index.csv 与 storyboard/shots.csv。


## audio · 让旁白和字幕共用真实时间

说明已有 WAV 如何得到连续音轨，语音溢出或字幕文稿不匹配时该检查什么。

```sh
python tools/reuse.py show audio
```

合成时长与导入时长需区分。时间槽过短时脚本会拒绝截断。 [`references/audio.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/audio.md#L26)

复核 placement.json 和音频哈希，修正脚本或时长，字幕与最终音频对齐。


## draft · 交接一个可回放的剪辑副本

列一份交接检查表，注明没有目标编辑器时哪些状态需要保留待核。

```sh
python tools/reuse.py show draft
```

草稿交接依赖原件保留、备份和目标软件的播放检查。 [`references/draft.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/references/draft.md#L9)

区分文件就绪与在目标版本中实际播放通过。


## audit · 检查导出件的两个轨道

读取 examples/rgb/check-mp4.json，对照 scripts/media_audit.py，提取格式及完整解码结果，并给出还需人工检查的事项。

```sh
python tools/reuse.py show audit
```

检查器完整解码视频和音频，报告时长、字节数与摘要。 [`examples/rgb/check-mp4.json`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/examples/rgb/check-mp4.json#L24)

示例为 1280×720、24 帧每秒、16 秒。另行检查画面、提示音和转场。


## parity · 核对 1.1.0 的原包范围

核对受保护的功能文件及仓库扩展的边界，并说明是否读取了原始附件。

```sh
python tools/reuse.py show parity
```

原包只接受记录过的元数据和换行适配。 [`docs/release-parity.md`](https://github.com/yuxuan6426/teaching-experiment-video/blob/main/docs/release-parity.md#L9)

默认检查 36 份文件，只有显式传入附件才检查原包。

在根目录复核

```sh
python -B tools/verify_release_parity.py
```

## 使用范围与维护

保留原片和在编草稿，不上传素材，不触发付费服务。 浏览器只整理单一源片的原速取段。云配音、识别和生图需另行配置和授权，剪映成片需在目标版本回放。

保留 1.1.0 的 36 个功能文件，运行发布一致性与离线测试。

缪雨轩 · 原创代码和示例 MIT · 第三方组件 Apache-2.0 · 课程视频保留原有权利
