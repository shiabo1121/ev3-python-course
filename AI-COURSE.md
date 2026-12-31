# 把仓库交给 AI，做一套孩子想上的课

先说清楚孩子下课后能做什么。比如「给他一条新图案，他能找出重复的一组，接着排，再解释为什么」。然后把孩子喜欢的角色放进一个需要这个本领才能解决的问题里。

如果你只想试试效果，打开 [三节数学样课的源稿](authoring/example/course.json)。如果你想做自己的课，把下面这段话和你的需求一起交给能读写文件、运行命令的 AI。单纯聊天的 AI 也能写稿，但需要有人保存文件、执行命令并反馈实际结果。

## 一段可直接复制的指令

```text
请在这个仓库里实际完成一套能拿来试讲的课程。先读 AGENTS.md、AI-COURSE.md 和 authoring/BRIEF.md。
本次需求：给 7 岁孩子做三节每节 15 分钟的科学课，孩子喜欢海底探险。
让孩子用纸面上的分类卡，按一种可见特征分类、换标准重分、说清同一张卡为什么会换组。
请自创海底邮递员，允许口答，只用纸笔。交付独立课程，先做文字和互动版，预算为零。

1. 运行 node authoring/course.mjs init my-course --count=3（按需求改节数）。已有目录先读进度，勿覆盖。
   把需求整理到 my-course/BRIEF.md。只询问影响学科正确性、安全、授权或交付形式的必要问题。
   其余假设写出来。先读 authoring/ 下的 LESSONS.md、example/course.json 和 model.mjs。
2. 从结课任务倒推每节课，保存 my-course/PLAN.md。写清先备、动作、观察证据、误解和纠错。
   先完成并实际构建首课。站在没看过答案的孩子和第一次带课的家长两个角度各审一遍，改完再扩到全套。
3. 把试讲稿从 my-course/pilot 合并到整套课程的第一课。
   写完整 course.json，逐课写教案、纸上活动、师生台词、两个漫画镜头、四幕旁白及画面、题目和答案。
   学科事实和答案需独立复核，记录来源或推演。不得用样课内容改几个名字凑数。
4. 执行 check、build 和所有课的 voice --dry-run。逐课试答，记录失败与修复。
   阅读 authoring/VOICE.md 和 authoring/MEDIA.md。只在有明确授权、相应工具和预算时制作媒体。
   不读取或展示密钥，不上传私人录音，不花钱，不推送。如果缺少工具，保留制作清单并逐项说明。
5. 按 authoring/REVIEW.md 写 my-course/REVIEW.md 和 my-course/STATUS.md。给出可打开的学生页、教案、清单、核查结果及未验收项。
   以实际文件与命令输出为准。保留原 EV3 网站、米吴课程和许可证，不要声称已试教或已真机验证。
```

替换上面「本次需求」的三行就能换题材。需要更多控制时，复制[需求表](authoring/BRIEF.md)填好后附上。家长不需要知道数据结构。可以先说「孩子喜欢侦探，读字慢，怎样用餐桌上的纸片学会找规律？」再请 AI 帮忙拟定最后一项任务。

## 在本机先跑通一次

在解压后的项目根目录或包含本文件的仓库根目录操作。推荐 [Node.js](https://nodejs.org/) 22.12 以上的 22.x。下列独立课程命令用 Node 内置模块即可，不用安装网站依赖，也不会调用大模型或语音接口。

```sh
node --version
node authoring/course.mjs check authoring/example
node authoring/course.mjs build authoring/example
node authoring/course.mjs voice authoring/example --lesson=all --part=all --dry-run
node --test authoring/course.test.mjs
```

应该看到三节课、九段文字和缺少 21 项媒体的提示。打开 `authoring/example/preview/index.html`，先故意选错，再改对。点击「打印学生讲义」试试。家长打开同目录的 `teacher.md`，做图和配音的人打开 `production.json`。样课是可用纸卡试讲的文字版，未配图片、声音或视频。参考[样课交接记录](authoring/example/STATUS.md)可以看到答案推演、修订理由和待验证项目。

## 从空目录做到可以交付

| 顺序 | 谁做什么 | 检查点 |
| --- | --- | --- |
| 1 | 家长与 AI 确定[需求](authoring/BRIEF.md)，选择下面的一条路线 | 有年龄、先备、最后任务、时间、材料、预算和禁止事项 |
| 2 | AI 按[教案手册](authoring/LESSONS.md)倒推大纲，先做第一课 | 家长看得懂操作，孩子能先猜再试。换一道题也能判断学会没有 |
| 3 | AI 扩展全套，生成学生页和家长教案 | 课与课有递进。课堂分钟数、材料和答案核对完成 |
| 4 | 按[画面与视频](authoring/MEDIA.md)先定角色和分镜，按[声音手册](authoring/VOICE.md)试一段，再确认制作范围 | 没有预算时保留台词和分镜，能继续纸上试课 |
| 5 | 制作人核对实际录音，剪辑视频并逐句打轴 | 声音、字幕、画面和孩子操作一致。补媒体后重新构建 |
| 6 | 按[验收与交接](authoring/REVIEW.md)做独立复核及试讲 | 保留失败项、验证证据、下一步和版本。未验证的项目单列 |

### 路线 A　做另一门课或改变节数

```sh
node authoring/course.mjs init my-course --count=3
```

这一步只创建空白结构。先在新目录保存需求和大纲，按手册填完 `course.json` 再继续。每次修改只改源稿，`build` 会重写以下三个派生文件。

```sh
node authoring/course.mjs check my-course
node authoring/course.mjs build my-course
node authoring/course.mjs voice my-course --lesson=all --part=all --dry-run
```

- `my-course/preview/index.html` 是学生用的独立网页，含每课一题带反馈的单选、动手任务、迁移练习、讲稿和打印版。
- `my-course/preview/teacher.md` 是分分钟的教案，含提问、误解、补救、分层、参考答案和试讲记录。
- `my-course/preview/production.json` 列出每课两个画面、三段配音、一部视频和一份字幕的文件名与制作输入。
- `my-course/media/01/` 等目录用于放已通过检查的媒体。打包要保留 `preview/` 和 `media/` 的相对位置。仅发学生时可单发 `preview/index.html` 和必要媒体，另附许可和权利说明。

AI 负责写内容，脚本负责按固定结构检查和排版。独立页不会自动出现在 EV3 首页，不带真机模拟、进度存档或学科专属交互。需要拖拽、口语识别或新的模拟器时，另列交互规则、无障碍替代方案和测试，再开发组件。一个文本模板无法验证孩子是否学会了。

### 路线 B　改编已有的十课 EV3 网站

先用[原课对照表](authoring/LESSONS.md#改编原有的-ev3-网站)找出涉及的源文件，再读[制作手记](docs/design/MAKING-OF.md)、[架构](docs/ARCHITECTURE.md)和[真机准备](docs/EV3-SETUP.md)。保留编号、硬件安全约束、内容校验和进度兼容。独立课程的 JSON 不会改写原站。只需要更换故事时，先试一节，避免一次重做三十段配音。

本项目仅限非商业用途。分享前保留 [LICENSE](LICENSE) 与 [NOTICE.md](NOTICE.md)，逐项确认素材使用范围。若涉及侵权，请[联系作者删除](https://github.com/shiabo1121/ev3-python-course/issues/new?template=rights.md)。
