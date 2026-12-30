import type { Lesson } from "../lesson-schema";

export const lesson04 = {
    id: 4,
    title: "弯道地图的秘密",
    subtitle: "差速转向 · 比较两只轮子怎么配合",
    duration: "35分钟",
    image: "images/miwu/lesson-04.webp",
    images: ["images/miwu/lesson-04.webp"],
    audio: "audio/lesson4-intro.mp3",
    experience: {
      opening: {
        title: "前面有个拐角",
        speech: "车头怎样转向箭头？",
        intro: "样本车到了第一个弯。米吴拿来地图，请你观察车身绕哪里转。",
        imageAlt: "小车停在蓝色弯道前。米吴手中有一张地图。",
        image: "images/miwu/lesson-04-comic-opening.webp",
        audio: "audio/lesson4-comic-opening.mp3",
      },
      stages: [
        {
          kind: "activity",
          title: "两轮反向时",
          task: "把示意车放在起点，左轮向前，右轮同样快地向后。",
          fixed: "本例已校准轮向，两只轮子用同样长的时间。",
          prediction: "车会怎样转？",
          guesses: ["车身中间留在原地", "绕右轮转", "向前走弧线"],
          trials: [
            {
              label: "A · 原地转",
              evidence: [
                { label: "左轮向前，右轮向后", detail: "左 +100 / 右 −100", icon: "turn" },
                { label: "车头朝右转", detail: "转动中心在车身中间。", icon: "turn" },
              ],
              explanation: "左右轮速度大小相同、方向相反，示意车绕车身中间转。",
              motion: "spin",
            },
          ],
          discuss: "指出车身中间的位置，记住它是绕哪里转的。",
        },
        {
          kind: "activity",
          title: "换右轮卡",
          task: "先想好右轮要停住还是慢慢向前，猜车会怎样走。再换卡，跟 A 并排看。",
          fixed: "左轮、起点、车头朝向和示意用时保持原样。",
          prediction: "这回转动的样子会怎样？",
          guesses: ["绕车身中间", "绕右轮", "向右走弧线"],
          controls: "换右轮卡",
          trials: [
            {
              label: "右轮停",
              evidence: [
                { label: "左轮向前，右轮零速度", detail: "左 +100 / 右 0", icon: "forward" },
                { label: "绕右轮转", detail: "右轮所在一侧是转动中心。", icon: "turn" },
              ],
              explanation: "左轮推着车前行，右轮保持零速度，示意车绕右轮转。",
              motion: "pivot",
            },
            {
              label: "右轮慢慢向前",
              evidence: [
                { label: "两轮都向前", detail: "左 +100 / 右 +40", icon: "forward" },
                { label: "向右走弧线", detail: "车一边向前，一边改变朝向。", icon: "turn" },
              ],
              explanation: "两轮都向前，左轮更快，示意车向右走一段弧线。",
              motion: "arc",
            },
          ],
          discuss: "再试另一张右轮卡。看左轮说不出答案，还得看右轮。",
          reference: {
            label: "A · 原地转",
            evidence: [
              { label: "左轮向前，右轮向后", detail: "左 +100 / 右 −100", icon: "turn" },
              { label: "车头朝右转", detail: "转动中心在车身中间。", icon: "turn" },
            ],
            explanation: "左右轮速度大小相同、方向相反，示意车绕车身中间转。",
            motion: "spin",
          },
        },
        {
          kind: "activity",
          title: "搭档当右轮观察员",
          task: "用纸车绕过桌上的右轮标记。你负责换卡，搭档观察右轮所在的位置有没有动。",
          fixed: "左轮保持 +100，示意车起点和用时保持一样。",
          prediction: "你希望哪个位置留在标记上？",
          guesses: ["右轮", "车身中间", "都离开标记"],
          controls: "换右轮的速度卡",
          trials: [
            {
              label: "右轮 0",
              evidence: [
                { label: "左轮向前", detail: "左 +100 / 右 0。", icon: "forward" },
                { label: "绕右轮转", detail: "转动中心在右轮。", icon: "turn" },
              ],
              explanation: "右轮保持零速度，车身绕它转。看看右轮标记有没有移动。",
              motion: "pivot",
            },
            {
              label: "右轮 +100",
              evidence: [
                { label: "两轮一起向前", detail: "左 +100 / 右 +100。", icon: "forward" },
                { label: "离开了标记", detail: "原来的右轮标记还留在起点。", icon: "note" },
              ],
              explanation: "两轮同向同速，示意车直行，右轮会离开原标记。",
              motion: "forward",
            },
          ],
          discuss: "请观察员指着图说转动中心。上实机时由教师在围挡内用胶带测实际转角。",
          comic: {
            image: "images/miwu/lesson-04-comic-task.webp",
            imageAlt: "米吴递来两张轮子卡。原子小象在蓝色弯路线旁看着两张轮子卡。",
            speech: "哪个轮子该换卡？",
            audio: "audio/lesson4-comic-task.mp3",
          },
        },
        {
          kind: "code",
          title: "两只轮子的代码",
          task: "先指一指刚才看到的动作，再点卡片找对应的 Python。",
          cards: [
            { label: "原地转", code: "left.run(100)\nright.run(-100)", note: "观察正负号。" },
            { label: "绕一轮转", code: "left.run(100)\nright.run(0)", note: "右轮的速度设为 0。" },
            { label: "弧线转", code: "left.run(100)\nright.run(40)", note: "两轮方向一样，速度大小不同。" },
            { label: "一小段后停", code: "wait(300)\nleft.stop()\nright.stop()", note: "用等待控制本次用时，最终两轮都收到停止指令。转角需要实测。" },
          ],
        },
        {
          kind: "activity",
          title: "把车头对向左边的箭头",
          task: "新路口的车头要原地朝左转。左轮卡已换为 −100。",
          fixed: "两轮用同样长的时间，速度大小仍保持 100°/秒才能原地转。",
          prediction: "你选的卡会让示意车怎么走？",
          guesses: ["原地向左转", "绕右轮后退转", "直线后退"],
          controls: "换哪张右轮卡？",
          trials: [
            {
              label: "右轮 +100",
              evidence: [{ label: "左往后 · 右往前", detail: "示意车车头向左转。", icon: "turn" }],
              explanation: "左右轮等速反向，原地向左转。能转多少度要实测。",
              motion: "spin-left",
            },
            { label: "右轮 0", evidence: [{ label: "绕右轮转", detail: "转动中心在右轮。", icon: "turn" }], explanation: "右轮停在零速度，车会绕右轮转。试着换一张卡。" },
            { label: "右轮 −100", evidence: [{ label: "直线后退", detail: "两个轮子都往后。", icon: "back" }], explanation: "两轮同向同速，车会直线后退。试着换一张卡。" },
          ],
          discuss: "说说你怎样同时用上了方向和速度两条线索。",
        },
      ],
      observation: "让孩子用两只轮子的方向、速度与转动中心说明证据。真实转角不能从示意图得出，须在教师围挡区用胶带测量并记录接近 90° 的本组参数。",
      narration: {
        video: "video/lesson4-narration-v2.mp4",
        captions: "video/lesson4-narration-v2.zh.vtt",
        poster: "images/miwu/lesson-04-narration-v2.webp",
        chapters: [
          { stage: "导入", title: "来到地图拐角", start: 0 },
          { stage: "演示", title: "三种转弯方式", start: 14.05 },
          { stage: "练习", title: "用胶带测转角", start: 32.25 },
          { stage: "总结", title: "带转弯卡去下一站", start: 51.55 },
        ],
      },
    },
    objectives: {
      syntax: "差速转向逻辑的代码实现",
      thinking: "分解问题（把大问题拆成小步骤）",
      engineering: "一次只改一个参数，并保存转弯参数记录",
      hardware: "比较原地转、单轮转和弧线转，并校准近似转角"
    },
    hardwareList: ["1x EV3主机+小车底座", "1x USB连接线", "1x 电脑"],
    prerequisites: "第1-3课内容",
    timeline: [
      { stage: "导入", minutes: 5, focus: "把转弯拆成轮子方向、速度差和时间" },
      { stage: "演示", minutes: 15, focus: "比较原地转、单轮转和弧线转" },
      { stage: "练习", minutes: 12, focus: "建立本组90度转弯参数卡" },
      { stage: "总结", minutes: 3, focus: "说明转角为何需要实机校准" },
    ],
    commonMisconceptions: [
      { issue: "把1500毫秒当作所有机器人的固定90度", guidance: "每组从低速短时开始，逐次调整并记录近似转角。" },
      { issue: "混淆原地转、单轮转和弧线转", guidance: "运行前先画出两个轮子的箭头，再预测旋转中心。" },
    ],
    successCriteria: ["能根据左右轮速度判断转弯方向", "能完成三种转向方式中的至少两种", "能记录一组经过实测的近似90度参数"],
    differentiation: {
      foundation: "根据轮子箭头卡选择正确的转向代码。",
      standard: "完成三种转向并比较旋转中心。",
      challenge: "用三次测试把近似90度误差缩小，并保留参数记录。",
    },
    safetyChecklist: ["只在地面围挡区转向，机器人四周至少留出1米。", "从速度100、300毫秒开始校准，确认方向后再增加。", "每次参数变化只改一个值，避免突然大幅运动。"],
    realDeviceVerification: { status: "required", note: "所有转角均为实测近似值，需记录本组机器人参数，不能照抄固定时间。" },
    introScript: `我带着你做的方向卡来到路口。地图上的箭头拐了个直角！两只轮子怎么配合，才能让咱们的样本车朝向箭头？你帮我猜一种办法。`,
    demoScript: `核对实机方向后，跟我看看三种走法。两个轮子往相反的方向转，车能原地转。一只停着，车就绕那一侧转。两只都往前转，一快一慢，车就走一条弯弯的线。`,
    practiceScript: `请大人确认低速模板。我们在地面围挡区试车，速度先不变，一次只改转动时间。用胶带比一比，找一个接近九十度的转弯。帮我记下方向、时间和实际转过的大约角度。`,
    summaryScript: `你的转弯参数卡可以带去下一个路口。换了地面，还得再试。小象在地图上画了四个同样的弯，还让车回到起点。我要把同一段代码写四遍吗？`,
    studentHandout: {
      taskGoal: "帮我找到这辆车转出接近九十度的办法，把方向、时间和实测结果写进转弯参数卡。",
      syntaxPoints: [
        {
          title: "原地转向",
          description: "两个轮子朝相反方向转，机器人像陀螺一样在原地转圈。",
          example: "left.run(100)\nright.run(-100)"
        },
        {
          title: "弧线转向",
          description: "两个轮子都向前，但一个快一个慢，机器人会走出一个平滑的弧线。",
          example: "left.run(100)\nright.run(40)"
        },
        {
          title: "单轮转向",
          description: "一个轮子转，另一个轮子不动，机器人绕着不动的轮子转。",
          example: "left.run(100)\nright.run(0)"
        }
      ],
      fillInBlanks: `# --- 转弯实验：每次只改一个参数 ---
# 原地向右转
left.run(____)
right.run(____)
wait(____)
left.stop()
right.stop()

# 参数记录
# 第1次：速度____，时间____，观察到约____度
# 第2次：速度____，时间____，观察到约____度
# 第3次：速度____，时间____，观察到约____度`,
      thinkingQuestions: [
        "如果要把原地向右转改成向左转，两个轮子的速度应该怎样变化？",
        "为什么另一组的转弯时间不能直接当作我们组的答案？",
        "实验时为什么一次只修改一个参数？"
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

# --- 实验1：原地向右转 ---
ev3.screen.print("Point turn")
left.run(100)
right.run(-100)
wait(300)
left.stop()
right.stop()
wait(1000)

# --- 实验2：单轮向右转 ---
ev3.screen.print("One wheel")
left.run(100)
right.run(0)
wait(300)
left.stop()
right.stop()
wait(1000)

# --- 实验3：向右走弧线 ---
ev3.screen.print("Curve")
left.run(100)
right.run(40)
wait(500)
left.stop()
right.stop()

# --- 挑战任务 ---
# 在教师确认安全后，只调整原地转向的 wait 时间
# 最多测试三次，让转角逐渐接近90度，并把结果写进参数卡`,
    diagramDescriptions: ["米吴用地面胶带对照小车转前和转后的方向。图中路线用来理解任务，角度要实测。"],
    tags: ["转向", "差速控制", "分解问题"],
    hasAI: false
  } satisfies Lesson;
