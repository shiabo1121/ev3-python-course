import type { Lesson } from "../lesson-schema";

export const lesson07 = {
    id: 7,
    title: "把样本送到实验室",
    subtitle: "函数 · 分开测试，再把动作接起来",
    duration: "35分钟",
    image: "images/miwu/lesson-07.webp",
    images: ["images/miwu/lesson-07.webp"],
    audio: "audio/lesson7-intro.mp3",
    experience: {
      opening: {
        title: "泡沫样本在哪儿",
        speech: "车到了，样本去哪儿了？",
        intro: "出发前先排一次搬运卡。看看车和泡沫样本能不能一起到。",
        imageAlt: "车到了交付区，泡沫块还在取样区。",
        image: "images/miwu/lesson-07-comic-opening.webp",
        audio: "audio/lesson7-comic-opening.mp3",
      },
      stages: [
        {
          kind: "activity",
          title: "卡片背面写好了",
          task: "我写好了「前进」的步骤，纸面主程序还空着。先猜小车会不会动。",
          fixed: "本幕只有定义，纸面主程序从上往下看。",
          prediction: "车会动吗？",
          guesses: ["先待在原处", "会走一小段"],
          trials: [
            {
              label: "只写函数定义",
              evidence: [
                { label: "存好操作步骤", detail: "读到 def go_forward():，将函数定义好。", icon: "note" },
                { label: "小车留在起点", detail: "主程序还没有 go_forward()。", icon: "stop" },
              ],
              explanation: "定义像把动作存进卡片。加一次调用后才会做。",
            },
          ],
          discuss: "指出在哪里添上一次调用，就能单独测试前进。",
        },
        {
          kind: "activity",
          title: "把三张调用卡接起来",
          task: "样本和车都在取样区。先猜你的排法会把样本带到哪里，再排三张卡。",
          fixed: "三种动作各做一次。每张都已单独校验过。",
          prediction: "演完后，泡沫样本会在哪里？",
          guesses: ["交付区", "取样区"],
          controls: "选这次调用的顺序",
          trials: [
            {
              label: "取起 → 前进 → 放下",
              evidence: [
                { label: "取起泡沫样本", detail: "调用 arm_up()。小车保持原位。", icon: "arm" },
                { label: "走到交付区", detail: "调用 go_forward()。本例把这段距离事先标好。", icon: "forward" },
                { label: "把样本放下", detail: "调用 arm_down()。", icon: "arm" },
              ],
              explanation: "先取、再送、最后放下，样本留在交付区。",
            },
            {
              label: "前进 → 取起 → 放下",
              evidence: [
                { label: "走到交付区", detail: "调用 go_forward()。本例把这段距离事先标好。", icon: "forward" },
                { label: "在交付区找样本", detail: "调用 arm_up() 时，样本够不着。", icon: "arm" },
                { label: "没有交付样本", detail: "调用 arm_down() 时，夹具是空的。", icon: "arm" },
              ],
              explanation: "车空着开走了。取样区的样本还在原地。",
            },
          ],
          reference: {
            label: "A · 只写了定义",
            evidence: [{ label: "小车留在起点", detail: "动作写好了，主程序还没调用。", icon: "stop" }],
            explanation: "这次主程序会照你排的卡逐项调用。",
          },
          discuss: "搭档只看每张卡的执行顺序，说说样本是哪一步跟上车的。",
        },
        {
          kind: "activity",
          title: "跟搭档找漏掉的动作",
          task: "纸面彩排只剩「前进 → 放下」。车与样本都在取样区，搭档请你补一张动作卡，放在最前面。",
          fixed: "前进和放下两张卡原样保留，每项动作都已单独检查。",
          prediction: "你猜样本会留在哪儿？",
          guesses: ["交付区", "取样区"],
          controls: "补上第一张调用卡",
          trials: [
            {
              label: "取起样本",
              evidence: [
                { label: "取起", detail: "夹具夹住泡沫块。", icon: "arm" },
                { label: "前进", detail: "样本跟车走到交付区。", icon: "forward" },
                { label: "放下", detail: "样本留在交付区。", icon: "check" },
              ],
              explanation: "样本先被夹住，再跟车走，最后放在交付区。",
            },
            {
              label: "放下样本",
              evidence: [
                { label: "空夹具放下", detail: "泡沫块还在取样区。", icon: "arm" },
                { label: "前进", detail: "只有车到了交付区。", icon: "forward" },
              ],
              explanation: "夹具一开始是空的，车到交付区时样本留在原地。",
            },
          ],
          discuss: "换角色。观察员指出哪一步让样本跟上了车，操作员只复演这一张卡。",
          comic: {
            image: "images/miwu/lesson-07-comic-task.webp",
            imageAlt: "米吴递上动作卡。原子小象观察取样区和交付区，记录板靠在左侧围挡边。",
            speech: "搭档漏做了哪一步？",
            audio: "audio/lesson7-comic-task.mp3",
          },
        },
        {
          kind: "code",
          title: "翻看函数卡的正反面",
          task: "先指一指刚才看到的动作，再点卡片找对应的 Python。",
          cards: [
            {
              label: "写好动作供以后调用",
              code: "def go_forward():\n    left.run(150)\n    right.run(150)\n    wait(1000)\n    left.stop()\n    right.stop()",
              note: "函数体包含前进、等待和两轮停止。",
            },
            { label: "把三张动作卡依次叫出来", code: "arm_up()\ngo_forward()\narm_down()", note: "主程序里用函数名加括号，一次调用一张卡。" },
          ],
        },
        {
          kind: "activity",
          title: "交付完成了吗",
          task: "现在车能载着样本到交付区，但样本留在夹具里。试着补上一张调用卡。",
          fixed: "前面已做 arm_up() 和 go_forward()。起点、路线和前两张卡都保留。",
          prediction: "补了这张卡后，会发生什么？",
          guesses: ["放下样本", "继续前进", "夹具仍抬着"],
          controls: "给主程序补一张卡",
          trials: [
            { label: "arm_down()", evidence: [{ label: "把样本放下", detail: "调用 arm_down()。", icon: "arm" }], explanation: "请搭档单独检查放下动作，再检查整个流程。" },
            { label: "arm_up()", evidence: [{ label: "取起泡沫样本", detail: "调用 arm_up()。小车保持原位。", icon: "arm" }], explanation: "夹具会保持抬起，样本还在车上。" },
            {
              label: "go_forward()",
              evidence: [{ label: "走到交付区", detail: "调用 go_forward()。本例把这段距离事先标好。", icon: "forward" }],
              explanation: "车会再走一段，样本依旧没放下。",
            },
          ],
          discuss: "告诉搭档，你选的函数在哪儿单独试最容易发现问题。",
        },
      ],
      observation: "能区分定义和调用，按顺序调用已验证的动作，并通过单独测试定位一个交付问题。实机需成人分开确认夹具和轻泡沫样本，再验收组合路线。",
      narration: {
        video: "video/lesson7-narration-v2.mp4",
        captions: "video/lesson7-narration-v2.zh.vtt",
        poster: "images/miwu/lesson-07-narration-v2.webp",
        chapters: [
          { stage: "导入", title: "泡沫样本准备出发", start: 0 },
          { stage: "演示", title: "定义和调用动作", start: 13.2 },
          { stage: "练习", title: "逐个测，再接起来", start: 32.55 },
          { stage: "总结", title: "告诉搭档重试哪一步", start: 50.65 },
        ],
      },
    },
    objectives: {
      syntax: "def 函数定义、封装、函数调用",
      thinking: "抽象与模块化（把复杂任务拆成小模块）",
      engineering: "函数即模块、有意义的变量命名",
      hardware: "机械臂与移动的组合控制，完成搬运任务"
    },
    hardwareList: ["1x EV3主机+小车底座+机械臂", "1x 小积木/乒乓球", "1x USB线", "1x 电脑"],
    prerequisites: "第1-6课内容",
    timeline: [
      { stage: "导入", minutes: 5, focus: "把搬运流程拆成动作模块" },
      { stage: "演示", minutes: 15, focus: "定义、调用并单独测试函数" },
      { stage: "练习", minutes: 12, focus: "在标记场地组合有限搬运动作" },
      { stage: "总结", minutes: 3, focus: "区分定义函数和调用函数" },
    ],
    commonMisconceptions: [
      { issue: "定义函数后忘记调用", guidance: "用“工具做好了，还要拿出来使用”区分定义区和主程序。" },
      { issue: "未单测函数就直接运行整段搬运流程", guidance: "按arm_up、go_forward等顺序逐个低速测试。" },
    ],
    successCriteria: ["能定义并调用至少两个动作函数", "函数名能清楚表达动作", "机器人能在胶带标记区内完成一段有限搬运流程"],
    differentiation: {
      foundation: "调用教师提供的四个函数排出正确顺序。",
      standard: "补全turn_right和arm_down并完成搬运。",
      challenge: "为前进函数增加时间参数，并用不同参数完成两段距离。",
    },
    safetyChecklist: ["使用轻质泡沫球或大颗粒积木，不夹取尖锐、易碎或食用物品。", "在地面胶带区域运行，取货区和卸货区远离人员。", "先单测每个函数，再运行完整流程；同伴负责停止。"],
    realDeviceVerification: { status: "required", note: "需针对场地尺寸、夹具结构和物体重量校准每个动作函数。" },
    introScript: `出发前，我拿出了三张搬运工动作卡。咱们总算可以把泡沫样本送到实验室了！如果车走到了，样本却没送到，你会先找哪一步的问题？`,
    demoScript: `先帮我在路线图上标出取样区和交付区。我给三个短动作各起一个名字。用 def 定义函数，就像把动作写在卡片背面。写出函数名和括号，才是请机器人照着卡片做一次。`,
    practiceScript: `请大人先检查围挡、夹具和轻泡沫样本，准备好停止程序。你来负责逐个验证。低速试前进，再单独试取样和放下。动作都通过检查后，我们再按顺序连起来。`,
    summaryScript: `挑一个问题，告诉我单独重试哪个动作，就能找到线索。泡沫样本送到后，小象在旁边留了一颗骰子。咦，骰子上的数字，怎么能让机械臂选舞步？`,
    studentHandout: {
      taskGoal: "帮我送这块轻泡沫样本。把前进、取样、放下各写成一个函数，逐个验证后再组合。",
      syntaxPoints: [
        {
          title: "定义函数 (def)",
          description: "创建一个具有特定功能的代码块，并给它起个名字。",
          example: "def go_forward():\n    left.run(150)\n    right.run(150)\n    wait(1000)\n    left.stop()\n    right.stop()"
        },
        {
          title: "调用函数",
          description: "执行函数内部封装的代码。",
          example: "go_forward()  # 执行前进"
        },
        {
          title: "有意义的命名",
          description: "函数的名字要能清楚地说明它的功能。",
          example: "arm_up, turn_right, go_forward"
        }
      ],
      fillInBlanks: `def turn_right():
    left.run(____)
    right.run(____)
    wait(____)
    left.stop()
    right.stop()

def arm_down():
    arm.run_target(____, 0, then=Stop.HOLD) # 使用老师批准的低速

# --- 主程序 ---
________()     # 1. 先把手臂抬起来
________()     # 2. 开到小球旁边
________()     # 3. 放下手臂`,
      thinkingQuestions: [
        "函数的名字前面为什么要加def？def是什么意思？",
        "定义函数和调用函数有什么区别？你能用一个生活中的例子来比喻吗？（比如，菜谱和炒菜）",
        "为什么我们要把代码拆成一个个函数？直接把代码写在主程序里不行吗？"
      ]
    },
    fullCode: `#!/usr/bin/env pybricks-micropython
from pybricks.hubs import EV3Brick
from pybricks.ev3devices import Motor
from pybricks.parameters import Port, Stop
from pybricks.tools import wait

ev3 = EV3Brick()
left = Motor(Port.B)
right = Motor(Port.C)
arm = Motor(Port.A)
# 老师确认机械臂位于本结构规定的基准位后，才能设置读数
arm.reset_angle(0)

# ==========================================
# 工具箱：定义函数
# ==========================================

def go_forward():
    """让机器人低速前进 1 秒钟"""
    left.run(150)
    right.run(150)
    wait(1000)
    left.stop()
    right.stop()

def turn_right():
    """使用第4课实测参数完成近似右转"""
    left.run(100)
    right.run(-100)
    wait(800)  # 运行前换成本组实测时间
    left.stop()
    right.stop()

def arm_up():
    """抬起机械臂到老师批准的45度，并保持住"""
    arm.run_target(100, 45, then=Stop.HOLD)

def arm_down():
    """安全地放下机械臂到 0 度"""
    arm.run_target(80, 0, then=Stop.HOLD)  # 低速示例，仍需实机验证

# ==========================================
# 主程序：组合工具，完成搬运任务
# ==========================================

ev3.screen.print("Starting Task!")
ev3.speaker.beep()

arm_up()
go_forward()
arm_down()
go_forward()
arm_up()
wait(1000)
turn_right()
go_forward()
arm_down()

ev3.screen.print("Task Done!")
ev3.speaker.beep(1000, 500)

# --- 挑战任务 ---
# 挑战1：定义一个新函数 turn_left()
# 挑战2：定义一个新函数 go_backward()
# 挑战3：设计一个更复杂的搬运路线`,
    diagramDescriptions: ["米吴和原子小象在围挡外观察样本车搬运轻泡沫。测试前确认夹具和可停止的安全范围。"],
    tags: ["函数", "def", "模块化", "机械臂"],
    hasAI: false
  } satisfies Lesson;
