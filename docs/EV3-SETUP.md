# 和米吴做第一次真机实验 · EV3 开发环境与系统烧录

**目标是让 EV3 自己的屏幕显示 `READY`。** 第一次只用主机，不接电机、不发声。等电脑能把程序送到 EV3，再给原子小象发送第 1 课的声光信号。

| 你想做什么 | 从哪里开始 |
| --- | --- |
| 先看漫画、玩网页实验或剪纸卡 | 直接看[课程网站运行方法](../README.md#本地运行)或[亲子试课](pilots/lesson-01/README.md)，可以没有 EV3。 |
| 第一次用 EV3 跑 Python | 从下面的器材清单开始。只做真机实验无需安装 Node.js、pnpm 或在电脑上配置 Python 环境。 |
| 已有能从卡启动的 EV3 MicroPython v2.0 | 保留原卡上的程序，直接看[配置 VS Code](#配置-vs-code)。 |
| 用过一次，今天想换一个程序 | 保持系统卡在主机内，打开 EV3 项目，连接 USB，改好 `main.py` 再按 `F5`。 |

[打印一页 A4 课前清单](ev3-setup-checklist.pdf) · [静音自检程序](../app/public/pilot/ready.py) · [常见问题](#故障排查)

## 两次写入，分清目标

| 什么时候 | 从哪里到哪里 | 会发生什么 |
| --- | --- | --- |
| 初次安装或重做系统卡 | 电脑上的镜像 → 读卡器里的 **microSD 卡** | Etcher 会清空整张卡并写入启动系统。EV3 原厂固件保留在主机里。 |
| 每次改程序 | VS Code 的 EV3 项目 → USB 数据线 → 已从卡启动的 **EV3 主机** | 下载项目并在主机上执行 `main.py`。不需要再烧卡。 |

本课使用 **LEGO MINDSTORMS EV3 + Pybricks EV3 MicroPython v2.0**。请按 EV3 的说明操作，跳过 SPIKE、Robot Inventor 的 Pybricks 3.x 网页刷固件流程。原厂系统可以通过关机取卡恢复。[Pybricks 版本与安装说明](https://pybricks.com/install/mindstorms-ev3/installation/) · [官方切换系统说明](https://pybricks.com/install/mindstorms-ev3/using-the-brick/)

## 准备器材

由家长或老师操作读卡器、选盘和接线。孩子可以负责观察灯色、读屏和记录结果。

- **EV3 主机**，电量充足，放在平稳桌面。关机后先拔掉电机和其他外接设备。
- **4–32 GB 的 microSDHC 卡**，例如 16 GB。Pybricks 推荐 A1 等级。64 GB、128 GB 的 SDXC 卡不在这套安装指南给出的范围内。
- **读卡器**，或电脑自带的兼容卡槽。只有标准尺寸 SD 卡槽时要用合适的转接卡套。
- **能传数据的 Mini-USB 线**，小头接 EV3 的 PC 接口。注意与 Micro-USB 区分。
- **Windows 或 macOS 电脑**，安装时需要网络和安装权限。下载前核对软件对操作系统和芯片的要求。

[LEGO 器材图 1.1](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltb470b9ea6e38f8d4/5f8802fc4376310c19e33714/getting-started-with-micropython-v2_enus.pdf?locale=en-us#page=5) · [Pybricks 硬件清单](https://pybricks.com/ev3-micropython/startinstall.html)

## 烧录 microSD 系统卡

> [!WARNING]
> **烧录会清空所选磁盘上的所有分区和文件。** 先备份照片、文件和旧程序。已有系统卡可以先从 EV3 的设备浏览器[备份项目](https://pybricks.com/ev3-micropython/startrun.html#managing-files-on-the-ev3-brick)。建议先安全弹出其他移动硬盘和 U 盘。只要不能确认目标就是那张卡，就停在选盘界面。

1. **下载镜像。** 打开 [LEGO Education 的 Python for EV3 页面](https://education.lego.com/en-us/product-resources/mindstorms-ev3/teacher-resources/python-for-ev3/)，找到带有 **micro SD card image** 的下载项。也可[从 LEGO 直接下载 v2.0.0 镜像 ZIP，约 360 MiB](https://assets.education.lego.com/v3/assets/blt293eea581807678a/blt9df409c9a182ab9c/5f88191a6ffd1b42dc42b8af/ev3micropythonv200sdcardimage.zip?locale=en-us)。文件名为 `ev3micropythonv200sdcardimage.zip`。同页另有 PDF 和两段入门视频，网页项目的源码 ZIP 不能用来烧卡。
2. **安装 [balenaEtcher](https://etcher.io/)。** 把卡插进电脑的读卡器。直接用 ZIP 即可，无需提前格式化。若浏览器自动解压，选择文件夹里的 `ev3-micropython-v2.0.0-sd-card-image.img`。
3. **选择镜像**（Select Image / Flash from file）。选择上一步的 ZIP 或 IMG。把压缩包作为普通文件拖进存储卡无法制作启动卡。
4. **选择目标**（Select Drive / Select target）。核对设备名称、类型和容量，只勾选那一张 microSD 卡。例如准备了 16 GB 卡，却只看到 512 GB 硬盘，请取消并检查读卡器。若两张卡容量一样，先退出选盘，安全弹出不用的那张，再重新核对。
5. **点击 Flash!** 按提示授予写盘权限，等待写入和校验成功。期间保持电脑供电，不拔卡。如电脑提示格式化或初始化新分区，取消提示。等 Etcher 完成后安全弹出，取下 microSD 卡。

**完成标志**　Etcher 显示写入成功。只看到一个盘符或复制进度完成，不能据此判断 EV3 能否启动。

[LEGO 写卡图 1.3](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltb470b9ea6e38f8d4/5f8802fc4376310c19e33714/getting-started-with-micropython-v2_enus.pdf?locale=en-us#page=7) · [Pybricks 写卡步骤](https://pybricks.com/install/mindstorms-ev3/installation/) · [Etcher 常见问题](https://etcher.io/)

## 从卡启动 EV3

1. 确认 EV3 已关机，屏幕与状态灯都熄灭。按[LEGO 插卡图 1.4](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltb470b9ea6e38f8d4/5f8802fc4376310c19e33714/getting-started-with-micropython-v2_enus.pdf?locale=en-us#page=8)的方向把小卡插入 EV3 的卡槽。遇到阻力先核对方向。
2. 按深灰色中心键开机。启动可能需要几分钟。橙灯闪烁、屏幕滚动文字属于启动过程，期间不要拔卡或断电。
3. 等状态灯转绿并看到带有文件浏览器的系统菜单，再开始连接。只亮绿灯但仍是原厂菜单时，先看[故障排查](#故障排查)。

插卡、开关机和离线运行都有[官方图示](https://pybricks.com/install/mindstorms-ev3/using-the-brick/)。

## 配置 VS Code

1. 安装并打开[桌面版 Visual Studio Code](https://code.visualstudio.com/download)。打开左侧「扩展」，搜索 `@id:lego-education.ev3-micropython`，安装 [LEGO Education 的 EV3 MicroPython 扩展](https://marketplace.visualstudio.com/items?itemName=lego-education.ev3-micropython)。按提示重新加载窗口。
2. 打开侧栏 **EV3 MicroPython**，选择 **Create a new project**，输入 `ev3-ready`，在电脑上选择存放项目的位置。用「文件 → 打开文件夹」可以重新打开这个项目。确认窗口中有生成的 `main.py`，保留扩展生成的运行配置。
3. 将 Mini-USB 数据线接到已启动的 EV3 与电脑。打开 VS Code 的「资源管理器」，展开 **EV3DEV DEVICE BROWSER**，点击搜索设备的按钮，选择通过 USB 出现的 EV3。示例名称是 `ev3dev`，教室里有多台主机时先确认选中的是自己的设备。
4. 看到浏览器中已连接的设备和文件列表后，再发送程序。界面名称会随版本和语言略有变化，依次对照下方官方截图。

| 安装扩展 | 新建项目 | 查找 USB 设备 | 运行与停止 |
| --- | --- | --- | --- |
| [图 1.2](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltb470b9ea6e38f8d4/5f8802fc4376310c19e33714/getting-started-with-micropython-v2_enus.pdf?locale=en-us#page=6) | [图 2.2](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltb470b9ea6e38f8d4/5f8802fc4376310c19e33714/getting-started-with-micropython-v2_enus.pdf?locale=en-us#page=11) | [图 2.5](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltb470b9ea6e38f8d4/5f8802fc4376310c19e33714/getting-started-with-micropython-v2_enus.pdf?locale=en-us#page=13) | [图 2.6](https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltb470b9ea6e38f8d4/5f8802fc4376310c19e33714/getting-started-with-micropython-v2_enus.pdf?locale=en-us#page=14) |

**只打开这个小项目。** 扩展会把项目目录中的内容发送给 EV3。请把项目放在单独的文件夹里，避免误传整个课程仓库、视频、私人文件或 `.env`。[Pybricks 项目结构和运行流程](https://pybricks.com/install/mindstorms-ev3/running-programs/)

## 第一次运行

把下面的代码完整复制到 `ev3-ready` 项目的 `main.py`，替换模板内容，保留第一行并保存。也可以打开[同一份 ready.py](../app/public/pilot/ready.py)复制。网页提供下载，不能检测主机或将程序写入 EV3。

```python
#!/usr/bin/env pybricks-micropython
from pybricks.hubs import EV3Brick
from pybricks.tools import wait

ev3 = EV3Brick()
ev3.screen.clear()
ev3.screen.print("READY")
wait(5000)
```

1. 在 VS Code 里按 **F5**，或点击「运行和调试」里的绿色启动箭头。确认运行的是 EV3 项目的下载与运行配置。如果出现选择本机 Python 解释器的提示，先取消，检查是否打开了扩展创建的项目文件夹。
2. 看 **EV3 自己的屏幕**。预期显示 `READY` 约 5 秒，随后程序结束。这里的 `5000` 是毫秒。想确认下载的是刚改的程序，可以把文本换为 `MIWU`，保存并再次按 F5。
3. 再试跑一次，显示文字时按 EV3 的**返回键**提前结束，也可点 VS Code 工具栏的停止按钮。成人确认会停止程序后再进入实验。

[EV3Brick 屏幕 API](https://docs.pybricks.com/en/v2.0/hubs.html) · [wait 计时 API](https://docs.pybricks.com/en/v2.0/tools.html) · [下载、停止与备份](https://pybricks.com/ev3-micropython/startrun.html)

## 给米吴发送第一条信号

保持电机断开。按相同步骤新建两个项目，把对应代码分别复制进各自的 `main.py`。从网站下载的文件名是 `signal-a.py` 和 `signal-b.py`，不要只把它们放在原模板旁边。

| 项目 | 代码 | 成人课前预期观察 |
| --- | --- | --- |
| `secret-signal-a` | [A 版](pilots/lesson-01/signal-a/main.py) | 先亮绿灯，再嘀一声，最后显示 OK。 |
| `secret-signal-b` | [B 版](pilots/lesson-01/signal-b/main.py) | 先嘀一声，再亮绿灯，最后显示 OK。 |

由成人先试音量，确认两版的 `OK` 都停留约 2.5 秒。孩子先猜顺序，再运行，最后请他们解释看到了什么。可以从这里打开[第 1 课教案](pilots/lesson-01/README.md)和 [A4 任务卡](pilots/lesson-01/task-card.pdf)。

这次测试只涉及主机。后续使用电机前，应由成人另外检查端口、机械限位和停止方式，架空车轮低速确认方向，再转到有围挡的地面。

## 离线运行和恢复原厂系统

- **脱离电脑再演示**　先结束运行，确认传输已完成。保留系统卡，从 EV3 屏幕的 File Browser 进入已下载的项目，选中 `main.py`，按中心键运行。
- **正常关机**　先停止程序。回到主菜单，按返回键打开关机菜单，选择 **Power Off** 并按中心键确认。等待屏幕和状态灯都熄灭。
- **回到 LEGO 原厂系统**　完全关机后取出 microSD 卡，再开机。下次学 Python 时，同样先关机，再插回原来的卡。无须重写固件。
- **更换或更新系统卡**　先将项目备份到电脑，核对备份能打开，再按写卡步骤操作。重写同一张卡会清空已有项目。

[主机按钮、离线运行与恢复原厂系统](https://pybricks.com/ev3-micropython/startbrick.html) · [系统卡更新说明](https://pybricks.com/ev3-micropython/startinstall.html#updating-the-microsd-card)

## 故障排查

| 卡在哪里 | 先检查什么 |
| --- | --- |
| Etcher 找不到卡、目标容量不对 | 取消选盘。检查卡套、读卡器与接口，重新确认卡的标称容量。不要猜盘符。 |
| 写入或校验失败 | 先确认下载完整，再按 [Etcher 官方建议](https://etcher.io/)换读卡器、USB 口或卡。每次重试前重新核对目标。 |
| 提示格式化、抹掉或初始化磁盘 | 取消。先看 Etcher 状态。完成后安全弹出，交给 EV3 启动。 |
| 仍进原厂菜单，或停留在启动阶段 | 先留足启动时间，检查电量。能正常关机后再检查插卡方向、容量、镜像版本和校验结果。不要带电拔卡。 |
| VS Code 找不到设备浏览器 | 先确认已启用 LEGO 扩展，打开资源管理器，查看 [ev3dev-browser 扩展](https://marketplace.visualstudio.com/items?itemName=ev3dev.ev3dev-browser)是否已安装并启用。 |
| 有设备浏览器却搜不到主机 | 等到 EV3 菜单出现，换已知能传数据的 Mini-USB 线，直接接电脑 USB 口，再搜索。先排查连接，无需立刻重烧。 |
| 提示找不到 `pybricks`，或 F5 只启动电脑上的 Python | 检查实际运行位置、第一行和扩展创建的项目配置。确认 EV3 从 v2.0 系统卡启动，使用项目的下载与运行功能。 |
| 仍运行旧程序，或屏幕一闪就没了 | 确认替换的是当前项目的 `main.py`，保存后重新按 F5。核对末行 `wait(5000)`，观察 EV3 屏幕。 |

**给老师的验收记录**　记下电脑系统、VS Code 与扩展版本、卡容量、哪一步成功、报错原文。网页模拟和自动化测试只能帮助核对程序，实际的写卡、启动、USB 传输、灯光、音量、屏幕及停止键都需要现场确认。

[返回课程首页](../README.md) · [LEGO 官方下载与两段演示视频](https://education.lego.com/en-us/product-resources/mindstorms-ev3/teacher-resources/python-for-ev3/) · [Pybricks v2.0 完整 API](https://docs.pybricks.com/en/v2.0/)
