import type { Lesson } from "../lesson-schema";

export const lesson03 = {
    id: 3,
    title: "样本车去哪儿",
    subtitle: "正负数和毫秒 · 先猜车往哪边走",
    duration: "35分钟",
    image: "images/miwu/lesson-03.webp",
    images: ["images/miwu/lesson-03.webp"],
    audio: "audio/lesson3-intro.mp3",
    experience: {
      opening: {
        title: "样本车等着出发",
        speech: "车轮这样转，车会去哪儿？",
        intro: "声音密码送到了。样本车已经到起点，先看看它的两个轮子。",
        imageAlt: "样本车停在起跑线。米吴和原子小象在围挡外观察。",
        image: "images/miwu/lesson-03-comic-opening.webp",
        audio: "audio/lesson3-comic-opening.mp3",
      },
      stages: [
        {
          kind: "activity",
          title: "先试方向卡 A",
          task: "找出左轮 B 和右轮 C。示意车已经校准，让两轮都用 +150 试一次。",
          fixed: "按本课校准示例，正值让两轮向前滚。等待 500 毫秒后发停止指令。",
          prediction: "这辆车会怎么动？",
          guesses: ["朝前走一小段", "朝后走一小段", "原地转"],
          trials: [
            {
              label: "A · 原来的方向卡",
              evidence: [
                { label: "向前", detail: "左右轮同为 +150°/秒，持续 500 毫秒。", icon: "forward" },
                { label: "发出停止指令", detail: "两个电机都收到 stop()，车还可能滑一小段。", icon: "stop" },
              ],
              explanation: "在这辆已校准的示意车上，正值让两轮向前滚。",
              motion: "forward",
            },
          ],
          discuss: "指出你是根据哪条校准记录预测的。",
        },
        {
          kind: "activity",
          title: "只换两轮的正负号",
          task: "先猜两轮一起换正负号的结果，再换速度卡和 A 作对照。",
          fixed: "两轮用相同的值，速度大小仍是 150°/秒，等待仍是 500 毫秒。",
          prediction: "你选的卡会把示意车带到哪边？",
          guesses: ["起点前方", "起点后方"],
          controls: "给两轮选卡",
          trials: [
            {
              label: "两轮都用 −150",
              evidence: [
                { label: "向后", detail: "左右轮同为 −150°/秒，持续 500 毫秒。", icon: "back" },
                { label: "发出停止指令", detail: "两个电机都收到 stop()，车还可能滑一小段。", icon: "stop" },
              ],
              explanation: "A 和 B 只换了正负号，示意车向相反方向走。",
              motion: "backward",
            },
            {
              label: "A · 原来的方向卡",
              evidence: [
                { label: "向前", detail: "左右轮同为 +150°/秒，持续 500 毫秒。", icon: "forward" },
                { label: "发出停止指令", detail: "两个电机都收到 stop()，车还可能滑一小段。", icon: "stop" },
              ],
              explanation: "在这辆已校准的示意车上，正值让两轮向前滚。",
              motion: "forward",
            },
          ],
          discuss: "用手指出 A、B 从同一个起点各往哪边走。",
          reference: {
            label: "A · 原来的方向卡",
            evidence: [
              { label: "向前", detail: "左右轮同为 +150°/秒，持续 500 毫秒。", icon: "forward" },
              { label: "发出停止指令", detail: "两个电机都收到 stop()，车还可能滑一小段。", icon: "stop" },
            ],
            explanation: "在这辆已校准的示意车上，正值让两轮向前滚。",
            motion: "forward",
          },
        },
        {
          kind: "activity",
          title: "和搭档做一张停车卡",
          task: "搭档先用手指演示起步，另一人念等待卡。换一张等待卡，让车更早收到停止指令。",
          fixed: "两轮仍用校准过的 +150°/秒。原来等 700 毫秒。",
          prediction: "你猜什么时候会发停止指令？",
          guesses: ["不到半秒", "半秒以后"],
          controls: "换等待卡",
          trials: [
            {
              label: "300 毫秒",
              evidence: [
                { label: "两轮向前", detail: "仍是 +150°/秒。", icon: "forward" },
                { label: "发停止指令", detail: "开始后 300 毫秒向两轮发出停止指令。", icon: "stop" },
              ],
              explanation: "换卡后，两轮更早收到停止指令。真实车滑行多远，请教师测量。",
            },
            {
              label: "700 毫秒",
              evidence: [
                { label: "两轮向前", detail: "仍是 +150°/秒。", icon: "forward" },
                { label: "发停止指令", detail: "开始后 700 毫秒向两轮发出停止指令。", icon: "stop" },
              ],
              explanation: "这张卡保持原来的用时。想让停止指令早点到，换一个更小的毫秒数。",
            },
          ],
          discuss: "轮换角色。请搭档复述：「我只换了___，速度还一样，车在___时收到停止指令。」",
          comic: {
            image: "images/miwu/lesson-03-comic-task.webp",
            imageAlt: "米吴递来两张卡，原子小象和搭档在围挡外观察。",
            speech: "怎样让车早一点停？",
            audio: "audio/lesson3-comic-task.mp3",
          },
        },
        {
          kind: "code",
          title: "方向、时间和停下",
          task: "先指一指刚才看到的动作，再点卡片找对应的 Python。",
          cards: [
            { label: "两轮同向", code: "left.run(-150)\nright.run(-150)", note: "本课示意车向后。换车后请成人核对接线和正方向。" },
            { label: "一小段后发停止指令", code: "wait(500)\nleft.stop()\nright.stop()", note: "等待只让程序等一会儿。等完要给两个电机都发停止指令。" },
          ],
        },
        {
          kind: "activity",
          title: "在短车道上试一张新卡",
          task: "这次车还得向前。短车道规定，速度不变时，最多给电机半秒的运行时间。",
          fixed: "仍用已校准的示意车，两轮都是 +150°/秒。",
          prediction: "如果选这张卡，程序何时发停止指令？",
          guesses: ["半秒后", "一秒后"],
          controls: "把原来的 1000 毫秒卡换成合适的一张",
          trials: [
            {
              label: "500 毫秒",
              evidence: [
                { label: "短时向前", detail: "左右轮同为 +150°/秒，持续 500 毫秒。", icon: "forward" },
                { label: "发出停止指令", detail: "两个电机都收到 stop()，车还可能滑一小段。", icon: "stop" },
              ],
              explanation: "半秒后就发出停止指令。实际滑行距离由教师测量。",
            },
            {
              label: "1000 毫秒",
              evidence: [
                { label: "继续向前", detail: "左右轮同为 +150°/秒，持续 1000 毫秒。", icon: "forward" },
                { label: "发出停止指令", detail: "两个电机都收到 stop()，车还可能滑一小段。", icon: "stop" },
              ],
              explanation: "一秒超过了半秒的约定。可以再换一张卡。",
            },
          ],
          discuss: "请说出你改了什么，以及为什么还要留出停车空间。",
        },
      ],
      observation: "能根据本组方向卡预测两轮同号的运动方向，调整等待时间，并指出两行停止指令。实机请成人先架空核对端口和轮向，再在地面围挡区校准停车距离。",
      narration: {
        video: "video/lesson3-narration-v2.mp4",
        captions: "video/lesson3-narration-v2.zh.vtt",
        poster: "images/miwu/lesson-03-narration-v2.webp",
        chapters: [
          { stage: "导入", title: "样本车停在起点", start: 0 },
          { stage: "演示", title: "架空车轮看方向", start: 16.35 },
          { stage: "练习", title: "慢试一次并记下", start: 35.45 },
          { stage: "总结", title: "带方向卡去下个弯", start: 55.85 },
        ],
      },
    },
    objectives: {
      syntax: "理解数值类型、正负数概念、时间单位（毫秒）",
      thinking: "预测与验证（先猜后试）",
      engineering: "小步测试（写3行测一次）",
      hardware: "控制左右电机的速度、方向和时间，并通过实测了解误差"
    },
    hardwareList: ["1x EV3主机+小车底座", "1x USB连接线", "1x 电脑"],
    prerequisites: "第1-2课内容",
    timeline: [
      { stage: "导入", minutes: 5, focus: "预测双轮方向与小步测试" },
      { stage: "演示", minutes: 15, focus: "电机端口、正负速度和停止" },
      { stage: "练习", minutes: 12, focus: "在地面安全区完成前进、后退、转向" },
      { stage: "总结", minutes: 3, focus: "用证据修正运动预测" },
    ],
    commonMisconceptions: [
      { issue: "认为正数在任何装配中都一定向前", guidance: "先架空轮子低速点动，依据实际装配确认左右轮方向。" },
      { issue: "认为固定速度和时间能保证固定距离", guidance: "记录电量、地面和装配差异，把结果称为实测近似值。" },
    ],
    successCriteria: ["能在运行前预测正负速度对应的运动", "能让小车在标记区域内前进和停止", "能根据一次实测结果调整时间参数"],
    differentiation: {
      foundation: "使用速度150、运行500毫秒完成低速点动。",
      standard: "完成前进、后退和原地转向三项任务。",
      challenge: "测量三次行驶距离，比较结果并解释误差。",
    },
    safetyChecklist: ["移动任务只在地面围挡区进行，不在无围挡桌面运行。", "第一次测试使用速度150、500毫秒，并让同伴准备按停止键。", "运行前确认手、头发和衣物离开轮子。"],
    realDeviceVerification: { status: "required", note: "左右电机方向、停止距离和速度上限必须按本班实机与场地校准。" },
    introScript: `出发信号有了！我把样本车摆在起点，可这两个电机朝哪儿转，得用这台车试过才知道。你来当我的方向观察员，好吗？先找找左、右电机。`,
    demoScript: `和我一起核对 B 口和 C 口。请大人架空车轮，低速试一下。我们看这台车的轮子往哪边转，再记下来。一千毫秒是一秒，等够时间，就要在代码里让电机停下。`,
    practiceScript: `轮到你猜了。请大人把车放进地面围挡区，确认低速模板。我们从围挡外看车起步、停下，把结果写在方向卡上。大人同意后，再只改一处，试试后退或原地转向。`,
    summaryScript: `把你的方向卡给我看看。换一台车，还要重新核对。前面就是取样路线的第一个拐角。要让车拐弯，我得让两个轮子做一样的事吗？`,
    studentHandout: {
      taskGoal: "帮我做一张方向卡。在地面围挡区验证一次低速起步和停止，再比较一种不同的走法。",
      syntaxPoints: [
        {
          title: "正数和负数",
          description: "数字的正负号代表电机旋转方向。小车向前或向后还取决于实际装配，所以第一次要低速确认。",
          example: "left.run(150)  # 一种方向\nleft.run(-150) # 相反方向"
        },
        {
          title: "时间单位：毫秒 (ms)",
          description: "wait()函数里的数字代表暂停的时间。1秒 = 1000毫秒。",
          example: "wait(2000) # 暂停2秒"
        }
      ],
      fillInBlanks: `# --- 挑战1: 安全起步 ---
left.run(____)
right.run(____)
wait(____)  # 提示：3秒是多少毫秒？

# --- 挑战2: 倒车入库 ---
left.run(____) # 提示：后退的速度是正数还是负数？
right.run(____)
wait(____)

# --- 挑战3: 原地掉头 ---
left.run(____)
right.run(____)
wait(____)`,
      thinkingQuestions: [
        "如果left.run(150)和right.run(150)让本组小车前进，那么left.run(-150)和right.run(-150)会怎样？为什么？",
        "在原地掉头挑战中，如果你把wait(2000)改成wait(500)，小车转的圈数会变多还是变少？",
        "为什么我们每次让轮子转动后，都要写left.stop()和right.stop()？如果不写会发生什么？"
      ]
    },
    fullCode: `#!/usr/bin/env pybricks-micropython
from pybricks.hubs import EV3Brick
from pybricks.ev3devices import Motor
from pybricks.parameters import Port
from pybricks.tools import wait

ev3 = EV3Brick()
left = Motor(Port.B)
right = Motor(Port.C)

# --- 动作1: 低速前进 0.5 秒 ---
ev3.screen.print("Forward!")
left.run(150)
right.run(150)
wait(500)
left.stop()
right.stop()

# --- 动作2: 低速后退 0.5 秒 ---
ev3.screen.print("Backward!")
left.run(-150)
right.run(-150)
wait(500)
left.stop()
right.stop()

# --- 动作3: 低速原地向右转 0.3 秒 ---
ev3.screen.print("Spinning!")
left.run(100)
right.run(-100)
wait(300)
left.stop()
right.stop()

# --- 挑战任务 ---
# 挑战1：在地面安全区修改速度和 wait 时间，让小车接近 50 厘米
# 不同电量、地面和装配会产生误差，请测量后再调整
# 挑战2：尝试让小车走一个弧形（左轮和右轮的速度不一样）
# 挑战3：尝试用 left.run(0) 或 right.run(0) 来看看会发生什么`,
    diagramDescriptions: ["米吴和原子小象在围挡外观察样本车。实际前进方向以装配和低速点动的结果为准。"],
    tags: ["电机控制", "正负数", "运动控制"],
    hasAI: false
  } satisfies Lesson;
