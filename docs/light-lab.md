# 先剪一段，再交给制作工具

[在线选片台](https://yuxuan6426.github.io/teaching-experiment-video/) · [示意片 MP4](https://yuxuan6426.github.io/teaching-experiment-video/media/light.mp4) · [四段讲解](../examples/rgb/lesson.json) · [English](light-lab.en.md)

## 试讲 16 秒

按顺序播放分开、重叠、加蓝、撤蓝四段。在 8 秒处暂停，让学生预测中心和两侧的颜色。看到白色后再撤去蓝光，回看黄色如何出现。讨论第 3 段时，可以问“看到白色需要哪些条件”。片中每个提示音标记一次切换，屏幕文字是教学提问。片中的 RGB 通道用代码绘制，没有实拍、配音或语音识别。

一段有授权的实拍可以讲同一问题。打开本地视频，分别定位入点和出点，写下看见的操作、可见现象、解释、限制和课堂提问。先记录相机拍到的颜色及亮度变化，再讨论光源比例、曝光与白平衡的影响。相机拍到“接近白色”时应保留这个限定。

**文件仅在当前标签页内使用。** 网页通过本地对象地址播放所选文件，不上传原片。用通用文件别名代替原文件名，别名与原件的对应关系请在本机记录。网页不保存编辑进度，换片、关闭或刷新前下载两张表。文本若以公式符号开头，导出时会增加英文单引号，以普通文本导入更稳妥。

## 复核两张表

网页导出 `index.csv` 和 `shots.csv`，与 [项目初始化器](../scripts/project.py) 的字段一致。按导出顺序逐行配对，源片区间和成片区间均为左闭右开，单位为整数微秒。

```sh
python -B tools/cutlist.py demo
python -B tools/cutlist.py demo --export ../light-notes
python -B tools/cutlist.py check ../light-notes/index.csv ../light-notes/shots.csv --duration-us 16000000
```

直接检查网页导出文件时，把上例的两个路径换成下载位置，将最后一项换成源片总时长。演示为 4 镜头、16,000,000 微秒。命令只校验当前示例的单一源片、原速和连续拼接。它不打开视频，也无法判断解释是否成立。草稿原生支持的复杂多轨剪辑可按[制作执行表](../references/execution.md)另行处理。

在独立的新项目中，核对别名、授权和时间后，把对应记录填入 `evidence/index.csv` 和 `storyboard/shots.csv`。示意镜头标为 `illustration`，自行选取的片段标为 `needs-review`。尚未录音的 `narration_id` 留空。已有项目先读 `state.json`，逐条合并，保留原有记录。

## 重新生成演示

分镜检查只需 Python 3.11+ 标准库。重绘时另需 Pillow 11+、支持 libx264、AAC、VP9 和 Opus 的 FFmpeg，以及 ffprobe。使用仓库外的新目录。

```sh
python -B tools/render_light.py ../rgb-preview
python -B scripts/media_audit.py ../rgb-preview/light.mp4 --expected-duration 16 --max-bytes 4000000 --report ../rgb-preview/review.json
```

[示例媒体检查报告](../examples/rgb/check-mp4.json)记录随网页发布的 MP4。不同编码器版本可能生成不同摘要。请在实际导出件中回放 0、4、8、12 秒附近的过渡，核对提示音、颜色与时长。媒体报告只检查轨道、完整解码、时长、哈希和大小。正式作品另需逐字核对字幕、听音和画面，见[验收说明](../references/workflow.md)。

## 来源与版本

[仓库工具](../tools/cutlist.py)、当前示例的脚本、文案和用它生成的三色光示意视频与提示音，按仓库的 [MIT 许可](../LICENSE) 随附。保留许可与原作者署名。实拍课程仅提供原链接。其他材料沿用[各自的权利说明](assets-and-licenses.md)。

这些工具位于 GitHub 仓库，未写入 1.1.0 的发行附件。发布前运行 `python -B tools/verify_release_parity.py`，保留基准清单和 36 个运行文件。独立的 `gh-pages` 分支使用 `media/` 放置两种演示格式、海报及对应检查报告。更新时将 `examples/rgb/lesson.json` 与 `course.js` 的示例同步，并核对浏览器与离线工具导出的两张表。
