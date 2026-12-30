import type { Lesson } from "../lesson-schema";

export const lesson10 = {
    id: 10,
    title: "原子小象实验展",
    subtitle: "综合项目 · 选一件想展示的事，做给大家看",
    duration: "40分钟",
    image: "images/miwu/lesson-10.webp",
    images: ["images/miwu/lesson-10.webp"],
    audio: "audio/lesson10-intro.mp3",
    experience: {
      opening: {
        title: "给观众留一道谜题",
        speech: "观众能找到哪条线索？",
        intro: "实验展要开门了。米吴请你给观众留一道能找到证据的小谜题。",
        imageAlt: "原子小象悬在实验展台旁，米吴请观众找线索。",
        image: "images/miwu/lesson-10-comic-opening.webp",
        audio: "audio/lesson10-comic-opening.mp3",
      },
      stages: [
        {
          kind: "activity",
          title: "先替观众猜一次",
          task: "用第 1 课的灯、嘀、OK 做一次纸卡彩排。排法 A 是「灯 → 嘀 → OK」。",
          fixed: "请搭档做观众，先猜。最后一张都是 OK。",
          prediction: "观众最先看见或听见什么？",
          guesses: ["看见灯", "听见嘀", "看见 OK"],
          trials: [
            {
              label: "A · 灯先亮",
              evidence: [
                { label: "灯亮一下", detail: "绿灯亮、等一小段、关灯。", icon: "light" },
                { label: "短嘀一声", detail: "只发一声短音。", icon: "sound" },
                { label: "亮出 OK", detail: "展牌动画到这里结束。", icon: "check" },
              ],
              explanation: "观众可用开头的灯光认出这个邀请，末尾也显示 OK。",
            },
          ],
          discuss: "请观众只说第一条证据，再记下猜测有没有被证实。",
        },
        {
          kind: "activity",
          title: "选一个展台的验收证据",
          task: "小组先只做一件可以演示的事。先想观众看见什么才算完成，再选一个展台。",
          fixed: "每个展台先单测一个动作。真实机器人由成人验收后才能演示。",
          prediction: "这次你准备让观众核对什么？",
          guesses: ["开头是灯还是嘀", "有没有回到起点附近", "有没有回到基准位"],
          controls: "选展台",
          trials: [
            {
              label: "声光故事",
              evidence: [
                { label: "灯亮一下", detail: "绿灯亮、等一小段、关灯。", icon: "light" },
                { label: "短嘀一声", detail: "只发一声短音。", icon: "sound" },
                { label: "亮出 OK", detail: "展牌动画到这里结束。", icon: "check" },
              ],
              explanation: "记录开头的声或光，并问观众是否能复述。",
            },
            {
              label: "地面巡逻",
              evidence: [
                { label: "标出起点", detail: "从胶带标记出发。", icon: "forward" },
                { label: "只巡逻一圈", detail: "每条边停稳，核对结束位置。", icon: "stop" },
              ],
              explanation: "在纸图上标出起点和终点。真车距离、转角与停止须在围挡内实测。",
            },
            {
              label: "机械臂展示",
              evidence: [
                { label: "标记基准位", detail: "记录原姿势。", icon: "arm", angle: 0 },
                { label: "回到基准位", detail: "到批准的目标刻度后，再返回。", icon: "arm", angle: 0 },
              ],
              explanation: "给臂的位置画一条基准线，比较演示前后的位置。",
            },
          ],
          reference: {
            label: "A · 声光彩排",
            evidence: [{ label: "第一步亮灯", detail: "观众核对开头的灯光。", icon: "light" }],
            explanation: "换展台之后，观众也要换一条可以观察的证据。",
          },
          discuss: "把“我预计会___；我用___检查”写入项目计划书，再分配操作者、观察员和讲解员。",
        },
        {
          kind: "activity",
          title: "和搭档做一次展台彩排",
          task: "你们准备组合「亮灯一下 → 嘀一声 → OK」。试播时灯没熄，搭档只想查一处。先猜，再挑一张单测卡。",
          fixed: "整段先留在纸上。其它动作和约定保持原样，改动由搭档记录。",
          prediction: "哪条证据最能帮你找到灯一直亮的原因？",
          guesses: ["只看灯亮后有没有熄", "只听嘀声响几次", "只看最后的字"],
          controls: "选一张单测卡",
          trials: [
            {
              label: "单独试灯光",
              evidence: [
                { label: "灯亮", detail: "独自观察灯光。", icon: "light" },
                { label: "灯没熄", detail: "检查末尾有没有关灯指令。", icon: "note" },
              ],
              explanation: "纸面彩排显示少了关灯。补好后，请搭档复核并由教师验收。",
            },
            {
              label: "单独试蜂鸣",
              evidence: [{ label: "嘀一声", detail: "只验了声音。", icon: "sound" }],
              explanation: "能知道嘀声出现了几次。此处没有检查灯的结束动作。",
            },
          ],
          discuss: "换一人当讲解员，复述问题和找到的证据，再给观众讲这一条线索。",
          comic: {
            image: "images/miwu/lesson-10-comic-task.webp",
            imageAlt: "米吴递给观众两张背面的动作卡，原子小象在展台观察。",
            speech: "请搭档指出第一条线索！",
            audio: "audio/lesson10-comic-task.mp3",
          },
        },
        {
          kind: "code",
          title: "动手前先拆成小块",
          task: "先指一指刚才看到的动作，再点卡片找对应的 Python。",
          cards: [
            { label: "灯光的一个完整动作", code: "ev3.light.on(Color.GREEN)\nwait(350)\nev3.light.off()", note: "先测这一块，再接上蜂鸣和 OK。" },
            { label: "一条边加一个弯", code: "for side in range(4):\n    go_forward()\n    turn_right()", note: "逐个验证前进和转弯后，用有限循环组合；实机需用本组校准参数。" },
            { label: "按原零位回位", code: "arm.run_target(80, 0, then=Stop.HOLD)", note: "先确认安全基准，再单测动作。由教师确认模式和保持力。" },
          ],
        },
        {
          kind: "activity",
          title: "请下一位搭档来破谜",
          task: "现在轮到你当讲解员。约定：先听见声音表示“请来破谜”，先看到灯表示“请稍等”。换排法，让观众知道可以过来。",
          fixed: "屏幕的 OK 固定在末尾。交换整张灯卡和声音卡。",
          prediction: "观众会收到哪种邀请？",
          guesses: ["请来破谜", "请稍等"],
          controls: "换两张卡的顺序",
          trials: [
            {
              label: "嘀 → 灯 → OK",
              evidence: [
                { label: "短嘀一声", detail: "只发一声短音。", icon: "sound" },
                { label: "灯亮一下", detail: "绿灯亮、等一小段、关灯。", icon: "light" },
                { label: "亮出 OK", detail: "展牌动画到这里结束。", icon: "check" },
              ],
              explanation: "第一步是短嘀，按约定邀请观众来破谜。",
            },
            {
              label: "灯 → 嘀 → OK",
              evidence: [
                { label: "灯亮一下", detail: "绿灯亮、等一小段、关灯。", icon: "light" },
                { label: "短嘀一声", detail: "只发一声短音。", icon: "sound" },
                { label: "亮出 OK", detail: "展牌动画到这里结束。", icon: "check" },
              ],
              explanation: "第一步是灯，按约定请观众稍等。试着交换前两张。",
            },
          ],
          discuss: "请观众说出他用哪条证据猜到约定，再在纸上记下你这次改了什么。",
          reference: {
            label: "A · 灯先亮",
            evidence: [
              { label: "灯亮一下", detail: "绿灯亮、等一小段、关灯。", icon: "light" },
              { label: "短嘀一声", detail: "只发一声短音。", icon: "sound" },
              { label: "亮出 OK", detail: "展牌动画到这里结束。", icon: "check" },
            ],
            explanation: "观众可用开头的灯光认出这个邀请，末尾也显示 OK。",
          },
        },
      ],
      observation: "小组说出预计结果与可观察证据，记录一次试验和改动，再让观众复述。教师须在展示场地对本组实际装配、场地与停止办法做最终验收。",
      narration: {
        video: "video/lesson10-narration-v2.mp4",
        captions: "video/lesson10-narration-v2.zh.vtt",
        poster: "images/miwu/lesson-10-narration-v2.webp",
        chapters: [
          { stage: "导入", title: "欢迎来到实验展", start: 0 },
          { stage: "演示", title: "选展台和验收证据", start: 18.4 },
          { stage: "练习", title: "单测、组合、验收", start: 33.95 },
          { stage: "总结", title: "先猜再说证据", start: 50.55 },
        ],
      },
    },
    objectives: {
      syntax: "综合运用前9课所有语法",
      thinking: "综合运用与项目管理（需求->设计->编码->测试）",
      engineering: "项目化管理，可用AI辅助",
      hardware: "综合运用已学硬件；传感器仅使用教师提供的安全模板"
    },
    hardwareList: ["1x EV3主机+小车底座+机械臂", "可选传感器", "1x USB线", "1x 电脑"],
    prerequisites: "第1-9课所有内容",
    timeline: [
      { stage: "选题", minutes: 5, focus: "从三个有边界的基础模板中选一项" },
      { stage: "计划", minutes: 5, focus: "填写精简计划书并分配轮换角色" },
      { stage: "实现", minutes: 20, focus: "完成一个核心功能并逐步测试" },
      { stage: "安全验收", minutes: 5, focus: "教师检查后进行最终运行" },
      { stage: "画廊分享", minutes: 5, focus: "各组同时展示成果与调试记录" },
    ],
    commonMisconceptions: [
      { issue: "把项目做得越复杂等同于越优秀", guidance: "评价重点是一个核心功能可靠、安全、讲得清楚。" },
      { issue: "第一次接触传感器就从空白开始写综合程序", guidance: "传感器只能选用教师已测试的起步模板和接线卡。" },
    ],
    successCriteria: ["小组完成一个可重复演示的核心功能", "每位成员都能说明自己参与的设计或测试工作", "项目通过安全清单并记录至少一次发现和修正的问题"],
    differentiation: {
      foundation: "选择声光表演模板，只修改参数和顺序。",
      standard: "选择基础巡逻或机械臂展示模板，组合函数和循环。",
      challenge: "在教师预装传感器并提供起步代码时，增加一个有限的传感器条件分支。",
    },
    safetyChecklist: ["项目必须从教师批准的三个基础模板开始，不做碰撞、追逐、喂食或无人看管任务。", "移动项目只在地面围挡区运行，禁止在桌面边缘测试。", "传感器和AI代码必须使用教师提供或批准的模板；最终展示前重新检查停止机制。"],
    realDeviceVerification: { status: "required", note: "最终项目必须由教师在展示场地完成实机验收；参考代码只提供起点。" },
    introScript: `欢迎来到原子小象实验展！记得第一站那两条结尾都是 OK 的消息吗？小象说，那是它给实验搭档的第一道谜题。今天我想请你当小讲解员，也给来参观的人留一道谜题。`,
    demoScript: `你可以选声光故事、地面巡逻，或者机械臂展示。我想先听你说，成功时观众会看到或听到什么？把答案记在纸上，一会儿用它检查你的作品。`,
    practiceScript: `我们轮流动手。先测一个会停下的动作，通过后再组合。有用到 AI 草稿，就拿出你上次的清单，审查并记下改动。请大人验收后，再请观众来。`,
    summaryScript: `先请观众猜，再演示给他们看。让他们指出哪一步帮他们找到了答案。谢谢你陪我把样本送到这里。现在轮到你发出邀请啦。你会用灯先亮，还是用声音先响，叫下一位搭档来破谜？`,
    studentHandout: {
      taskGoal: "当我的实验展小讲解员。选一个安全模板，记下怎么调试，再请观众先猜、看你演示、说出证据。",
      syntaxPoints: [
        {
          title: "项目规划",
          description: "先思考，再设计，最后编码。填写项目计划书，明确目标和步骤。",
          example: "项目名字 → 功能描述 → 硬件清单 → 代码分工"
        },
        {
          title: "综合运用",
          description: "按项目需要选择变量、函数、循环或条件判断，不要求为了“功能多”而全部堆在一起。",
          example: "一个可靠核心功能 + 一次小步测试 + 一份调试记录"
        },
        {
          title: "团队协作",
          description: "2-3人一组，设计、编程和安全测试角色轮换，每个人都要参与。",
          example: "前10分钟分工 → 交换角色 → 一起完成安全验收"
        }
      ],
      fillInBlanks: `（项目计划书模板）

项目名称：____________________
小组成员：____________________
项目简介：____________________

选择模板：□ 声光故事  □ 地面巡逻  □ 机械臂展示
唯一核心功能：____________________
成功时我会看到：____________________

硬件清单：
□ EV3主机  □ 驱动轮  □ 机械臂
□ 教师预装的传感器拓展（必须领取已测试起步卡）

角色轮换：
设计员：________  编程员：________  安全测试员：________

调试记录：
发现的问题：____________________
做出的修改：____________________

□ 已完成隐私检查  □ 已完成代码审查  □ 已通过教师实机验收`,
      activityTitle: "项目计划书",
      activityFormat: "worksheet" as const,
      thinkingQuestions: [
        "你的项目最需要解决的核心问题是什么？",
        "你打算如何把一个大任务分解成几个小任务（函数）？",
        "如果项目失败了，你最可能在哪一步遇到问题？你打算如何预防或解决？"
      ]
    },
    fullCode: `#!/usr/bin/env pybricks-micropython
from pybricks.hubs import EV3Brick
from pybricks.ev3devices import Motor
from pybricks.parameters import Port, Color
from pybricks.tools import wait

ev3 = EV3Brick()
left = Motor(Port.B)
right = Motor(Port.C)

# --- 参考项目：地面低速巡逻（一圈） ---
# 只能在围挡区运行；转弯时间必须换成本组实测参数
# --------------------

def go_forward():
    """低速前进一小段"""
    left.run(150)
    right.run(150)
    wait(1000)
    left.stop()
    right.stop()

def turn_right():
    """使用第4课参数完成近似右转"""
    left.run(100)
    right.run(-100)
    wait(800)  # 安全起点；运行前替换成本组实测时间
    left.stop()
    right.stop()

# 主程序：只巡逻一圈，每条边之间都停稳
for side in range(4):
    ev3.screen.print("Side:", side + 1)
    ev3.light.on(Color.GREEN)
    go_forward()
    wait(300)

    ev3.light.on(Color.RED)
    ev3.speaker.beep()
    turn_right()
    wait(300)

ev3.screen.print("Done!")
ev3.light.on(Color.YELLOW)

# --- 挑战任务 ---
# 挑战1：修改灯光、声音和屏幕提示
# 挑战2：记录一次发现的问题和参数修改
# 传感器拓展只能使用教师预装并实测的起步代码`,
    diagramDescriptions: ["米吴和原子小象邀请同伴看一个声光展品。每组展示前都由成人验收实机和安全边界。"],
    tags: ["综合", "项目", "创意", "挑战"],
    hasAI: true
  } satisfies Lesson;
