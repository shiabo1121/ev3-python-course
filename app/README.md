# 米吴科学冒险 · 前端与制作工具

请在[仓库根目录](../README.md)运行命令。推荐使用 Node.js 22.12 以上的 22.x 和 pnpm 10。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

运行课件后打开[真机准备](http://localhost:3000/#/ev3-setup)，可以下载静音测试程序并打印清单。[EV3 环境搭建与烧录指南](../docs/EV3-SETUP.md)也可单独阅读。

进入[创作手记](http://localhost:3000/#/making-of)，看两张角色三视图、复制漫画提示词、对照试听短句和完整旁白。制作流程与案例见[米吴和原子小象的有声漫画是怎样做出来的？](../docs/design/MAKING-OF.md)。

其他主题的独立模板见[AI 制课入口](../AI-COURSE.md)。[逐步配音手册](../authoring/VOICE.md)对比两套命令的默认行为、费用开关、输出位置和复核办法。

## 音色和配音

网站使用仓库内的 MP3、MP4 和 WebVTT。运行和播放无需 API 密钥。以下命令仅读取本地台词，不发出网络请求。

```sh
pnpm design:voice --dry-run
pnpm generate:audio --lesson=2 --part=all --dry-run
```

如需正式生成，复制 [.env.example](.env.example) 为本目录的 `.env` 并设置 `MINIMAX_API_KEY`。下列命令会向 MiniMax 发送相应提示词或台词，可能产生费用。

| 操作 | 从仓库根目录执行 |
| --- | --- |
| 根据文字设计一个新音色，试听后将生成的 ID 填入 `MINIMAX_VOICE_ID` | `pnpm design:voice` |
| 第 2 课开场对白 | `pnpm generate:audio --lesson=2 --part=opening` |
| 第 2 课任务对白 | `pnpm generate:audio --lesson=2 --part=task` |
| 第 2 课四段合成一条完整旁白 | `pnpm generate:audio --lesson=2 --part=intro` |
| 第 2 课三份 MP3 | `pnpm generate:audio --lesson=2 --part=all` |

音色试听文件在 `app/.generated/voice-*/`，配音默认写到 `app/.generated/audio/`。两者均已加入 Git 忽略列表。默认系统音色用于演示。要使用自己已获授权的音色，请把对应的 ID 写入本地配置。

不传课号会处理全部十课。不传 `--part` 默认生成每课整段讲解。使用 `--write` 会发起合成并覆盖 `app/public/audio/` 对应的 MP3。若已经试听满意，可以直接复制选好的文件，避免再次合成。替换视频音轨后请重新制作字幕和章节时间点。

## 课程编辑与检查

课程数据位于 [src/data/lessons](src/data/lessons/)。课名需与 [report.md](../report.md) 对齐。第 1 课两份下载程序和 A4 任务卡需与[试课原件](../docs/pilots/lesson-01/)一致。修改后运行 `pnpm check` 和 `pnpm test:e2e`。
