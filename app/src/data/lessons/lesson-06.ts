import type { Lesson } from "../lesson-schema";

export const lesson06 = {
    id: 6,
    title: "机械臂的角度刻度",
    subtitle: "基准与目标控制 · 先定起点，再量转角",
    duration: "35分钟",
    image: "images/miwu/lesson-06.webp",
    images: ["images/miwu/lesson-06.webp"],
    audio: "audio/lesson6-intro.mp3",
    experience: {
      opening: {
        title: "从哪儿量起",
        speech: "零度从哪里量起？",
        intro: "取样区的机械臂上有角度读数。先帮米吴认出它从哪儿开始量。",
        imageAlt: "原子小象和米吴看着机械臂和纸上的角度刻度。",
        image: "images/miwu/lesson-06-comic-opening.webp",
        audio: "audio/lesson6-comic-opening.mp3",
      },
      stages: [
        {
          kind: "activity",
          title: "先给当前位置贴 0°",
          task: "假装老师已确认当前位置是安全基准位。把这个姿势的读数记成 0°。",
          fixed: "只设电机的读数。示意指针代表电机轴。",
          prediction: "记成零度时，指针会动吗？",
          guesses: ["留在原处", "转到另一个姿势"],
          trials: [
            { label: "A · 只记零点", evidence: [{ label: "当前位置设为 0°", detail: "读数归零，示意指针不动。", icon: "arm", angle: 0 }], explanation: "设置读数时，指针留在原来的姿势。" },
          ],
          discuss: "指给搭档看，哪个姿势现在被记成 0°。",
        },
        {
          kind: "activity",
          title: "同一个零点，换目标",
          task: "从老师批准的 30°、45° 里想好一个目标，先猜指针会怎样，再选卡。",
          fixed: "从相同基准位开始，示意速度保持 80°/秒。",
          prediction: "指针会在哪儿停住？",
          guesses: ["留在 0°", "转到我选的刻度", "一直转"],
          controls: "选目标卡",
          trials: [
            {
              label: "目标 30°",
              evidence: [
                { label: "基准位", detail: "电机读数 0°", icon: "arm", angle: 0 },
                { label: "停在目标刻度", detail: "电机读数 30°", icon: "arm", angle: 30 },
              ],
              explanation: "同一基准下，电机从 0° 转向目标 30°，再保持该读数。",
            },
            {
              label: "目标 45°",
              evidence: [
                { label: "基准位", detail: "电机读数 0°", icon: "arm", angle: 0 },
                { label: "停在目标刻度", detail: "电机读数 45°", icon: "arm", angle: 45 },
              ],
              explanation: "同一基准下，电机从 0° 转向目标 45°，再保持该读数。",
            },
          ],
          discuss: "跟只设置零点的结果对照，哪些事真的让指针动了？",
          reference: { label: "A · 只记零点", evidence: [{ label: "当前位置设为 0°", detail: "读数归零，示意指针不动。", icon: "arm", angle: 0 }], explanation: "设置读数时，指针留在原来的姿势。" },
        },
        {
          kind: "activity",
          title: "搭档找回原来的基准",
          task: "先一起在纸上描下 0° 的姿势，再把纸指针移到 30°。搭档想回到那条线，请选一张操作卡。",
          fixed: "老师确认过的原基准线画在纸上。全程比较纸指针。",
          prediction: "回到原来的姿势，指针需要移动吗？",
          guesses: ["从 30° 转回去", "可以留在 30°"],
          controls: "换一张操作卡",
          trials: [
            {
              label: "让指针转到原来的 0°",
              evidence: [{ label: "指在原来的线", detail: "读数 0°。", icon: "arm", angle: 0 }],
              explanation: "到目标操作后，指针转回了原基准。读数和纸上的线对得上。",
            },
            {
              label: "在当前姿势贴 0°",
              evidence: [{ label: "仍在刚才的姿势", detail: "读数变成 0°，纸上的原基准线还在下面。", icon: "arm", angle: 30 }],
              explanation: "这个操作把读数改成 0°，指针仍在刚才的姿势。",
            },
          ],
          discuss: "请搭档指给你看，指针的位置和贴上的数字分别变了什么。",
          comic: {
            image: "images/miwu/lesson-06-comic-task.webp",
            imageAlt: "米吴拿着两张操作卡，原子小象在机械臂旁观察。",
            speech: "怎样回到刚才的姿势？",
            audio: "audio/lesson6-comic-task.mp3",
          },
        },
        {
          kind: "code",
          title: "先记零点，再转到目标",
          task: "先指一指刚才看到的动作，再点卡片找对应的 Python。",
          cards: [
            { label: "设角度读数", code: "arm.reset_angle(0)", note: "请成人先确认基准位。这行只把当前读数设为 0。" },
            { label: "转到目标后保持", code: "arm.run_target(80, 30, then=Stop.HOLD)", note: "80 是速度，30 是相对已设零点的目标刻度，HOLD 表示主动保持。" },
          ],
        },
        {
          kind: "activity",
          title: "重现取样卡上的姿势",
          task: "取样卡画的是 30°。指针现在停在 45°。保持原来的刻度，换一张目标卡，重现取样姿势。",
          fixed: "安全基准位保持原样。从现在的位置转到卡上的刻度。",
          prediction: "你预计指针在哪个数停下？",
          guesses: ["30°", "15°", "0°"],
          controls: "换一张目标卡",
          trials: [
            {
              label: "目标 30°",
              evidence: [{ label: "重现取样姿势", detail: "读数 30°，指针回到取样卡标出的刻度。", icon: "arm", angle: 30 }],
              explanation: "目标卡写最后应到的刻度。指针从 45° 回到 30°。",
            },
            {
              label: "目标 15°",
              evidence: [{ label: "指在 15°", detail: "指针到了 15° 刻度，快看取样卡画在哪里。", icon: "arm", angle: 15 }],
              explanation: "15° 是两处刻度差。目标卡需要写最后到达的刻度。",
            },
            {
              label: "目标 0°",
              evidence: [{ label: "回到了基准线", detail: "指针回到原来的 0°。", icon: "arm", angle: 0 }],
              explanation: "对照取样卡，试着让当前指针回到样本所在的刻度。",
            },
          ],
          discuss: "跟搭档指出原基准、刚才的位置和目标，说明你是按哪一个数选的。",
        },
      ],
      observation: "孩子应能通过两个同为 0° 的读数指出零位与目标的差别。示意刻度是电机轴读数。成人须在实机核对基准、活动范围、齿轮间隙、保持力和停止办法。",
      narration: {
        video: "video/lesson6-narration-v2.mp4",
        captions: "video/lesson6-narration-v2.zh.vtt",
        poster: "images/miwu/lesson-06-narration-v2.webp",
        chapters: [
          { stage: "导入", title: "给机械臂找零点", start: 0 },
          { stage: "演示", title: "认好基准再转", start: 15.5 },
          { stage: "练习", title: "画一画，再核对", start: 34.75 },
          { stage: "总结", title: "指给搭档看零点", start: 52.2 },
        ],
      },
    },
    objectives: {
      syntax: "调用reset_angle与run_target控制电机角度",
      thinking: "基准、目标角度、速度和停止方式的组合",
      engineering: "先确认机械基准位，再执行有限、低速动作",
      hardware: "在指定机械臂结构上控制经过实机批准的角度范围"
    },
    hardwareList: ["1x EV3主机+小车底座+机械臂", "1x USB连接线", "1x 电脑"],
    prerequisites: "第1-5课内容",
    timeline: [
      { stage: "导入", minutes: 5, focus: "认识机械臂角度基准与限位" },
      { stage: "演示", minutes: 15, focus: "教师确认基准位后演示run_target" },
      { stage: "练习", minutes: 12, focus: "有限角度、低速完成抬起与放下" },
      { stage: "总结", minutes: 3, focus: "区分设定读数与寻找机械零点" },
    ],
    commonMisconceptions: [
      { issue: "认为reset_angle(0)会自动找到机械零点", guidance: "它只把当前位置的读数设为0；必须先由教师确认机械臂处于基准位。" },
      { issue: "认为不写then=Stop.HOLD就不会保持", guidance: "说明run_target默认就是HOLD，显式写出是为了让意图更清楚。" },
    ],
    successCriteria: ["能说明机械基准位必须先被确认", "能让机械臂在教师批准的角度范围内运动", "能解释速度、目标角度和停止方式的作用"],
    differentiation: {
      foundation: "使用教师已校准的模板，在45度和0度之间运动一次。",
      standard: "完成0、45、90度的有限动作序列。",
      challenge: "比较Stop.HOLD与Stop.BRAKE的现象，由教师扶住负载完成实验。",
    },
    safetyChecklist: ["只有教师可以确认机械零点和批准最大角度。", "手指、头发和衣物离开机械臂、齿轮与夹取区域。", "速度150是本课程结构的暂定上限，实机验证前只用更低速度。"],
    realDeviceVerification: { status: "required", note: "必须对指定机械臂结构验证零点、方向、最大角度与安全速度；网页示例不是实机结论。" },
    introScript: `前面就是取样区，轻泡沫样本在桌上等着。可我一看机械臂的读数，又遇上两个不同姿势的零度。你愿意当我的角度观察员，找一找零度是怎么定的吗？`,
    demoScript: `请大人给这只机械臂确认一个安全基准位。它就像尺子上的零刻度。reset angle 只把这个位置记成零度，机械臂会待在原地。接着，run target 让电机转到我们给出的目标角度。`,
    practiceScript: `先帮我画出你猜的抬臂姿势。请大人确认速度和角度，手和头发都离开齿轮。只在批准的范围内低速试一次，抬起来再回到基准位。你画的和看到的一样吗？`,
    summaryScript: `指给我看你选的基准位。要是换了零度，同一个读数会变成什么姿势？接下来我要把泡沫样本送到实验室。前进、取样、放下，哪一步该先单独试？`,
    studentHandout: {
      taskGoal: "帮我记下安全基准位，先画出你猜的机械臂姿势，再用实机观察核对。",
      syntaxPoints: [
        {
          title: "reset_angle(0) - 设定角度基准",
          description: `把老师已经确认的当前位置读数设为0度。它不会让机械臂移动，也不会自动寻找机械限位。`,
          example: "arm.reset_angle(0)"
        },
        {
          title: "run_target(speed, angle) - 转到目标",
          description: "以指定速度向目标角度运动。实际姿势取决于机械结构，速度和最大角度必须经过实机批准。",
          example: "arm.run_target(100, 45)  # 到达批准的目标\narm.run_target(80, 0)    # 低速返回基准"
        },
        {
          title: "then=Stop.HOLD - 保持目标位置",
          description: "run_target默认就是HOLD；显式写出来，可以让读代码的人立刻看懂停止方式。",
          example: "arm.run_target(100, 45, then=Stop.HOLD)"
        }
      ],
      fillInBlanks: `# --- 第一步：定基准 (归零) ---
arm.________(0)

# --- 第二步：到达老师批准的 45 度 ---
arm.run_target(____, ____, then=________)
wait(2000)

# --- 第三步：安全地放下手臂到 0 度 ---
arm.run_target(____, ____)  # 安全着陆！`,
      thinkingQuestions: [
        "为什么执行reset_angle(0)之前，必须先由老师确认机械臂的实际位置？",
        "为什么不能把另一种机械臂的安全速度和最大角度直接照搬过来？",
        "run_target默认已经使用Stop.HOLD，我们为什么还要把它明确写出来？"
      ]
    },
    fullCode: `#!/usr/bin/env pybricks-micropython
from pybricks.hubs import EV3Brick
from pybricks.ev3devices import Motor
from pybricks.parameters import Port, Stop
from pybricks.tools import wait

ev3 = EV3Brick()
arm = Motor(Port.A)

# 老师先确认机械臂位于本结构规定的基准位
# reset_angle只设置读数，不会自动寻找机械零点
arm.reset_angle(0)

# --- 动作1: 低速运动至 45 度 ---
ev3.screen.print("Lifting arm")
ev3.speaker.beep(800, 100)

# 显式写出Stop.HOLD，让保持位置的意图更清楚
arm.run_target(100, 45, then=Stop.HOLD)

wait(2000) # 在45度读数处保持2秒

# --- 动作2: 安全地放下至 0 度 ---
ev3.screen.print("Lowering arm")

# 【安全边界检查】
# 80是低速示例；仍需针对实际结构验证
arm.run_target(80, 0, then=Stop.HOLD)

ev3.speaker.beep(400, 200)

# --- 挑战任务 ---
# 挑战1：让机械臂运动到30度，停顿1秒，再运动到45度
# 挑战2：在老师批准后，让机械臂在0度、30度、45度之间运动2次
# 挑战3：结合声光效果。抬起时亮绿灯并发出高音；放下时亮红灯并发出低音`,
    diagramDescriptions: ["米吴和原子小象在离开齿轮的位置观察单关节机械臂。零点、最大角度和速度由教师实测确认。"],
    tags: ["机械臂", "精确控制", "安全"],
    hasAI: false
  } satisfies Lesson;
