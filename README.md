# 用 AI 做孩子喜欢的课

从孩子喜欢的角色出发，和 AI 一起写教案、做互动练习、给漫画配音。我把这套方法分享给家长和老师，也附上了我为女儿做的 10 节 EV3 Python 亲子实验课《米吴科学冒险》。

**[复制完整制课指令](AI-COURSE.md#一段可直接复制的指令)** · [下载项目 ZIP](https://github.com/shiabo1121/ev3-python-course/archive/refs/heads/main.zip) · [看米吴的第一课](#米吴科学冒险)

## 先做一节，再做整套

**孩子喜欢什么？学完以后，孩子能自己做成什么？**

解压项目，用能读写文件、运行命令的 AI 助手打开整个文件夹。把孩子的兴趣和目标写进下面这段指令，发给 AI。

```text
请先阅读 AI-COURSE.md。
在新目录里按独立课程的流程做课。
孩子 7 岁，喜欢给玩偶送信。
请以月兔邮局为背景，设计三节数学课。
每节 15 分钟，只用纸笔。
最后让孩子找出一排邮票里的错卡，
并解释为什么要换掉它。

先列出三节课的大纲，
再生成第一课的教案和互动练习。
请自己试答，检查提示有没有泄露答案。
先做文字版，不调用付费服务。
```

拿第一课和孩子试一次。记下孩子在哪一步需要提示，再让 AI 调整后面的课。

| 阶段 | 制作方法 |
| --- | --- |
| 备课 | [写清需求](authoring/BRIEF.md)，从最后的任务[倒推每节课的教案](authoring/LESSONS.md)。 |
| 绘图 | [定好角色](docs/design/MAKING-OF.md)，再画[两格漫画](docs/design/PROMPTS.md)。第一格请孩子猜，第二格请孩子试。 |
| 配音 | [设计音色，先试听一句](authoring/VOICE.md)。录音定稿后再[剪视频、排字幕](authoring/MEDIA.md)。 |
| 试讲 | [核对答案和提示](authoring/REVIEW.md)，把试讲结果记下来，方便下一个 AI 接着做。 |

<details>
<summary><strong>试做数学样课《月兔邮局》</strong></summary>

孩子先补齐邮票带，再给图形分组，最后找回一张被换掉的邮票。[三节课的源稿](authoring/example/course.json)已经写好。安装 [Node.js](https://nodejs.org/) 22.12 或更高的 22.x 版本，在项目根目录运行以下命令。

```sh
node authoring/course.mjs build authoring/example
```

打开 `authoring/example/preview/index.html` 就能答题和打印。同目录下的 `teacher.md` 是家长教案，`production.json` 是媒体制作清单。这个示例无需 API 密钥，未制作图片、配音和视频，构建时会提示缺少 21 项媒体。

</details>

## 米吴科学冒险

我女儿特别喜欢米吴的科学漫画，每出一本都要买。我一直想教她编程，之前也做过一套课，可她不太喜欢。后来我想她这么喜欢米吴，要是直接把米吴做到课程里面，把课程当作漫画来看，**孩子会喜欢吗？**，**要是米吴遇到一个难题，想请她帮忙呢？**

于是，第一节课就从她最喜欢的原子小象发来的两条秘密信号开始。

| 米吴发现了什么？ | 轮到孩子出题了 |
| --- | --- |
| ![米吴和原子小象看着两张相同的 OK 卡](app/public/images/miwu/lesson-01-comic-opening.webp) | ![米吴伸手邀请孩子给两条信号定暗号](app/public/images/miwu/lesson-01-comic-ending.webp) |
| [听米吴提问](app/public/audio/lesson1-comic-opening.mp3) | [听米吴布置任务](app/public/audio/lesson1-comic-ending.mp3) |

一条信号先亮灯，再响一声。另一条把顺序调过来。两条最后都显示 `OK`。女儿可以给两种顺序各定一个意思，选一条发给我，让我猜。就这样，我们一起学了**指令的执行顺序**。

写下这段话时，我们一起上了两节课，她对两节都很感兴趣。我把课件、源码和制作方法分享出来，希望你也能[换成孩子喜欢的主角](docs/design/MAKING-OF.md#给孩子换个主角)，做一节你们都想上的课。

**先用纸卡玩 15 分钟**

打印 [A4 任务卡](docs/pilots/lesson-01/task-card.pdf)，照着[家长教案](docs/pilots/lesson-01/README.md)玩一次。没有 EV3 也能用纸卡发暗号。先让孩子猜，再看[第一课讲解视频](app/public/video/lesson1-narration.mp4)。

<details>
<summary><strong>展开 10 节 EV3 Python 课程目录</strong></summary>

整套课面向小学低年级，包含 20 格有声漫画、30 段配音、10 部四幕讲解视频和中文字幕。[预览课程网站](docs/preview.png) · [阅读课程设计](report.md)

| 课次 | 实验 | 孩子要解决的问题 |
| --- | --- | --- |
| 01 | [原子小象的秘密信号](app/src/data/lessons/lesson-01.ts) | 交换两个动作，消息怎么变了？ |
| 02 | [回声站的声音密码](app/src/data/lessons/lesson-02.ts) | 哪个数字改变音高，哪个改变时长？ |
| 03 | [样本车去哪儿](app/src/data/lessons/lesson-03.ts) | 正负数和等待时间怎样影响移动？ |
| 04 | [弯道地图的秘密](app/src/data/lessons/lesson-04.ts) | 左右轮怎样配合才能转弯？ |
| 05 | [四次转弯回到起点](app/src/data/lessons/lesson-05.ts) | 怎样用循环走完四条边？ |
| 06 | [机械臂的角度刻度](app/src/data/lessons/lesson-06.ts) | 从哪儿开始量角度？ |
| 07 | [把样本送到实验室](app/src/data/lessons/lesson-07.ts) | 怎样把几个动作写成可复用的函数？ |
| 08 | [骰子决定的机械舞](app/src/data/lessons/lesson-08.ts) | 不同点数怎样选出不同舞步？ |
| 09 | [米吴的 AI 草稿审查](app/src/data/lessons/lesson-09.ts) | 纸上的程序什么时候停？ |
| 10 | [原子小象实验展](app/src/data/lessons/lesson-10.ts) | 怎样让观众看懂并验证你的设计？ |

</details>

## 本地运行

[独立课程工具](AI-COURSE.md)只需 Node.js。想玩米吴的网页实验或给 EV3 编程，可以按需展开下面的步骤。

<details>
<summary><strong>在电脑上打开米吴课程网站</strong></summary>

安装 [Node.js](https://nodejs.org/) 22.12 或更高的 22.x 版本、[pnpm](https://pnpm.io/installation) 10。下载解压后，Windows 双击 `start.bat`，macOS 双击 `start.command` 或运行 `sh start.sh`。也可以用命令行启动。

```sh
git clone https://github.com/shiabo1121/ev3-python-course.git
cd ev3-python-course
pnpm start
```

启动器会按需安装依赖并打开 [课程首页](http://localhost:3000)。点击「开始第 1 课」试课，或在[创作手记](http://localhost:3000/#/making-of)看角色三视图和试听配音。按 `Ctrl+C` 停止。播放已有课程无需账号或 API 密钥。

</details>

<details>
<summary><strong>EV3 开发环境、系统烧录与真机测试</strong></summary>

按[中文安装与烧录教程](docs/EV3-SETUP.md)准备 EV3 MicroPython v2.0 系统卡。**写卡会清空所选磁盘，请成人先备份并核对设备。** 用 USB 连接后，先运行[静音自检](app/public/pilot/ready.py)，看到 `READY` 后再试[程序 A](docs/pilots/lesson-01/signal-a/main.py) 和[程序 B](docs/pilots/lesson-01/signal-b/main.py)。日常换程序无需重烧系统。

网页只演示部分指令，不执行 Python，也不连接 EV3。成人需在真机上核对端口、轮向、音量、机械限位和停止方法。移动实验请在地面围挡内低速、短时试跑。[打印真机准备清单](docs/ev3-setup-checklist.pdf)

</details>

<details>
<summary><strong>开发、测试与贡献</strong></summary>

网站使用 React、TypeScript、Vite 和 Tailwind CSS。构建产物位于 `app/dist/`，请通过 HTTP 提供静态文件。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

在另一个终端从根目录运行检查。最后一条只模拟检查两版程序的调用顺序。

```sh
pnpm check
pnpm --dir app exec playwright install chromium
pnpm test:e2e
python3 docs/pilots/lesson-01/test_signals.py
```

[架构和变更流程](docs/ARCHITECTURE.md) · [音色和配音工具](app/README.md) · [贡献指南](CONTRIBUTING.md) · [持续集成结果](https://github.com/shiabo1121/ev3-python-course/actions/workflows/ci.yml)

</details>

## 使用范围与联系

本项目是家庭教学改编，**仅限非商业用途**。欢迎家庭共学、公益教学和非商业改编。米吴、原子小象等角色的权利归各自权利人所有。分享或改编时请保留[许可](LICENSE)和[权利说明](NOTICE.md)，并确认所用角色、插画和声音的授权范围。

如有侵权，请[通过 GitHub Issues 联系我](https://github.com/shiabo1121/ev3-python-course/issues/new?template=rights.md)，我会删除相关内容。提供课次或文件链接即可，请勿在公开留言中上传私人资料。
