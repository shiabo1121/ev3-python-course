import type { Lesson } from "../lesson-schema";

export const lesson05 = {
    id: 5,
    title: "四次转弯回到起点",
    subtitle: "for 循环 · 把重复动作写成一组",
    duration: "35分钟",
    image: "images/miwu/lesson-05.webp",
    images: ["images/miwu/lesson-05.webp"],
    audio: "audio/lesson5-intro.mp3",
    experience: {
      opening: {
        title: "两张卡绕一圈",
        speech: "两张动作卡，怎么绕一圈？",
        intro: "地图绕一圈有四条边。米吴只准备了两种动作卡，请你帮他排。",
        imageAlt: "小车停在方形路线的角上。米吴手里有两张动作卡。",
        image: "images/miwu/lesson-05-comic-opening.webp",
        audio: "audio/lesson5-comic-opening.mp3",
      },
      stages: [
        {
          kind: "activity",
          title: "先排一组动作",
          task: "把「走一条边」和「转一次弯」排好。先猜走完四组后各做过几次。",
          fixed: "一组里每个动作只出现一次。示意图的外转角为 90°。",
          prediction: "四组里各有几次？",
          guesses: ["走 4 次，转 4 次", "走 4 次，转 1 次", "走 1 次，转 4 次"],
          trials: [
            {
              label: "A · 四组",
              evidence: [
                { label: "走一边，再外转 90°", detail: "完成第 1 组", icon: "turn" },
                { label: "走一边，再外转 90°", detail: "完成第 2 组", icon: "turn" },
                { label: "走一边，再外转 90°", detail: "完成第 3 组", icon: "turn" },
                { label: "走一边，再外转 90°", detail: "完成第 4 组", icon: "turn" },
              ],
              explanation: "这是理想图，每组有一次前进和一次转弯。绕一圈外转共 360°。",
              route: { turn: 90 },
            },
          ],
          discuss: "挑任意一组，指给搭档看这一组的两个动作。",
        },
        {
          kind: "activity",
          title: "先只换重复次数",
          task: "把次数卡换成 3。先只改一个数，看看会不会走成正三角形。",
          fixed: "每组仍走一条等长边，外转角仍是 90°。",
          prediction: "车会回到起点吗？",
          guesses: ["会合上正三角形", "还有一边没走"],
          controls: "换次数卡",
          trials: [
            {
              label: "重复 3 次",
              evidence: [
                { label: "走一边，再外转 90°", detail: "完成第 1 组", icon: "turn" },
                { label: "走一边，再外转 90°", detail: "完成第 2 组", icon: "turn" },
                { label: "走一边，再外转 90°", detail: "完成第 3 组", icon: "turn" },
              ],
              explanation: "三组只走了正方形的三条边。每次外转仍为直角。",
              route: { turn: 90 },
            },
            {
              label: "重复 4 次",
              evidence: [
                { label: "走一边，再外转 90°", detail: "完成第 1 组", icon: "turn" },
                { label: "走一边，再外转 90°", detail: "完成第 2 组", icon: "turn" },
                { label: "走一边，再外转 90°", detail: "完成第 3 组", icon: "turn" },
                { label: "走一边，再外转 90°", detail: "完成第 4 组", icon: "turn" },
              ],
              explanation: "四次仍是 A 的结果。再换成三次，看看会少掉什么。",
              route: { turn: 90 },
            },
          ],
          discuss: "对照 A、B，指一指少掉的那一整组。",
          reference: {
            label: "A · 四组",
            evidence: [
              { label: "走一边，再外转 90°", detail: "完成第 1 组", icon: "turn" },
              { label: "走一边，再外转 90°", detail: "完成第 2 组", icon: "turn" },
              { label: "走一边，再外转 90°", detail: "完成第 3 组", icon: "turn" },
              { label: "走一边，再外转 90°", detail: "完成第 4 组", icon: "turn" },
            ],
            explanation: "这是理想图，每组有一次前进和一次转弯。绕一圈外转共 360°。",
            route: { turn: 90 },
          },
        },
        {
          kind: "activity",
          title: "把整组卡一起移走",
          task: "把四组纸卡排开。搭档想少做一整组，可以改次数卡，也可以试着只拿掉一张前进卡。先猜两种改法有什么差别。",
          fixed: "每组原来都是「走一边 → 外转 90°」。这一幕只看动作次数。",
          prediction: "少一整组后，走和转应各剩几次？",
          guesses: ["各剩三次", "走三次、转四次"],
          controls: "为搭档选一种改法",
          trials: [
            {
              label: "重复三整组",
              evidence: [{ label: "数走一边", detail: "三次。", icon: "forward" }, { label: "数外转", detail: "也是三次。", icon: "turn" }],
              explanation: "一起移走最后一组，两种动作各剩三次。",
            },
            {
              label: "只拿走最后一张前进卡",
              evidence: [{ label: "数走一边", detail: "三次。", icon: "forward" }, { label: "数外转", detail: "四次。", icon: "turn" }],
              explanation: "只删了一个动作。第四组还有外转卡。",
            },
          ],
          discuss: "让搭档圈住一组的两张卡，说出为什么要一起移动。",
          comic: {
            image: "images/miwu/lesson-05-comic-task.webp",
            imageAlt: "米吴递出一张卡，原子小象在两组前进卡和转弯卡旁。",
            speech: "要少走一组，换哪张卡？",
            audio: "audio/lesson5-comic-task.mp3",
          },
        },
        {
          kind: "code",
          title: "让两个动作一起重复",
          task: "先指一指刚才看到的动作，再点卡片找对应的 Python。",
          cards: [
            { label: "缩进线里的两个动作", code: "for i in range(4):\n    go_forward()\n    turn_right()", note: "这是动作名示意。真实代码中，前进和转弯各自的等待、停止也跟着重复。" },
            { label: "外转角要另算", code: "# 外转角 = 360 ÷ 边数\nSIDES = 3", note: "次数只管重复；每次转多少要另算并在实机重新校准。" },
          ],
        },
        {
          kind: "activity",
          title: "把图改成正三角形",
          task: "次数卡保持 3。每边等长，转三次共要 360°。换一次外转角卡，试出能合上的新路线。",
          fixed: "每组仍是「走一边 → 外转一次」。",
          prediction: "三组走完，示意路线会怎样？",
          guesses: ["合上正三角形", "留一个缺口"],
          controls: "换外转角卡",
          trials: [
            {
              label: "每次 120°",
              evidence: [
                { label: "走一边，再外转 120°", detail: "完成第 1 组", icon: "turn" },
                { label: "走一边，再外转 120°", detail: "完成第 2 组", icon: "turn" },
                { label: "走一边，再外转 120°", detail: "完成第 3 组", icon: "turn" },
              ],
              explanation: "三次一共转 360°，三条等长边在理想图里合上。",
              route: { turn: 120 },
            },
            {
              label: "每次 90°",
              evidence: [
                { label: "走一边，再外转 90°", detail: "完成第 1 组", icon: "turn" },
                { label: "走一边，再外转 90°", detail: "完成第 2 组", icon: "turn" },
                { label: "走一边，再外转 90°", detail: "完成第 3 组", icon: "turn" },
              ],
              explanation: "三次共转 270°，保留直角就少一边。",
              route: { turn: 90 },
            },
            {
              label: "每次 60°",
              evidence: [
                { label: "走一边，再外转 60°", detail: "完成第 1 组", icon: "turn" },
                { label: "走一边，再外转 60°", detail: "完成第 2 组", icon: "turn" },
                { label: "走一边，再外转 60°", detail: "完成第 3 组", icon: "turn" },
              ],
              explanation: "三次共转 180°。60° 是等边三角形内角，车在这里需要的是外转角。",
              route: { turn: 60 },
            },
          ],
          discuss: "请搭档指出哪两件事由不同的参数负责。",
        },
      ],
      observation: "能指出缩进内两项一起重复，并在新课末任务同时解释次数 3 和外转角 120°。真实路线须用第 4 课实测参数重新校准，并测起终点的偏差。",
      narration: {
        video: "video/lesson5-narration-v2.mp4",
        captions: "video/lesson5-narration-v2.zh.vtt",
        poster: "images/miwu/lesson-05-narration-v2.webp",
        chapters: [
          { stage: "导入", title: "准备绕方形路线", start: 0 },
          { stage: "演示", title: "一组含两个动作", start: 18.05 },
          { stage: "练习", title: "先试一组再试四组", start: 36 },
          { stage: "总结", title: "到起点比一比", start: 56.15 },
        ],
      },
    },
    objectives: {
      syntax: "掌握 for 循环、range() 函数、缩进规则",
      thinking: "模式识别（用循环代替重复代码）",
      engineering: "分别保存版本1和版本2，便于比较与回退",
      hardware: "组合移动与已校准转向，完成近似多边形"
    },
    hardwareList: ["1x EV3主机+小车底座", "1x USB连接线", "1x 电脑"],
    prerequisites: "第1-4课内容",
    timeline: [
      { stage: "导入", minutes: 5, focus: "发现前进与转弯的重复模式" },
      { stage: "演示", minutes: 15, focus: "for、range和缩进" },
      { stage: "练习", minutes: 12, focus: "用循环完成正方形并调整多边形转角" },
      { stage: "总结", minutes: 3, focus: "区分循环次数与每次转角" },
    ],
    commonMisconceptions: [
      { issue: "只改range就认为能画出任意正多边形", guidance: "同时修改循环次数和每次外转角：外转角=360÷边数。" },
      { issue: "循环体没有统一缩进", guidance: "用竖线框出属于循环的所有动作，再统一缩进4格。" },
    ],
    successCriteria: ["能解释range(4)为什么执行4次", "能正确缩进完整的前进与转弯代码", "能同时修改边数和外转角参数"],
    differentiation: {
      foundation: "补全正方形循环中的次数和缩进。",
      standard: "用本组校准参数完成近似正方形。",
      challenge: "计算三角形或六边形外转角，并重新校准转弯时间。",
    },
    safetyChecklist: ["沿用第4课地面围挡区和本组转弯参数。", "首次运行只循环1次，确认单边动作后再改为完整边数。", "发现路线偏离安全区立即停止，不追赶移动中的机器人。"],
    realDeviceVerification: { status: "required", note: "多边形形状依赖轮胎打滑与参数校准，需实机确认并标注为近似图形。" },
    introScript: `我把地图摊开了，原来是个正方形！取样前，小象请我们先绕练习区一圈，看看车还能不能回到起点。四条边、四个弯，你能帮我让车记住一组动作就够吗？`,
    demoScript: `用卡片给我排一排。前进，再转弯，这就是一组动作。把这两条命令一起往右缩进，放到 for 循环里。range 里的数字，就是让整组动作重复几次。`,
    practiceScript: `拿出我们的转弯参数卡，请大人先确认围挡和低速设置。试好一组，再试四组。拿起点的胶带做标记，看看车最后离起点有多远。换了形状，转多少度得重新算。`,
    summaryScript: `指给我看，是哪两行一起重复？要是车停得有点歪，记下差了多少。现在该去取样了。可我看见两只机械臂都显示零度，姿势却不一样。零度到底从哪儿量起？`,
    studentHandout: {
      taskGoal: "帮我让样本车重复前进和转弯，绕出一个近似正方形，再比一比起点和终点。",
      syntaxPoints: [
        {
          title: "for ... in range(N) 的结构",
          description: "将一段代码重复执行N次。i从0开始，到N-1结束。",
          example: "for i in range(4):\n    # 重复4次"
        },
        {
          title: "缩进 (Indentation)",
          description: "在Python中，缩进是代码结构的一部分！它告诉电脑哪些代码是属于for循环的。",
          example: "for i in range(4):\n    left.run(150)  # 缩进4个空格"
        }
      ],
      fillInBlanks: `for i in range(____):  # 提示：正方形要循环几次？
    # 1. 前进
    left.run(____)
    right.run(____)
    wait(____)
    left.stop()
    right.stop()

    # 2. 使用第4课参数，目标接近90度
    left.run(____)
    right.run(____)
    wait(____)
    left.stop()
    right.stop()`,
      thinkingQuestions: [
        "如果只把range(4)改成range(3)，但仍然每次转约90度，路线会闭合成三角形吗？为什么？",
        "为什么for循环里面的代码前面要空出几个格子（缩进）？如果不缩进，会发生什么？",
        "画一个三角形，除了要把range(4)改成range(3)，还需要修改什么？"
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

SIDES = 4
FORWARD_SPEED = 150
SIDE_TIME = 1000
TURN_SPEED = 100
TURN_TIME = 800  # 安全起点；运行前换成本组第4课的实测参数

ev3.screen.print("Square test")

for i in range(SIDES):
    # 1. 前进 (画出一条边)
    left.run(FORWARD_SPEED)
    right.run(FORWARD_SPEED)
    wait(SIDE_TIME)
    left.stop()
    right.stop()
    wait(300)

    # 2. 向右转，目标接近90度；实际结果需要测量
    left.run(TURN_SPEED)
    right.run(-TURN_SPEED)
    wait(TURN_TIME)
    left.stop()
    right.stop()
    wait(300)

# --- 挑战任务 ---
# 三角形：SIDES改为3，并把每次外转角重新校准到接近120度
# 六边形：SIDES改为6，并把每次外转角重新校准到接近60度
# 只改SIDES不会自动得到正确的正多边形
# 挑战3：让机器人在每次循环开始时，发出一声"嘀"，
#        并在屏幕上显示当前是第几条边 (i+1)。`,
    diagramDescriptions: ["原子小象和米吴沿围挡观察四条胶带边。机器人走出的形状可能因打滑和校准出现偏差。"],
    tags: ["循环", "for循环", "range"],
    hasAI: false
  } satisfies Lesson;
