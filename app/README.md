# 机器人实验室前端

请在[仓库根目录](../README.md)运行命令。推荐使用 Node.js 22.12 以上的 22.x 和 pnpm 10。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## 课程编辑

每课的正文、实验步骤和示例代码都在 [src/data/lessons](src/data/lessons/) 中。课名需和 [report.md](../report.md) 对齐。第 1 课的两份下载程序和 A4 任务卡要与[试课原件](../docs/pilots/lesson-01/)一致。修改后运行 `pnpm check`，涉及浏览器交互时再运行 `pnpm test:e2e`。

## 语音与视频

网页默认提供文字，有可用的本地简体中文语音时显示朗读按钮。课程不随附预录音视频。

如需单独合成讲解，可复制 `.env.example` 为本目录的 `.env`，填入自己的 `MINIMAX_API_KEY`。从仓库根目录运行 `pnpm generate:audio --lesson=1` 会将第 1 课标题和四段讲稿发送到 MiniMax，可能产生费用，并覆盖同名 MP3。不带课号会处理全部课程。请先备份文件，确保可以向该服务提供讲稿，不要提交密钥。

在相应课程对象中添加 `audio: "audio/lesson1-intro.mp3"` 即可改用录音朗读第 1 课。各课的开场和任务也可配置自己的音频。若已准备好可分发的分段视频，可给 `narration` 添加 `media` 对象，填写 `video`、`captions`、`poster` 三个相对路径，并在 `starts` 填写从 0 开始、严格递增的四个起始秒数。所有资源放在 `app/public/` 下，字幕使用 WebVTT 格式。
