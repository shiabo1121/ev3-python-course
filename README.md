# 米吴科学冒险 · EV3 Python 亲子实验课

[![CI](https://github.com/shiabo1121/ev3-python-course/actions/workflows/ci.yml/badge.svg)](https://github.com/shiabo1121/ev3-python-course/actions/workflows/ci.yml)

## 为什么请米吴来教编程？

我女儿特别喜欢米吴的科学漫画，每出一本，她都要买。

我一直想教她学编程。之前也给她做过一套课，可她不太喜欢。后来我想，既然她这么喜欢看米吴做实验，**要是有一天，米吴遇到一个难题，想请她帮忙呢？**

于是，第一节课就从原子小象发来的两条秘密信号开始。米吴问她「两条都写着 OK。第一步也一样吗？」她可以把亮灯和发声两张卡换个位置，再让 EV3 把暗号发给我。先亮灯还是先发声，传达的意思由我们俩约定。就这样，第一节编程课讲起了指令的执行顺序。

写下这段话时，我和女儿已经一起上了两节课。**两节课她都很感兴趣。**

![米吴和原子小象在实验台前观察 EV3，下方是给家长的话和实验任务](docs/preview.png)

## 为什么把课件和源码分享出来？

米吴是我女儿喜欢的主角。你家孩子想和谁一起做实验？

我把教案、源码、漫画提示词和配音做法都放在这里，希望其他家长也能从孩子的兴趣出发，亲手改出一节孩子想上的编程课。可以先让孩子选个喜欢的角色，或者一起画一个新朋友。哪怕只改第一节课，也可以从你们俩约定的一条暗号开始。

[试着给孩子换个主角](docs/design/MAKING-OF.md#给孩子换个主角) · [从第一个亲子实验开始](docs/pilots/lesson-01/README.md)

> **仅限非商业用途。** 本项目是我为女儿制作的家庭学习改编。米吴、原子小象等角色的相关权利归各自权利人所有。如有侵权，请[通过 GitHub Issues 联系我](https://github.com/shiabo1121/ev3-python-course/issues/new?template=rights.md)，我会删除相关内容。

跟着米吴从第一条声光信号出发，去回声站、开样本车、控制机械臂，最后邀请搭档参加原子小象实验展。这是面向小学低年级孩子、家长和老师的 10 节中文 LEGO MINDSTORMS EV3 与 Pybricks MicroPython 实验课。仓库随附 **20 格有声漫画、30 段配音、10 部四幕旁白视频和中文字幕**。

[EV3 开发环境与系统烧录](docs/EV3-SETUP.md) · [先听米吴提问](app/public/audio/lesson1-comic-opening.mp3) · [观看第 1 课旁白视频](app/public/video/lesson1-narration.mp4) · [角色、漫画与声音制作教程](docs/design/MAKING-OF.md)

## 米吴是怎样走进漫画的？

| 米吴提出问题 | 把任务交给孩子 |
| --- | --- |
| ![样本车到了终点，样本还在起点](app/public/images/miwu/lesson-07-comic-opening.webp) | ![米吴递上动作卡，原子小象在围挡旁观察](app/public/images/miwu/lesson-07-comic-task.webp) |
| [听「车到了，样本去哪儿了？」](app/public/audio/lesson7-comic-opening.mp3) | [听「搭档漏做了哪一步？」](app/public/audio/lesson7-comic-task.mp3) |

第 7 课的第一幅画里，车已经到达蓝色交付区，黄色样本却留在了起点。孩子先找出这个矛盾，再把「取起、前进、放下」排成动作卡，最后翻到卡片背面看 Python 函数。

想自己制作一课，可以在网站导航打开「创作手记」，也可以从下列材料直接开始。

1. **定角色。** 对照[米吴三视图](app/public/images/miwu/miwu-turnaround.png)和[原子小象三视图](app/public/images/miwu/elephant-turnaround.png)，保持服装、耳饰和小象的外形一致。
2. **画两格。** [制作教程](docs/design/MAKING-OF.md)用回声站示范构图、气泡和局部修图。[逐课分镜](docs/design/PROMPTS.md)列出第 3 至第 10 课的场景和对白。
3. **做配音。** 用文字设计新音色、选择系统音色或接入已获授权的复刻音色。先听两句对白，再合成完整旁白，最后按录音校准四幕字幕。见[音色与配音工具](app/README.md)。

## 想让 AI 帮你做一套自己的课？

从[可直接复制的制课指令](AI-COURSE.md)开始。告诉 AI 孩子喜欢什么、每次能学多久、最后希望孩子独立完成什么。可以改编原来的十节 EV3 课，也可以用独立模板做另一门课。

[《月兔邮局》](authoring/example/course.json)用三节 15 分钟的数学课示范。孩子先接一条邮票带，再试着给重复的图形分组，最后当一回找错的邮递员。在项目根目录执行下面一行，打开 `authoring/example/preview/index.html` 就能做题和打印。家长教案与媒体清单也在同一目录。样课是文字互动版，无需密钥。

```sh
node authoring/course.mjs build authoring/example
```

[填写需求](authoring/BRIEF.md) · [编写逐课教案](authoring/LESSONS.md) · [设计音色与合成配音](authoring/VOICE.md) · [制作漫画、视频和字幕](authoring/MEDIA.md) · [验收与交接](authoring/REVIEW.md)

## 第一次使用 EV3 真机

[跟着中文教程配好开发环境，烧录系统卡，运行第一个程序](docs/EV3-SETUP.md)。只使用网页或纸卡可以直接跳到试课。只给 EV3 编程也无需安装网站依赖。

1. **准备系统卡。** 成人先备份 4–32 GB microSDHC 卡。从 [LEGO Education](https://education.lego.com/en-us/product-resources/mindstorms-ev3/teacher-resources/python-for-ev3/) 下载 EV3 MicroPython v2.0 镜像，用 [Etcher](https://etcher.io/) 核对设备名和容量后写入。**所选磁盘会被清空。**
2. **启动和连接。** 在 EV3 关机时插卡，开机等绿灯和系统菜单。用 [VS Code](https://code.visualstudio.com/download) 的 [LEGO 扩展](https://marketplace.visualstudio.com/items?itemName=lego-education.ev3-micropython) 新建独立项目，通过 Mini-USB 连接主机。
3. **先做静音测试。** 将 [ready.py](app/public/pilot/ready.py) 的内容替换到新项目的 `main.py`，按 F5。看到 EV3 屏幕显示 `READY` 约 5 秒，再试第 1 课。日常换程序无需重烧，完全关机后取卡再开机就能回到原厂系统。[Pybricks 官方操作图解](https://pybricks.com/install/mindstorms-ev3/using-the-brick/)

[打印一页 A4 真机准备清单](docs/ev3-setup-checklist.pdf)，附静音自检代码和教程二维码。

## 先试 15 分钟

打开[第一课教案](docs/pilots/lesson-01/README.md)，打印 [A4 任务卡](docs/pilots/lesson-01/task-card.pdf)。没有 EV3 也可以剪下动作卡，一个人发信号，另一个人猜。准备好主机后，再由成人试跑[程序 A](docs/pilots/lesson-01/signal-a/main.py) 和[程序 B](docs/pilots/lesson-01/signal-b/main.py)。

课堂上可以全屏演示，用键盘或触屏翻页。先播放漫画短句，等孩子自己猜过、换过卡，再点开分段视频。学生讲义可以打印，Python 示例可以下载。完成进度保存在当前浏览器，清除站点数据会清除进度。

> 网页里的动作和声音是教学示意。网页只解析部分指令，不执行 Python，也不连接 EV3。使用真机前，请成人核对接线、端口、轮向、音量、机械限位和停止方式。移动实验要在地面围挡内低速、短时试跑。

## 本地运行

安装 [Node.js](https://nodejs.org/) 22.12 或更高版本的 22.x 和 [pnpm](https://pnpm.io/installation) 10。然后克隆仓库并启动开发服务器。

```sh
git clone https://github.com/shiabo1121/ev3-python-course.git
cd ev3-python-course
pnpm install --frozen-lockfile
pnpm dev
```

打开 [http://localhost:3000](http://localhost:3000)，选择「开始第 1 课」。准备使用 EV3 时，打开[真机准备](http://localhost:3000/#/ev3-setup)逐项核对或打印清单。用 `Ctrl+C` 停止服务。运行课程无需账号、API 密钥或额外媒体包。

首次安装好 Node.js 和 pnpm 后，也可以直接运行 `pnpm start`。Windows 可双击 `start.bat`，macOS 可运行 `sh start.sh` 或双击 `start.command`。启动器会在依赖缺失或平台不匹配时按锁文件安装依赖并打开浏览器。

打开[创作手记](http://localhost:3000/#/making-of)可查看三视图、复制提示词和对照试听成品。安装依赖后，以下两条命令可以离线查看音色设计稿和第 2 课的全部台词，无需 API 密钥。

```sh
pnpm design:voice --dry-run
pnpm generate:audio --lesson=2 --part=all --dry-run
```

## 课程路线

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

## 开发和验证

项目采用 React 19、TypeScript、Vite 7 和 Tailwind CSS 3。构建产物在 `app/dist/`，请通过 HTTP 提供静态文件。页面采用 Hash 路由，支持部署到子目录。

```sh
pnpm check                                  # 课程资源、代码规范、单元测试、构建、体积和渲染
pnpm --dir app exec playwright install chromium
pnpm test:e2e                               # 浏览器学习流程
python3 docs/pilots/lesson-01/test_signals.py  # 模拟检查两版程序的调用顺序
```

[课程设计](report.md) · [架构和变更流程](docs/ARCHITECTURE.md) · [音视频配置](app/README.md) · [贡献指南](CONTRIBUTING.md)

## 使用范围与联系

本版本的源码、Python 示例及课程内容仅供非商业使用，具体范围见[非商业使用许可](LICENSE)和[使用说明](NOTICE.md)。欢迎家庭共学、公益教学和非商业改编。选用其他角色、插画或声音时，请使用自己创作或已获相应授权的素材。

如果你发现本项目侵犯了你的知识产权，请[联系我删除](https://github.com/shiabo1121/ev3-python-course/issues/new?template=rights.md)。告诉我涉及的课次或文件链接即可。Issue 是公开的，请勿上传身份证件、私人联系方式或未公开的授权文件。
