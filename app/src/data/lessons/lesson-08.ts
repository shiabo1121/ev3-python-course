import type { Lesson } from "../lesson-schema";

export const lesson08 = {
    id: 8,
    title: "骰子决定的机械舞",
    subtitle: "随机与分支 · 掷出数字，就选对应动作",
    duration: "35分钟",
    image: "images/miwu/lesson-08.webp",
    images: ["images/miwu/lesson-08.webp"],
    audio: "audio/lesson8-intro.mp3",
    experience: {
      opening: {
        title: "拿出骰子",
        speech: "两次都抽到二，会怎样？",
        intro: "小象的骰子会给出数字。一起给展台的机械臂排舞步。",
        imageAlt: "米吴拿着两张背面朝外的数字卡，原子小象看向展台。",
        image: "images/miwu/lesson-08-comic-opening.webp",
        audio: "audio/lesson8-comic-opening.mp3",
      },
      stages: [
        {
          kind: "activity",
          title: "先用写好的数测试",
          task: "规则卡是 1→红灯，2→绿灯，3→黄灯。第一次用数字卡 2。",
          fixed: "小车留在原地。本幕只核对一轮。",
          prediction: "会亮哪一盏灯？",
          guesses: ["红灯", "绿灯", "黄灯"],
          trials: [
            {
              label: "A · 第一次抽到 2",
              evidence: [{ label: "绿灯 · 抬到 30°", detail: "数字 2 走 elif，随后发 800 赫兹的音。", icon: "light" }],
              explanation: "根据数字卡 2 查一条规则，只演示这一轮。",
            },
          ],
          discuss: "指给搭档看，哪一条规则被用到了。",
        },
        {
          kind: "activity",
          title: "再抽到同一个数会怎样",
          task: "先猜第二轮会不会重复上一轮的舞步，再选数字或随机抽卡。",
          fixed: "每轮按同一套规则选一个舞步，抽到相同的数也照做。",
          prediction: "第二轮还可能做一样的舞步吗？",
          guesses: ["有可能重复", "每轮一定不同", "还不确定"],
          controls: "换一张数字卡",
          trials: [
            {
              label: "数字 1",
              evidence: [{ label: "红灯 · 抬到 45°", detail: "数字 1 走 if，随后发 1500 赫兹的短音。", icon: "light" }],
              explanation: "根据数字卡 1 查一条规则，只演示这一轮。",
            },
            {
              label: "数字 2",
              evidence: [{ label: "绿灯 · 抬到 30°", detail: "数字 2 走 elif，随后发 800 赫兹的音。", icon: "light" }],
              explanation: "根据数字卡 2 查一条规则，只演示这一轮。",
            },
            {
              label: "数字 3",
              evidence: [{ label: "黄灯 · 回到 0°", detail: "数字 3 走 else，随后发 300 赫兹的长音。", icon: "light" }],
              explanation: "根据数字卡 3 查一条规则，只演示这一轮。",
            },
          ],
          discuss: "再试一次，特意也用数字 2。说说为什么两次可以做同一个舞步。",
          reference: {
            label: "A · 第一次抽到 2",
            evidence: [{ label: "绿灯 · 抬到 30°", detail: "数字 2 走 elif，随后发 800 赫兹的音。", icon: "light" }],
            explanation: "根据数字卡 2 查一条规则，只演示这一轮。",
          },
          draw: true,
        },
        {
          kind: "activity",
          title: "同一张数字卡，换一条规则",
          task: "主持人想让抽到 2 的这一轮亮红灯。搭档一直握着数字 2，请你换掉规则表中的一行。",
          fixed: "本轮数字固定为 2。规则原来是 1→红、2→绿、3→黄，小车留在原地。",
          prediction: "只改一行后，你预计亮哪一盏？",
          guesses: ["红灯", "绿灯", "黄灯"],
          controls: "换一条灯色规则",
          trials: [
            {
              label: "把第 2 行改成红灯",
              evidence: [{ label: "只做第 2 行", detail: "2 对应红灯。", icon: "light" }],
              explanation: "还是抽到 2，程序查到修改后的第 2 行。",
            },
            {
              label: "把第 3 行改成红灯",
              evidence: [{ label: "仍做第 2 行", detail: "2 仍对应绿灯。", icon: "light" }],
              explanation: "数字 2 查的是第 2 行。改第 3 行不会改变这一轮。",
            },
          ],
          discuss: "请搭档只给出数字和读到的那一行，另一人说明为什么其他行不用做。",
          comic: {
            image: "images/miwu/lesson-08-comic-task.webp",
            imageAlt: "米吴把卡递给搭档。原子小象在三行灯色规则旁观察。",
            speech: "照规则，这轮亮哪盏灯？",
            audio: "audio/lesson8-comic-task.mp3",
          },
        },
        {
          kind: "code",
          title: "先抽数，再走一条分支",
          task: "先指一指刚才看到的动作，再点卡片找对应的 Python。",
          cards: [
            { label: "给表演设上限", code: "for dance in range(6):\n    number = urandom.randint(1, 3)\n    # 每轮选一个舞步", note: "每轮抽一项，1、2、3 都有可能；本模板只表演六轮。" },
            {
              label: "用数字卡找分支",
              code: "if number == 1:\n    ev3.light.on(Color.RED)\nelif number == 2:\n    ev3.light.on(Color.GREEN)\nelse:\n    ev3.light.on(Color.YELLOW)",
              note: "== 是比较。完整舞步还包括本分支的机械臂动作与声音。",
            },
          ],
        },
        {
          kind: "activity",
          title: "给新展牌换一张数字卡",
          task: "新灯色表：1→黄，2→红，3→绿。主持人给了数字 2，观众约定要等到绿灯才鼓掌。",
          fixed: "保留新灯色表，先只测一轮。",
          prediction: "这一轮，观众会鼓掌吗？",
          guesses: ["会，亮的是绿灯", "还要等，灯色不对"],
          controls: "换入哪张卡？",
          trials: [
            { label: "数字 1", evidence: [{ label: "黄灯", detail: "查新表第一项。", icon: "light" }], explanation: "这次亮黄灯，观众继续等。" },
            { label: "数字 2", evidence: [{ label: "红灯", detail: "查新表第二项。", icon: "light" }], explanation: "这次亮红灯，观众继续等。" },
            { label: "数字 3", evidence: [{ label: "绿灯", detail: "查新表第三项。", icon: "light" }], explanation: "这次亮绿灯，正好给观众鼓掌的信号。" },
          ],
          discuss: "请指着新表说出数字、灯色和观众的反应。",
        },
      ],
      observation: "能跟着给定数字逐条查找分支，说明随机可重复，并在新表中选对数字。成人需检查实机的每个舞步、安静音量、活动范围和六轮上限，小车全程留在原地。",
      narration: {
        video: "video/lesson8-narration-v2.mp4",
        captions: "video/lesson8-narration-v2.zh.vtt",
        poster: "images/miwu/lesson-08-narration-v2.webp",
        chapters: [
          { stage: "导入", title: "展前的一颗骰子", start: 0 },
          { stage: "演示", title: "抽到数字走一条规则", start: 13.4 },
          { stage: "练习", title: "给表演定轮数", start: 31.4 },
          { stage: "总结", title: "请搭档再抽一次", start: 47.1 },
        ],
      },
    },
    objectives: {
      syntax: "import urandom, if-elif-else 多分支结构",
      thinking: "随机与分支（程序按随机结果选择分支）",
      engineering: "代码审查（学生互查代码）",
      hardware: "综合运用灯光、声音、机械臂动作"
    },
    hardwareList: ["1x EV3主机+小车底座+机械臂", "1x USB连接线", "1x 电脑"],
    prerequisites: "第1-7课内容",
    timeline: [
      { stage: "导入", minutes: 5, focus: "用掷骰子理解随机选择" },
      { stage: "演示", minutes: 15, focus: "randint与if-elif-else分支" },
      { stage: "练习", minutes: 12, focus: "设计有限次数的声光机械臂舞步" },
      { stage: "总结", minutes: 3, focus: "说明随机结果不是机器人在思考" },
    ],
    commonMisconceptions: [
      { issue: "把随机分支说成机器人真正会思考", guidance: "说明程序只是随机取数，再严格执行对应分支。" },
      { issue: "使用无限循环后不知道如何停止", guidance: "初学任务统一使用有限次数for循环，并在运行前演练停止操作。" },
    ],
    successCriteria: ["能说出randint(1, 3)的三个可能结果", "能判断给定数字会进入哪个分支", "能完成不超过6次的有限舞蹈并安全停止"],
    differentiation: {
      foundation: "补全==和三种灯光颜色。",
      standard: "完成三个分支的声光机械臂动作。",
      challenge: "增加第四个静态舞步，并在同伴审查后运行；不加入小车移动。",
    },
    safetyChecklist: ["舞蹈只使用声光和机械臂，不在循环中加入小车移动。", "循环次数最多6次，每次运行前确认停止方法。", "机械臂沿用第6课已经实机批准的角度和速度。"],
    realDeviceVerification: { status: "required", note: "需确认有限循环、各分支机械臂方向和停止操作在实机上安全。" },
    introScript: `原来这颗骰子是小象为实验展准备的。我想给观众排一段猜不到顺序的机械舞。你来当我的编舞搭档吗？如果两次都抽到二，会跳哪一步？`,
    demoScript: `我让程序在一、二、三里随机抽一个数。咱们给每个数字配一个动作。用 if 先问是不是一，用 elif 再问是不是二。最后把第三种动作放进 else。`,
    practiceScript: `先拿数字卡考考我，再请大人确认角度和速度。我们按模板只抽六次，让机器人到点停下。表演时小车待在原地，本课禁止在循环中加入小车移动。`,
    summaryScript: `请搭档再抽一个数。你看一眼规则，猜猜它对应哪个动作。下一场要安排巡逻车。小象递来一张 AI 写的草稿，你能在纸上找到车什么时候停吗？`,
    studentHandout: {
      taskGoal: "帮我给三个数字配上声光或机械臂舞步，看看同一个数字会选什么，并让表演按规定次数停下。",
      syntaxPoints: [
        {
          title: "随机数 (urandom.randint)",
          description: "生成一个在指定范围内的随机整数，就像掷骰子。",
          example: "import urandom\nnumber = urandom.randint(1, 3)"
        },
        {
          title: "条件判断 (if-elif-else)",
          description: "根据条件是否成立，来决定执行哪段代码。",
          example: "if number == 1:\n    # 做这件事\nelif number == 2:\n    # 做那件事\nelse:\n    # 做其他事"
        },
        {
          title: "判断相等 (==)",
          description: "==用来判断两个东西是否相等。千万别和=（赋值）搞混了！",
          example: "if number == 1:  # 判断\nnumber = 1       # 赋值"
        }
      ],
      fillInBlanks: `import urandom

number = urandom.randint(____, ____)

if number ____ 1:  # 判断相等用两个等号
    ev3.light.on(Color.____)
    arm.run_target(100, 45, then=Stop.HOLD)
    ev3.speaker.beep(____, ____)
elif number ____ 2:
    ev3.light.on(Color.____)
    arm.run_target(80, 30, then=Stop.HOLD)
    ev3.speaker.beep(____, ____)
else:
    ev3.light.on(Color.____)
    arm.run_target(____, 0, then=Stop.HOLD)
    ev3.speaker.beep(____, ____)

wait(500)`,
      thinkingQuestions: [
        "urandom.randint(1, 3)可能会生成数字4吗？为什么？",
        "if number == 1:里面的==可以改成=吗？如果改了，会发生什么？",
        "如果number是2，程序会执行if里面的代码，还是elif里面的代码？为什么不会两个都执行？"
      ]
    },
    fullCode: `#!/usr/bin/env pybricks-micropython
from pybricks.hubs import EV3Brick
from pybricks.ev3devices import Motor
from pybricks.parameters import Port, Color, Stop
from pybricks.tools import wait
import urandom

ev3 = EV3Brick()
arm = Motor(Port.A)
# 老师确认机械臂位于批准的基准位后再设置读数
arm.reset_angle(0)

# --- 主程序：机械臂舞蹈 ---
ev3.screen.print("Dance Start!")

for dance in range(6):
    # 1. 掷骰子：生成一个 1 到 3 的随机数
    number = urandom.randint(1, 3)
    ev3.screen.print("Dice:", number)

    # 2. 根据随机数，选择不同的舞步
    if number == 1:
        # --- 舞步1：热情奔放 ---
        ev3.light.on(Color.RED)
        arm.run_target(100, 45, then=Stop.HOLD)
        ev3.speaker.beep(1500, 100)

    elif number == 2:
        # --- 舞步2：优雅舒缓 ---
        ev3.light.on(Color.GREEN)
        arm.run_target(80, 30, then=Stop.HOLD)
        ev3.speaker.beep(800, 400)

    else:
        # --- 舞步3：低沉有力 ---
        ev3.light.on(Color.YELLOW)
        arm.run_target(80, 0, then=Stop.HOLD)
        ev3.speaker.beep(300, 800)

    # 3. 每次舞步之间停顿半秒
    wait(500)

# --- 挑战任务 ---
# 挑战1：增加一个舞步（修改 randint 范围为 1-4）
# 挑战2：增加一个只含声、光或批准机械臂动作的静态舞步
# 挑战3：检查循环次数、分支完整性和安全参数
# 本课禁止在循环中加入小车移动`,
    diagramDescriptions: ["原子小象看米吴掷骰子。机械臂固定在安全测试区，实机只执行批准过的有限次动作。"],
    tags: ["随机数", "条件判断", "if-else"],
    hasAI: false
  } satisfies Lesson;
