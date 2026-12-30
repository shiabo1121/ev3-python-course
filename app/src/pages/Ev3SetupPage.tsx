import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Download, Printer } from "lucide-react";
import readyProgram from "../../../docs/pilots/lesson-01/ready/main.py?raw";
import "./ev3-setup.css";

const manual = "https://assets.education.lego.com/v3/assets/blt293eea581807678a/bltb470b9ea6e38f8d4/5f8802fc4376310c19e33714/getting-started-with-micropython-v2_enus.pdf?locale=en-us";
const guide = "https://github.com/shiabo1121/ev3-python-course/blob/main/docs/EV3-SETUP.md";

const steps = [
  {
    title: "备齐器材，先备份",
    text: "准备电量充足的 EV3、4–32 GB microSDHC 卡、读卡器、Mini-USB 数据线和 Windows 或 Mac 电脑。关机后拔掉电机，先备份卡里的文件。",
    resources: [["硬件清单", "https://pybricks.com/install/mindstorms-ev3/installation/"], ["器材图", manual + "#page=5"]],
    check: "备份已确认，卡和线都准备好了",
  },
  {
    title: "把系统写入 microSD 卡",
    text: "在 LEGO 页面找 micro SD card image。用 Etcher 选下载的 ZIP 或解压后的 IMG，核对目标卡，点 Flash! 等写入和校验成功后安全弹出。若电脑要求格式化，请取消。",
    resources: [["LEGO 镜像和视频", "https://education.lego.com/en-us/product-resources/mindstorms-ev3/teacher-resources/python-for-ev3/"], ["下载 Etcher", "https://etcher.io/"], ["写卡图", manual + "#page=7"]],
    check: "系统卡已就绪",
  },
  {
    title: "从系统卡启动 EV3",
    text: "关机并等屏幕和灯都熄灭，按图插卡，按中心键开机。橙灯闪烁、滚动文字可能持续几分钟。等绿灯和文件浏览器菜单出现，期间不要断电或拔卡。",
    resources: [["插卡和关机图", manual + "#page=8"], ["主机操作", "https://pybricks.com/install/mindstorms-ev3/using-the-brick/"]],
    check: "看到了系统菜单和绿灯",
  },
  {
    title: "在 VS Code 中连接主机",
    text: "安装桌面版 VS Code 和 LEGO 的 EV3 MicroPython 扩展。用扩展新建独立项目 ev3-ready。插上 Mini-USB 数据线，在资源管理器的 EV3DEV DEVICE BROWSER 中搜索并连接自己的 EV3。",
    resources: [["VS Code", "https://code.visualstudio.com/download"], ["LEGO 扩展", "https://marketplace.visualstudio.com/items?itemName=lego-education.ev3-micropython"], ["建项目", manual + "#page=11"], ["USB 连接图", manual + "#page=13"]],
    check: "设备浏览器里能看到主机文件",
  },
  {
    title: "让主机显示 READY",
    text: "把 ready.py 的全部内容替换到新项目的 main.py 中，保留第一行，保存后按 F5 下载并运行。只发送这个小项目。EV3 屏幕应显示 READY 约 5 秒。再跑一次，按主机返回键试试提前停止。",
    resources: [["运行图", manual + "#page=14"], ["下载与停止", "https://pybricks.com/install/mindstorms-ev3/running-programs/"]],
    check: "主机显示 READY，也能提前停止",
  },
];

export default function Ev3SetupPage() {
  const [checked, setChecked] = useState(() => steps.map(() => false));
  const count = checked.filter(Boolean).length;

  return (
    <div className="ev3-setup">
      <header className="bg-[#172444] text-white print:bg-white print:text-black">
        <div className="mx-auto grid max-w-5xl items-center gap-6 px-5 py-8 sm:grid-cols-[1.6fr_1fr] sm:py-10 print:block print:p-0">
          <div>
            <p className="mb-3 text-sm font-bold text-amber-300 print:text-black">米吴科学冒险 / 家长和老师的课前清单</p>
            <h1 className="text-3xl font-black sm:text-4xl print:text-xl">EV3 真机准备</h1>
            <p className="mt-3 max-w-md leading-7 print:max-w-none print:leading-normal">第一次用 EV3 MicroPython v2.0？先用一个安静的小程序，在主机上显示 READY，再和米吴发信号。</p>
            <div className="print-hide mt-5 flex flex-wrap items-center gap-4">
              <a href={guide} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-[#ffcb57] px-4 py-3 font-bold text-[#172444] hover:bg-amber-200">完整烧录与开发教程</a>
              <button className="inline-flex min-h-11 items-center gap-2 font-semibold" onClick={() => window.print()} type="button"><Printer size={17} /> 打印清单</button>
            </div>
          </div>
          <img src="images/miwu/lesson-01.webp" alt="米吴和原子小象观察 EV3 的绿灯" className="print-hide aspect-[3/2] w-full rounded-2xl object-cover" />
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-7 print:p-0">
        <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 leading-7 text-amber-950 print:p-2">
          <strong>请成人操作。烧录会清空所选磁盘。</strong> 先备份，按设备名和容量确认只选中目标卡，无法确定就取消。已有可启动的 v2.0 卡可从第 3 步开始，换程序不用重烧。
        </p>
        <div className="print-hide mt-6 flex flex-wrap items-center justify-between gap-2">
          <p className="font-bold" role="status">已勾选 {count} / {steps.length} 项</p>
          <span className="text-sm text-slate-600">由你手动核对，离开本页会清空。网页不会连接 EV3。</span>
        </div>
        <ol className="mt-4 space-y-4 print:space-y-3">
          {steps.map(({ title, text, resources, check }, index) => (
            <li key={title} className="setup-step">
              <h2 className="text-xl font-bold print:text-base"><span className="mr-3 text-amber-800">0{index + 1}</span>{title}</h2>
              <p className="my-2 leading-7 text-slate-700 print:my-0 print:leading-normal">{text}</p>
              <div className="setup-resources print-hide">
                {index === steps.length - 1 && (
                  <a href="pilot/ready.py" download><Download size={16} /> 下载 ready.py</a>
                )}
                {resources.map(([label, url]) => (
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer">{label}</a>
                ))}
              </div>
              <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-3 text-sm font-bold print:mt-0 print:min-h-0">
                <input type="checkbox" className="h-5 w-5 accent-teal-700 print:h-4 print:w-4" checked={checked[index]}
                  onChange={() => setChecked((old) => old.map((value, i) => i === index ? !value : value))} />
                {check}
              </label>
            </li>
          ))}
        </ol>
        <div className="hidden break-inside-avoid print:mt-4 print:flex print:items-center print:justify-between print:rounded-lg print:border print:border-slate-300 print:p-3">
          <div>
            <p className="mb-1 font-bold">静音自检 · main.py</p>
            <pre className="text-xs leading-4">{readyProgram.trimEnd()}</pre>
          </div>
          <a className="text-center text-xs" href={guide}>
            <img className="mx-auto h-[140px] w-[140px]" src="pilot/ev3-setup-qr.png" alt="完整烧录教程二维码" />
            扫码看图解和下载地址
          </a>
        </div>
        <a href={guide} className="mt-2 hidden text-xs text-blue-900 underline print:block">{guide}</a>
        <div className="mt-6 space-y-3 leading-7 print:mt-2 print:leading-normal">
          <p><strong>想回到原厂系统？</strong> 停止程序，从主菜单按返回键，选 Power Off 并确认。屏幕和灯全灭后取出卡，再开机。</p>
          <details className="print-hide rounded-xl border border-slate-200 bg-white p-4">
            <summary className="cursor-pointer font-bold">找不到设备，或 F5 启动了电脑上的 Python？</summary>
            <p className="my-2">先等系统菜单出现，换一根能传数据的 Mini-USB 线直连电脑。检查扩展已启用，打开扩展创建的项目文件夹，使用 EV3 的下载与运行配置。</p>
            <a href={guide + "#故障排查"} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-800 underline">查看全部排查步骤</a>
          </details>
          <Link to="/lessons/1" className="print-hide inline-flex items-center gap-2 rounded-xl bg-[#172444] px-5 py-3 font-bold text-white">去第 1 课发信号 <ArrowRight size={18} /></Link>
        </div>
      </div>
    </div>
  );
}
