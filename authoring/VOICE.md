# 从第一句台词到整套配音

先分清三份东西。**音色**决定谁在讲，**配音稿**决定讲什么，**成品录音**取决于音色、实际文本、语速和停顿。仓库已有米吴课程的完成版录音，播放不需要账户。公开文件不包含原制作人的密钥、私人音色 ID 或复刻母带。重新合成时不要承诺一模一样。

从根目录执行命令。先完成第 1、2 步。只交付文字稿时，到这里就可以停下，写明未合成。

## 1　先做一份能自然说出来的稿子

```text
读一节课的目标、活动顺序、材料和易错点。把开场写成孩子可以猜的问题，任务写成一次邀请。
再写导入、演示、练习、总结四段口语。每段先说孩子在看什么，再说请他做什么。
讲清从哪里开始、改几样东西、如何检查。保留思考停顿，不要同时读出教师指示、镜头说明和答案。
逐字查数字、单位、外文缩写、专名和多音字。把适合朗读的说法放进台词，屏幕公式和代码另存。
给出一张试听表，列出每段最容易读错的词、预期读法、是否漏字、停顿、杂音和复核结果。
```

例如画面可以写「○ △ ○ △」，声音读作「圆，三角，圆，三角。下一张你想放什么？」。代码保留 `500`，口播可以用「五百毫秒」。如果口播有改字，先更新源稿，再出字幕。

| 片段 | 独立课程 `course.json` | 原 EV3 网站 `lesson-NN.ts` |
| --- | --- | --- |
| `opening` | `panels[0].line` | `experience.opening.speech` |
| `task` | `panels[1].line` | `experience.stages` 中任务格的 `comic.speech` |
| `intro` | 四段 `stages[].script` | `introScript`、`demoScript`、`practiceScript`、`summaryScript` |
| `all` | 每课三个文件 | 每课三个文件 |

EV3 第 1 课两句分别用 `lesson01Comic.opening.dialogue` 和 `lesson01Comic.ending.dialogue`。传 `--part=task` 得到 `lesson1-comic-ending.mp3`。原站的[解析器](../app/scripts/lesson-source.mjs)仅读取直接声明的文本、数组和对象。不要用函数调用、拼接或带插值的模板生成这些字段。

两个工具都会用 `<#0.6#>` 拼接四段旁白，意图在段间停顿 0.6 秒。无需手填，字幕不要写这个标记。工具限制单次文本长度小于 10000，超长就先精简或分课。[MiniMax 同步语音合成说明](https://platform.minimax.cn/docs/api-reference/speech-t2a-http)

## 2　先离线核稿，确认到底会送出哪些文字

独立课不需要网站依赖。把 `authoring/example` 换成 `my-course` 就是自己的课。

```sh
node authoring/course.mjs voice authoring/example --lesson=1 --part=opening --dry-run
node authoring/course.mjs voice authoring/example --lesson=all --part=all --dry-run
```

原站先运行一次 `pnpm install --frozen-lockfile`，再执行以下命令。

```sh
pnpm design:voice --dry-run
pnpm generate:audio --lesson=2 --part=all --dry-run
pnpm generate:audio --part=all --dry-run
```

前一组依次列出 1、9 段。后一组分别显示设计请求、第 2 课的 3 段、原课全部 30 段。**预览只打印文字，听不到声音**。核对每课的两句与四段、是否重复、有没有漏读或传出个人信息。原站不指定课号会处理十节，不指定片段默认 `intro`。独立课默认第 1 课的 `opening`。

## 3　选择生成方式和账户

家长自己读也可以。按清单录三条，安静环境、固定话筒位置，留少许首尾空白，试听后导出 MP3，直接去第 6 步。

要使用 MiniMax，先在[官方平台](https://platform.minimax.cn/)确认账户、服务可用范围、剩余额度和计费规则。在账户的 API 密钥管理中创建自己的密钥。在电脑上将 [app/.env.example](../app/.env.example) 复制为 `app/.env`。有旧文件就只编辑对应行。用编辑器填写，禁止把值贴到聊天或命令历史。

```dotenv
MINIMAX_API_KEY=
MINIMAX_VOICE_ID=male-qn-qingse
```

默认使用国内接口，不需要更改地址。不要把密钥发到他人提供的代理地址。只在自己信任的本机运行。独立课的 `voice` 描述是给制作者看的，不会自动变成 ID。一次合成按同一个配置发声。

| 做法 | 具体操作 | 何时可继续 |
| --- | --- | --- |
| 系统音色 | 先用示例 ID，或从[音色管理](https://platform.minimax.cn/docs/guides/speech-voice-management)找到本账户可用的系统 ID | 用第 5 步的一句确认可用 |
| 文字设计 | 按第 4 步写描述、试听，再把选中的 ID 填回本机配置 | 同一音色能清晰读问句、数字和关键术语 |
| 自己或明确获授权的声音 | 确认本人同意复刻、上传及预期使用范围，准备干净的单人录音。按[官方复刻流程](https://platform.minimax.cn/docs/api-reference/voice-cloning-clone)上传取得 `file_id`，提交复刻请求和唯一 `voice_id`，在授权账户试听后填入配置 | 确认可使用和分享的范围。保留私密授权记录，移除待上传的私人文件 |

音色设计脚本不上传录音。仓库已有成品可以播放，不能据此推断可提取人物声音另作复刻。没有复刻授权就用系统音色、文字设计或自行朗读。某些账户或音色有模型、语言和可用期限限制，按实际平台信息核对。

## 4　可选，按文字设计自己的讲述者

先把角色、语气、速度、重点发音写成具体的声音描述。固定一句试听稿，每次只调整一个因素。下例在命令末尾保留 `--dry-run` 时仅核对请求。

```sh
node app/scripts/design-voice.mjs --prompt="成年普通话讲述者，语气温暖，像在桌边和孩子摆纸卡。每组略停，数字和问句清晰。" --text="两个圆挨着，就一定寄错了吗？试试每三张排成一组。" --dry-run
```

确认愿意发送文字和承担费用后，去掉末尾的 `--dry-run` 执行一次。脚本限制试听文字 1 至 500 字。按终端打印的目录打开 `app/.generated/voice-…/preview.mp3`。试听通过后，把同目录 `voice-id.txt` 的内容填入本机 `MINIMAX_VOICE_ID`。不要把 ID 提交到仓库。若设计多次，逐个记下试听意见，再选择一个。[官方音色设计接口](https://platform.minimax.cn/docs/api-reference/voice-design-design)

## 5　先一句，再一课，最后整套

**以下为联网合成，会把对应台词发送到服务商并可能计费。按路线选用，不要逐行重复跑已满意的片段。** [合成参数](../app/scripts/minimax.mjs)为 `speech-2.8-turbo`，中文增强，速度 0.95，音量 1，音调 0，情绪 happy，32 kHz 单声道 128 kbps MP3。其他语种或情绪须按模型能力调整和重新试听。

独立课程只有显式指定 `--synthesize` 才会合成。第一句满意后只做另外两段。

```sh
node authoring/course.mjs voice my-course --lesson=1 --part=opening --synthesize
node authoring/course.mjs voice my-course --lesson=1 --part=task --synthesize
node authoring/course.mjs voice my-course --lesson=1 --part=intro --synthesize
```

每次输出到新的 `app/.generated/course-…/01/`。第二课起可用 `--lesson=2 --part=all --synthesize`，按课号往后做。全套从头生成才用 `--lesson=all --part=all --synthesize`。整套 N 节将请求 3N 段，不会自动跳过已有的录音。只重做一个角色时，先切换本地音色，再指定对应片段。

原 EV3 网站的命令**没有** `--synthesize` 开关，去掉 `--dry-run` 就会联网。

```sh
pnpm generate:audio --lesson=2 --part=opening
pnpm generate:audio --lesson=2 --part=task
pnpm generate:audio --lesson=2 --part=intro
```

默认写 `app/.generated/audio/`，再次合成同名试听件会覆盖。满意就复制现有文件。`--write` 会再次请求合成并直接替换 `app/public/audio/` 的文件，结果可能不同。

## 6　逐个听，选好再装进课程

1. 对着稿子听全段。标记文件、时间、应读、实读、建议和复听结果。重点听首尾截断、数字、多音字、错读、漏句、突兀停顿、喘息、爆音、杂音和音量跳变。手机外放再听一遍。
2. 独立课把合格件复制成 `my-course/media/01/opening.mp3`、`task.mp3`、`intro.mp3`，后续按课号补零。原站复制到 `app/public/audio/`，保持原名。保留上一版备份，避免把不满意的试听件当成品。
3. 若视频已有旧音轨，按[画面与视频](MEDIA.md)替换、重排切点和字幕。独立课重新执行 `node authoring/course.mjs build my-course`，实际点播每段。原站另测四幕跳转。MP3、漫画短句、视频内声音分别打勾。
4. 建议试听记录写成「第 2 课 / 开场 / 00:03 / 两个圆 / 末字过轻 / 改停顿重做开场 / 待复听」。有疑问直接找原稿和原录音，不凭自动转写结果下结论。

## 卡住时先看这里

| 现象 | 下一步 |
| --- | --- |
| 没有 MP3 | 检查是否只做了离线预览，确认输出目录和课号。独立版默认只预览 |
| HTTP 失败、账户或音色报错 | 查本机密钥、服务区域、权限、余额、模型和音色可用性。不要在聊天中粘贴密钥或完整请求 |
| 网络中断或超时 | 先核对已生成的文件和平台记录，避免重复扣费。确认后只补失败的一段 |
| 声音正确但视频仍旧 | 直接播放 MP4，检查实际音轨，重新导出视频并校准 WebVTT |
| 配音读成代码或漏字 | 先修台词，离线核对，再只重做对应片段。涉及旁白的还要重做视频同步检查 |
| 本地检查通过但没试听证据 | 保持「待试听」。模拟接口只覆盖请求和写文件逻辑 |
