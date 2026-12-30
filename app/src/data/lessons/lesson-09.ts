import type { Lesson } from "../lesson-schema";

export const lesson09 = {
    id: 9,
    title: "米吴的 AI 草稿审查",
    subtitle: "AI 协作 · 找出草稿里需要验证的地方",
    duration: "40分钟",
    image: "images/miwu/lesson-09.webp",
    images: ["images/miwu/lesson-09.webp"],
    audio: "audio/lesson9-intro.mp3",
    experience: {
      opening: {
        title: "先看纸上的草稿",
        speech: "草稿里，车在哪里停？",
        intro: "小象带来一份巡逻车草稿。米吴请你先在纸上找证据。",
        imageAlt: "米吴和原子小象在纸上查草稿，样本车停在旁边。",
        image: "images/miwu/lesson-09-comic-opening.webp",
        audio: "audio/lesson9-comic-opening.mp3",
      },
      stages: [
        {
          kind: "activity",
          title: "在纸上圈第一处证据",
          task: "任务卡要求：左轮只试半秒，然后发停止指令。看草稿里的两行，找找有什么漏了。",
          fixed: "只审查纸面片段。老师负责安全批准。",
          prediction: "还需要补哪一类指令？",
          guesses: ["开始转", "等半秒", "发停止指令"],
          trials: [
            {
              label: "A · 原稿",
              evidence: [
                { label: "第 1 行找到了", detail: "left.run(150) 告诉电机开始转。", icon: "forward" },
                { label: "第 2 行找到了", detail: "wait(500) 只等半秒。", icon: "note" },
                { label: "停止指令缺失", detail: "还得给电机写停止指令。", icon: "stop" },
              ],
              explanation: "停止指令找不到。这份纸面草稿应留在纸上，交给成人审查。",
            },
          ],
          discuss: "说出你能在哪一行找到等待，在哪儿要继续找停止。",
          draft: "left.run(150)\nwait(500)",
        },
        {
          kind: "activity",
          title: "给草稿补一句",
          task: "在左轮草稿最后补一行，对照半秒试转的要求。",
          fixed: "保留前两行。这里的结果是审查记录。",
          prediction: "新增这一行以后，草稿是否写出了停止？",
          guesses: ["已经写出", "还是缺少"],
          controls: "选要补上的一行",
          trials: [
            {
              label: "left.stop()",
              evidence: [{ label: "半秒后收到停止指令", detail: "第 3 行 left.stop()。", icon: "check" }],
              explanation: "纸面检查通过了这一项。成人仍需审核端口、速度、停止等条件。",
            },
            { label: "wait(500)", evidence: [{ label: "只多等半秒", detail: "第 3 行还是 wait()。", icon: "stop" }], explanation: "时间合计一秒，依然没有停止指令。" },
          ],
          discuss: "请搭档读任务卡，并用行号复核你的改法。",
          reference: {
            label: "A · 原稿",
            evidence: [
              { label: "第 1 行找到了", detail: "left.run(150) 告诉电机开始转。", icon: "forward" },
              { label: "第 2 行找到了", detail: "wait(500) 只等半秒。", icon: "note" },
              { label: "停止指令缺失", detail: "还得给电机写停止指令。", icon: "stop" },
            ],
            explanation: "停止指令找不到。这份纸面草稿应留在纸上，交给成人审查。",
          },
        },
        {
          kind: "activity",
          title: "用纸卡互相复核",
          task: "一人读任务「蜂鸣一次」，另一人检查次数。请换一张次数卡，让草稿符合任务。",
          fixed: "纸面审查。保留蜂鸣参数，搭档复核后还需要教师批准。",
          prediction: "照你准备换的卡，这份草稿会响几次？",
          guesses: ["一次", "两次"],
          controls: "修改重复次数",
          trials: [
            {
              label: "range(1)",
              evidence: [{ label: "嘀一次", detail: "第一轮后，循环结束。", icon: "check" }],
              explanation: "草稿只写一次，符合任务。还要确认声音效果。",
            },
            {
              label: "range(2)",
              evidence: [{ label: "嘀两次", detail: "第二轮后，循环结束。", icon: "sound" }],
              explanation: "草稿会响两次。请搭档指着任务卡再核对一次。",
            },
          ],
          discuss: "让搭档指出证据在哪个数字，再口头说一件仍要交给教师检查的事。",
          draft: "for i in range(2):\n    ev3.speaker.beep(500, 300)",
          comic: {
            image: "images/miwu/lesson-09-comic-task.webp",
            imageAlt: "米吴递过纸面草稿。原子小象在旁边看着桌上的检查单。",
            speech: "你能指出改动的证据吗？",
            audio: "audio/lesson9-comic-task.mp3",
          },
        },
        {
          kind: "code",
          title: "把检查点和代码连起来",
          task: "先指一指刚才看到的动作，再点卡片找对应的 Python。",
          cards: [
            { label: "开始、等待、停止", code: "left.run(150)\nwait(500)\nleft.stop()", note: "左轮三行片段。成人用真实 EV3 验证测试条件、端口、方向和滑行距离。" },
            { label: "点灯前先引入颜色", code: "from pybricks.parameters import Color\nev3.light.on(Color.GREEN)", note: "绿色灯的代码用到 Color，先查它从哪里导入。" },
          ],
        },
        {
          kind: "activity",
          title: "换一份声光草稿",
          task: "新任务：同一段信号发两次。草稿只在纸上看。把次数卡换好，检查会重复几次。",
          fixed: "只改次数。用教师准备的草稿或账号，个人资料留在本地。",
          prediction: "你换的卡会发几次？",
          guesses: ["1 次", "2 次", "4 次"],
          controls: "选 range 里的次数",
          trials: [
            { label: "range(1)", evidence: [{ label: "只有第一段", detail: "纸面计数 = 1。", icon: "note" }], explanation: "草稿只会发一次。拿任务卡再对一遍。" },
            {
              label: "range(2)",
              evidence: [
                { label: "发第一段", detail: "纸面计数 = 1。", icon: "note" },
                { label: "发第二段", detail: "纸面计数 = 2，循环结束。", icon: "check" },
              ],
              explanation: "草稿在第二段后结束。还要核对信号内容是否符合题意。",
            },
            { label: "range(4)", evidence: [{ label: "多发两段", detail: "纸面计数 = 4。", icon: "note" }], explanation: "草稿会发四次，超出了任务要求。" },
          ],
          discuss: "请说出你改的那一行，以及哪一项还需要用 EV3 核对。",
          draft: "for i in range(4):\n    ev3.speaker.beep(500, 300)",
        },
      ],
      observation: "能逐行指出草稿遗漏的停止指令，按新任务修正有限次数，并说明教师批准与实机验证的理由。AI 草稿每份都重审。",
      narration: {
        video: "video/lesson9-narration-v2.mp4",
        captions: "video/lesson9-narration-v2.zh.vtt",
        poster: "images/miwu/lesson-09-narration-v2.webp",
        chapters: [
          { stage: "导入", title: "小象拿来纸面草稿", start: 0 },
          { stage: "演示", title: "用清单找证据", start: 15 },
          { stage: "练习", title: "搭档先复核", start: 32.8 },
          { stage: "总结", title: "记下修改和待验证事项", start: 55.1 },
        ],
      },
    },
    objectives: {
      syntax: "AI辅助编程专题（无新语法，侧重应用与审查）",
      thinking: "人机协作思维（如何与AI有效沟通）",
      engineering: "审查AI代码的习惯",
      hardware: "综合运用（AI生成代码的测试与验证）"
    },
    hardwareList: ["1x EV3主机", "1x USB连接线", "1x 电脑", "教师管理的学校批准AI账号（可选）"],
    prerequisites: "第1-8课所有内容",
    timeline: [
      { stage: "导入", minutes: 5, focus: "建立AI是草稿助手的边界" },
      { stage: "认识AI", minutes: 10, focus: "能力、错误和隐私规则" },
      { stage: "示范", minutes: 10, focus: "提示词、错误草稿、人工审查与修改" },
      { stage: "练习", minutes: 12, focus: "使用教师账号完成纸面或受控AI审查" },
      { stage: "总结", minutes: 3, focus: "复述先审查、再低速验证" },
    ],
    commonMisconceptions: [
      { issue: "认为AI读过所有资料，所以答案一定正确", guidance: "展示一段端口错误或无限循环的AI草稿，让学生找错。" },
      { issue: "把个人信息写进提示词", guidance: "只描述机器人任务，不输入姓名、学校、照片、联系方式或账号信息。" },
    ],
    successCriteria: ["能用任务、硬件、步骤和限制组成提示词", "能在AI草稿中发现至少一处问题", "能说明为什么必须由教师批准后才能实机运行"],
    differentiation: {
      foundation: "在纸面上给提示词模板排序，并勾选明显错误。",
      standard: "审查教师提供的AI草稿并写出修改理由。",
      challenge: "使用教师管理的账号生成草稿，完成审查记录后再申请低速测试。",
    },
    safetyChecklist: ["只使用学校批准、由教师管理的AI账号和平台。", "不向AI输入姓名、学校、照片、联系方式、密码或其他个人信息。", "AI代码先纸面审查，再由教师确认端口、有限循环、停止命令和低速参数。"],
    realDeviceVerification: { status: "required", note: "AI输出每次都可能不同；每份代码都必须重新审查并单独完成实机安全验证。" },
    introScript: `这是小象拿来的巡逻车草稿。我找到起步的那一行了，可找了两遍，也没看见车在哪里停。请先别按运行。你能当我的检查员，在纸上找证据吗？`,
    demoScript: `如果请 AI 帮我写草稿，我会说清任务、硬件、步骤和安全限制。拿到草稿后，跟我圈出要导入的东西、端口、速度、循环次数和停止命令。少了哪一项？`,
    practiceScript: `先在老师给的纸面草稿上圈一处问题，告诉我为什么要改。拓展时只用老师管理的账号。不向AI输入姓名、学校、照片、联系方式、密码或其他个人信息。请搭档复核，再由大人批准并低速实机验证。`,
    summaryScript: `把你圈出的证据和改法记下来，再写一件得用真车核对的事。实验展要开门了，我给你留了一个展示位。你想让观众猜信号、看小车走路线，还是看机械臂表演？`,
    studentHandout: {
      taskGoal: "当我的草稿检查员，在纸上找出至少一处需要改的地方，用检查清单说出理由。",
      syntaxPoints: [
        {
          title: `AI是"草稿助手"`,
          description: "它帮你快速写出代码的框架，但你必须理解并检查每一行。",
          example: "你提问 → AI生成代码 → 你审查修改 → 机器人运行"
        },
        {
          title: "描述要具体",
          description: `和AI说话时，要说清楚"做什么"、"怎么做"、"有什么要求"。`,
          example: "请写一个Pybricks程序，让机器人..."
        },
        {
          title: "永远要审查",
          description: "AI也会犯错！下载运行前，必须对照审查清单检查代码。",
          example: "检查端口、检查安全速度、检查逻辑"
        }
      ],
      fillInBlanks: `（提示词模板）
我要完成：____________________
我的硬件和端口：____________________
机器人按这些步骤行动：1.________ 2.________ 3.________
安全限制：低速、有限次数、动作后停止，并只使用Pybricks EV3 MicroPython v2.0 API。

（隐私检查）
□ 没有输入姓名、学校、照片、联系方式、密码或其他个人信息。

（AI代码审查清单）
□ 版本检查：代码面向Pybricks EV3 MicroPython v2.0吗？
□ 模块检查：所有需要的模块都导入了吗？
□ 端口检查：电机和传感器端口与实物一致吗？
□ 边界检查：循环次数有限吗？运动速度和时间足够低吗？
□ 停止检查：持续转动后有明确的stop()吗？知道如何立即停止程序吗？
□ 逻辑检查：每一步都符合任务要求，并且我能解释吗？
□ 审批检查：同伴复核、老师批准后，才可以在地面安全区低速测试。`,
      activityTitle: "提示词与AI代码审查单",
      activityFormat: "checklist" as const,
      thinkingQuestions: [
        "AI生成的代码，我可以直接复制到机器人上运行吗？为什么？",
        "如果AI给我的代码有错误，我应该怎么做？",
        "在向AI描述任务时，为什么说\"描述得越清楚，代码越好\"？",
        "哪些信息只属于你自己，不能写进AI提示词？"
      ]
    },
    fullCode: `#!/usr/bin/env pybricks-micropython
from pybricks.hubs import EV3Brick
from pybricks.parameters import Color
from pybricks.tools import wait

# 任务：给原子小象发送两段声光信号（不使用电机）
# AI草稿曾漏掉Color导入，且没有写清等待时间。
# 下面是一份参考修订。由教师检查并批准后再下载。

ev3 = EV3Brick()
ev3.screen.clear()

ev3.light.on(Color.RED)
ev3.speaker.beep(300, 300)
ev3.screen.print("WAIT")
wait(500)

ev3.light.on(Color.GREEN)
ev3.speaker.beep(900, 300)
ev3.screen.print("OK")
wait(500)
ev3.light.off()

# --- AI代码审查清单 ---
# [✓] 不含个人信息
# [✓] 模块导入完整
# [✓] 不使用电机，没有持续运动和无限循环
# [✓] 每一行都能解释
# [ ] 仍需在EV3实机确认声音、灯光和屏幕效果`,
    diagramDescriptions: ["米吴和原子小象先在纸上检查草稿。检查或网页预览都不能代替真实 EV3 的安全验证。"],
    tags: ["AI", "人机协作", "代码审查"],
    hasAI: true,
    isAIFocus: true
  } satisfies Lesson;
