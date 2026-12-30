# 机器人实验室 · EV3 Python 亲子实验课

[![CI](https://github.com/shiabo1121/ev3-python-course/actions/workflows/ci.yml/badge.svg)](https://github.com/shiabo1121/ev3-python-course/actions/workflows/ci.yml)

两条消息最后都显示 `OK`，怎么知道哪一条是「收到了」？孩子先猜亮灯和发声的顺序，再换两张动作卡，和搭档设计自己的暗号。

这套中文课程面向小学低年级学生、家长和老师。10 节实验使用 LEGO MINDSTORMS EV3 和 Pybricks MicroPython，从第一条声光消息开始，逐步学会让小车转弯、控制机械臂，最后办一场机器人实验展。

![首页和前三课的实验图解](docs/preview.png)

## 先试 15 分钟

打开[第一课教案](docs/pilots/lesson-01/README.md)，打印 [A4 任务卡](docs/pilots/lesson-01/task-card.pdf)。没有 EV3 也可以剪下动作卡，一个人发信号，另一个人猜。准备好主机后，再由成人试跑[程序 A](docs/pilots/lesson-01/signal-a/main.py) 和[程序 B](docs/pilots/lesson-01/signal-b/main.py)。

网页提供实验图解、互动预测、代码卡、四段讲解、可打印讲义和 Python 示例下载。支持全屏、键盘左右键和触屏。设备提供本地简体中文语音时可以点按朗读。完成进度保存在当前浏览器，清除站点数据会清除进度。

> 网页里的动作和声音是教学示意。网页只解析部分指令，不执行 Python，也不连接 EV3。使用真机前，请成人核对接线、端口、轮向、音量、机械限位和停止方式。移动实验要在地面围挡内低速、短时试跑。

## 本地运行

安装 [Node.js](https://nodejs.org/) 22.12 或更高版本的 22.x 和 [pnpm](https://pnpm.io/installation) 10。然后克隆仓库并启动开发服务器。

```sh
git clone https://github.com/shiabo1121/ev3-python-course.git
cd ev3-python-course
pnpm install --frozen-lockfile
pnpm dev
```

打开 [http://localhost:3000](http://localhost:3000)，选择「开始第 1 课」。用 `Ctrl+C` 停止服务。运行课程无需账号、API 密钥或额外媒体包。

首次安装好 Node.js 和 pnpm 后，也可以直接运行 `pnpm start`。Windows 可双击 `start.bat`，macOS 可运行 `sh start.sh` 或双击 `start.command`。启动器会在依赖缺失或平台不匹配时按锁文件安装依赖并打开浏览器。

## 课程路线

| 课次 | 实验 | 孩子要解决的问题 |
| --- | --- | --- |
| 01 | [机器人的秘密信号](app/src/data/lessons/lesson-01.ts) | 交换两个动作，消息怎么变了？ |
| 02 | [回声站的声音密码](app/src/data/lessons/lesson-02.ts) | 哪个数字改变音高，哪个改变时长？ |
| 03 | [样本车去哪儿](app/src/data/lessons/lesson-03.ts) | 正负数和等待时间怎样影响移动？ |
| 04 | [弯道地图的秘密](app/src/data/lessons/lesson-04.ts) | 左右轮怎样配合才能转弯？ |
| 05 | [四次转弯回到起点](app/src/data/lessons/lesson-05.ts) | 怎样用循环走完四条边？ |
| 06 | [机械臂的角度刻度](app/src/data/lessons/lesson-06.ts) | 从哪儿开始量角度？ |
| 07 | [把样本送到实验室](app/src/data/lessons/lesson-07.ts) | 怎样把几个动作写成可复用的函数？ |
| 08 | [骰子决定的机械舞](app/src/data/lessons/lesson-08.ts) | 不同点数怎样选出不同舞步？ |
| 09 | [给 AI 草稿做检查](app/src/data/lessons/lesson-09.ts) | 纸上的程序什么时候停？ |
| 10 | [机器人实验展](app/src/data/lessons/lesson-10.ts) | 怎样让观众看懂并验证你的设计？ |

## 开发和验证

项目采用 React 19、TypeScript、Vite 7 和 Tailwind CSS 3。构建产物在 `app/dist/`，请通过 HTTP 提供静态文件。页面采用 Hash 路由，支持部署到子目录。

```sh
pnpm check                                  # 课程资源、代码规范、单元测试、构建、体积和渲染
pnpm --dir app exec playwright install chromium
pnpm test:e2e                               # 浏览器学习流程
python3 docs/pilots/lesson-01/test_signals.py  # 模拟检查两版程序的调用顺序
```

[课程设计](report.md) · [架构和变更流程](docs/ARCHITECTURE.md) · [音视频配置](app/README.md) · [贡献指南](CONTRIBUTING.md)

## 许可

项目代码和 Python 示例采用 [MIT 许可证](LICENSE)。教案、讲义、任务卡、插图和其他非代码内容保留权利，具体范围见[使用说明](NOTICE.md)。
