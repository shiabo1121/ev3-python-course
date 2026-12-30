import type { Lesson } from "../lesson-schema";

export const lesson01SignalDemo = {
  actions: { light: "灯亮", beep: "嘀声响", screen: "显示 OK" },
  sequences: {
    A: ["light", "beep", "screen"],
    B: ["beep", "light", "screen"],
  },
} as const;

export const lesson01ActionCode = {
  light: "ev3.light.on(Color.GREEN)\nwait(1200)\nev3.light.off()\nwait(350)",
  beep: "ev3.speaker.beep(600, 500)\nwait(350)",
  screen: 'ev3.screen.print("OK")',
} as const;

export const lesson01Comic = {
  opening: {
    image: "images/miwu/lesson-01-comic-opening.webp",
    alt: "实验桌上有两张一模一样的 OK 卡。米吴托着下巴，原子小象在旁边等他猜。",
    audio: "audio/lesson1-comic-opening.mp3",
    dialogue: "两条都写着 OK。第一步也一样吗？",
    intro: "小象发来两条秘密信号。帮米吴找找线索。",
  },
  ending: {
    image: "images/miwu/lesson-01-comic-ending.webp",
    alt: "米吴伸手邀请你给信号定个意思，原子小象在 EV3 旁等你发信号。",
    audio: "audio/lesson1-comic-ending.mp3",
    dialogue: "你来定暗号，我来猜！",
    task: "给「灯先亮」和「嘀声先响」各定一个意思。选一条发给搭档，让搭档说出是怎么猜到的。",
    next: "下一站是回声站。那里看不见灯，只靠嘀声还能传消息吗？",
  },
} as const;

export const lesson01Narration = {
  video: "video/lesson1-narration.mp4",
  captions: "video/lesson1-narration.zh.vtt",
  poster: "images/miwu/lesson-01-narration.webp",
  chapters: [
    { stage: "导入", title: "收到两条消息", start: 0 },
    { stage: "演示", title: "排好动作卡", start: 18.32 },
    { stage: "练习", title: "给信号定暗号", start: 32.04 },
    { stage: "总结", title: "前往回声站", start: 46.96 },
  ],
} as const;

export const lesson01 = {
    id: 1,
    title: "原子小象的秘密信号",
    subtitle: "顺序执行 · 只换顺序，消息就变了",
    duration: "15分钟",
    image: "images/miwu/lesson-01.webp",
    images: ["images/miwu/lesson-01.webp"],
    audio: "audio/lesson1-intro.mp3",
    objectives: {
      syntax: "找到调用灯光、蜂鸣和屏幕的三个动作块",
      thinking: "比较两个程序的动作顺序，用看见或听见的线索解释结果",
      engineering: "一次只改顺序，保留已经能运行的版本",
      hardware: "用 EV3 主机发出灯光、蜂鸣和屏幕信号",
    },
    hardwareList: ["已配置 EV3 MicroPython v2.0 的 EV3 主机", "mini-USB 线", "已装 VS Code 和 EV3 MicroPython 扩展的电脑", "动作卡"],
    prerequisites: "成人提前下载并试跑 A、B 两版。孩子可以用卡片或口述完成。",
    timeline: [
      { stage: "收到两条消息", minutes: 2, focus: "读漫画，猜两条消息可以从哪里分辨" },
      { stage: "先猜，再看 A", minutes: 2, focus: "预测第一步，逐步观察 A 版的动作" },
      { stage: "换两张卡，试出 B", minutes: 3, focus: "只交换前两张卡，再预测、运行并对照 A、B" },
      { stage: "给小象发暗号", minutes: 5, focus: "约定两种读法，发给搭档，用第一步解释回应" },
      { stage: "动作卡里的 Python", minutes: 2, focus: "指出卡片对应的指令，认出要一起移动的动作块" },
      { stage: "去回声站前试一题", minutes: 1, focus: "用短嘀、长嘀两张新卡独立预测并说明理由" },
    ],
    commonMisconceptions: [
      { issue: "两次最后都显示 OK，所以消息一样", guidance: "比较灯和蜂鸣谁先出现，并让接收员根据两种顺序分别回应。" },
      { issue: "同时换灯色、声音和顺序，然后猜是哪一处起作用", guidance: "比较时保留相同的灯色、蜂鸣和屏幕文字，只交换两个完整动作块。" },
    ],
    successCriteria: ["能在运行前预测第一步", "能从 A、B 两次观察中指出哪两张卡交换了位置", "能用第一步和约定解释接收员的回应", "能用新动作卡排出指定的第一步并说明理由"],
    differentiation: {
      foundation: "孩子排动作卡、猜结果和按运行键，成人切换文件或代打。",
      standard: "为两种顺序定含义，亲手运行并比较 A 和 B。",
      challenge: "在副本里交换两个完整动作块，再请接收员猜消息。",
    },
    safetyChecklist: ["EV3 主机平放在桌面中央，拔掉电机。", "成人先确认两版蜂鸣音量舒适，并试一次按返回键停止。"],
    realDeviceVerification: { status: "required", note: "网页只展示动作顺序。课前用真实 EV3 试跑 A、B，确认 USB 连接、声光先后、音量、屏幕 OK 的可读性以及停止操作。" },
    introScript: `嗨，我是米吴！原子小象请我把一块轻泡沫样本送到实验展。出发前，它发来两条消息，最后都写着 OK。奇怪，这是同一条消息吗？你愿意当我的实验搭档，帮我找找线索吗？`,
    demoScript: `来，跟我把亮灯、发声、显示 OK 三张卡排好。A 版先亮灯，B 版先发声。灯的颜色、嘀声和屏幕上的字都一样。先猜猜，你能靠哪一步分清它们？`,
    practiceScript: `我想请你给两条信号各定一个意思。请大人先试好音量，再让 A 版和 B 版各跑一次。让搭档当接收员，看看他能不能按你的规则回应。想改顺序，就请大人帮你移动一整组动作代码。`,
    summaryScript: `快告诉我，你是看见灯亮，还是听见嘀声，才知道是哪条消息？我把你的线索记下来。下一站是回声站，那里看不见灯。只剩嘀声，你还能让我听懂吗？`,
    studentHandout: {
      taskGoal: "实验搭档，帮我给两条秘密信号定个意思。先猜，再试跑 A 版和 B 版，用第一个动作解释接收员该怎样回应。",
      syntaxPoints: [
        {
          title: "把动作当成一张卡",
          description: "亮灯、等一等、关灯是一个完整的亮灯动作块。交换顺序时一起移动。",
          example: lesson01ActionCode.light,
        },
        {
          title: "看谁排在前面",
          description: "同一个动作块放在前面，会更早发生。两种信号都以 OK 结束。",
          example: `${lesson01ActionCode.beep}\n${lesson01ActionCode.screen}`,
        },
      ],
      activityTitle: "米吴的信号实验记录",
      activityFormat: "worksheet",
      fillInBlanks: `灯先亮，我想表示：____________
声音先响，我想表示：____________

A 版我猜先____________，我观察到____________。
B 版我猜先____________，我观察到____________。

我发了信号____________，对方的回应是____________。`,
      thinkingQuestions: [
        "两次都显示 OK，你用哪条线索读懂了消息？",
        "如果想知道换顺序有没有影响，哪些地方要保持一样？",
      ],
    },
    fullCode: `#!/usr/bin/env pybricks-micropython
from pybricks.hubs import EV3Brick
from pybricks.parameters import Color
from pybricks.tools import wait

ev3 = EV3Brick()
ev3.light.off()
ev3.screen.clear()
ev3.speaker.set_volume(30)
wait(700)

# 亮灯
${lesson01ActionCode.light}

# 发声
${lesson01ActionCode.beep}

# 显示 OK
${lesson01ActionCode.screen}
wait(2500)`,
    diagramDescriptions: ["米吴和原子小象用一台 EV3 主机比较灯光和蜂鸣的先后。找出需要观察的三种效果。"],
    tags: ["顺序执行", "声音", "灯光"],
    hasAI: false,
  } satisfies Lesson;
