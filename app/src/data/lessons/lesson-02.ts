import type { Lesson } from "../lesson-schema";

export const lesson02 = {
    id: 2,
    title: "回声站的声音密码",
    subtitle: "参数 · 找到控制音高和长短的两个数字",
    duration: "35分钟",
    image: "images/miwu/lesson-02.webp",
    images: ["images/miwu/lesson-02.webp"],
    audio: "audio/lesson2-intro.mp3",
    experience: {
      opening: {
        title: "回声站看不见灯",
        speech: "声音更高，就一定响得更久吗？",
        intro: "小象看不见灯，只听得到嘀声。帮米吴找出声音密码里的线索。",
        imageAlt: "回声站里，原子小象在木挡板旁听声音。米吴在桌上的 EV3 旁提问。",
        image: "images/miwu/lesson-02-comic-opening.webp",
        audio: "audio/lesson2-comic-opening.mp3",
      },
      stages: [
        {
          kind: "sound",
          title: "换第一张数字卡",
          task: "先猜把第一张换成 784 会怎样。第二张 500 留在原位。",
          baseline: [523, 500],
          choices: [[784], []],
          discuss: "指给搭档看，哪张卡变了？哪一种声音变化是你听到的？",
        },
        {
          kind: "sound",
          title: "换第二张数字卡",
          task: "拿回同一组原声卡。先猜把第二张换成 900 会怎样。第一张 523 留在原位。",
          baseline: [523, 500],
          choices: [[], [900]],
          reference: { title: "刚才 · 换第一张卡", changed: [784, 500] },
          discuss: "对照两次：哪次只变了高低？哪次只变了长短？",
        },
        {
          kind: "sound",
          title: "给小象发暗号",
          task: "两人轮流。发信员先猜、换一张卡；接收员背过屏幕，听完说哪儿变了。",
          baseline: [587, 300],
          choices: [[784], [700]],
          comic: {
            image: "images/miwu/lesson-02-comic-task.webp",
            imageAlt: "米吴递来两张卡，原子小象闭着眼睛听。",
            speech: "怎样把这声嘀拉长，音高还一样？",
            audio: "audio/lesson2-comic-task.mp3",
          },
          goal: { duration: 700, success: "原来的音响得更久了。请接收员说说他听到的证据。", hint: "请接收员说出听到的变化。再换一张卡，试试保留原来的音。" },
          discuss: "换角色，再发一次。发信员说自己改了哪个数字，接收员说自己听到了什么。",
        },
        {
          kind: "code",
          title: "翻到卡片背面的 Python",
          task: "点一张卡片，看看刚才换的数字在 Python 里写在哪里。",
          cards: [
            { label: "第一张卡 · 频率", code: "ev3.speaker.beep(523, 500)\nev3.speaker.beep(784, 500)", note: "第一张是频率，单位是赫兹（Hz）。500 保持一样，所以响得一样久。" },
            { label: "第二张卡 · 时长", code: "ev3.speaker.beep(523, 500)\nev3.speaker.beep(523, 900)", note: "第二张是时长，单位是毫秒（ms）。1000 毫秒是 1 秒。" },
            { label: "给数字写上名字", code: "ev3.speaker.beep(frequency=523, duration=500)", note: "frequency 给频率，duration 给时长。写上名字后，这一声和 beep(523, 500) 一样。" },
          ],
        },
        {
          kind: "sound",
          title: "独立发出通行信号",
          task: "回声站只认得原来的音。声音必须响整整 1 秒，门才会开。先猜，再只换一张卡。",
          baseline: [659, 350],
          choices: [[880, 1000], [880, 1000]],
          goal: { duration: 1000, success: "通行信号完成。还是原来的音，响了整整 1 秒。", hint: "再对照一下要求。原来的音高和整整 1 秒，这两条都要满足。" },
          discuss: "向搭档解释：我保留了___，把___换成___，所以我听到了___。",
        },
      ],
      observation: "记录第一次预测、换卡是否需要提醒和搭档听到的原话。重点看孩子能否从 659、350 独立换成 659、1000，并指出哪个数字保持不变。课前用 EV3 核对舒适音量、音高、时长及连续蜂鸣节奏。",
      narration: {
        video: "video/lesson2-narration-v2.mp4",
        captions: "video/lesson2-narration-v2.zh.vtt",
        poster: "images/miwu/lesson-02-narration-v2.webp",
        chapters: [
          { stage: "导入", title: "小象侧耳找信号", start: 0 },
          { stage: "演示", title: "两次只换一张卡", start: 19.7 },
          { stage: "练习", title: "请搭档背屏听", start: 40.3 },
          { stage: "总结", title: "让样本车准备出发", start: 56.7 },
        ],
      },
    },
    objectives: {
      syntax: "理解并使用函数参数（位置参数/关键字参数）",
      thinking: "参数化思维——改变参数，改变行为",
      engineering: "注释习惯 + 参数说明",
      hardware: "控制扬声器发出不同音调和时长的声音"
    },
    hardwareList: ["1x EV3主机", "1x USB连接线", "1x 电脑"],
    prerequisites: "第1课内容（import, 变量赋值, 方法调用）",
    timeline: [
      { stage: "互动课件", minutes: 16, focus: "六幕比较音高与时长，和搭档发暗号，再换一组卡独立试" },
      { stage: "EV3 实践", minutes: 7, focus: "教师确认舒适音量，用实机核对两组参数和连续蜂鸣的节奏" },
      { stage: "旋律练习", minutes: 9, focus: "补全小星星的一小节，再一次只改一个数字，创作短旋律" },
      { stage: "总结", minutes: 3, focus: "用实验和搭档听到的声音说明哪个数字变了" },
    ],
    commonMisconceptions: [
      { issue: "把音高和响得久当成一件事", guidance: "回到两轮记录，指出两次各有哪张卡保持一样，再用同一音高的两声核对时长。" },
      { issue: "交换位置参数的顺序", guidance: "先读作“频率、时长”，再运行；不熟练时优先用关键字参数。" },
      { issue: "把短蜂鸣说成机器人说话", guidance: "明确beep只能改变蜂鸣的高低和长短，不能合成人声。" },
    ],
    successCriteria: ["能分别预测频率和时长改变后的效果", "能用位置参数补全至少一小节旋律", "能识别关键字参数中的名称和值"],
    differentiation: {
      foundation: "按频率表补全重复音符。",
      standard: "完成两句旋律并修改节奏。",
      challenge: "用关键字参数创作4个音符并写注释。",
    },
    safetyChecklist: ["先把EV3音量调到舒适水平，避免贴近扬声器聆听。", "本课不连接驱动电机，EV3主机保持平放。"],
    realDeviceVerification: { status: "required", note: "需实机确认频率、时长和连续蜂鸣的节奏表现。" },
    introScript: `实验搭档，你来了！在回声站，小象看不见我们的灯。我得告诉它，样本车准备出发了。你能帮我用嘀声编个密码吗？先猜猜，声音更高，就一定响得更久吗？`,
    demoScript: `听我放两组声音。第一组响得一样久，只比哪个音更高。第二组的音一样高，只比哪个响得更久。代码里，第一个数字是频率，单位是赫兹。第二个数字是时长，单位是毫秒。`,
    practiceScript: `请大人先试好舒服的音量。我们先用模板奏一小段《小星星》，再来编你的短密码。每次只改一个数字。请搭档闭眼猜，你改的是音高，还是时长？`,
    summaryScript: `把你听到的区别告诉我，我就知道怎么发出出发信号了。小象在起点等我们的样本车呢。可我在代码里填一个正数，车就一定会向前吗？`,
    studentHandout: {
      taskGoal: "帮我给回声站编一个声音密码。一次只改一个数字，让搭档听出音高或时长的变化。",
      syntaxPoints: [
        {
          title: "关键字参数 (Keyword Arguments)",
          description: "写法：函数名(参数名=值)。优点：顺序可以打乱，只要名字写对就行。",
          example: "beep(frequency=1000, duration=500)"
        },
        {
          title: "位置参数 (Positional Arguments)",
          description: "写法：函数名(值1, 值2)。优点：简洁。缺点：顺序绝对不能错！",
          example: "beep(1000, 500)"
        }
      ],
      fillInBlanks: `（简谱填空挑战代码——学生根据提示填写频率参数）
# 第一句: 一闪一闪亮晶晶 (1 1 5 5 | 6 6 5)
ev3.speaker.beep(523, 500)  # Do
ev3.speaker.beep(____, ____)  # Do
ev3.speaker.beep(784, 500)  # So
ev3.speaker.beep(____, ____)  # So
ev3.speaker.beep(____, ____)  # La
ev3.speaker.beep(880, 500)  # La
ev3.speaker.beep(784, 500)  # So`,
      thinkingQuestions: [
        "如果我们把beep(523, 500)改成beep(523, 1000)，听起来会有什么不同？为什么？",
        "beep(523, 500)和beep(frequency=523, duration=500)效果一样吗？你更喜欢哪种写法？"
      ]
    },
    fullCode: `#!/usr/bin/env pybricks-micropython
from pybricks.hubs import EV3Brick
from pybricks.tools import wait

ev3 = EV3Brick()

# --- 简谱对照表 ---
# Do(C5): 523, Re(D5): 587, Mi(E5): 659
# Fa(F5): 698, So(G5): 784, La(A5): 880, Si(B5): 988
# ------------------

# 第一句: 一闪一闪亮晶晶 (1 1 5 5 | 6 6 5)
ev3.speaker.beep(523, 500)  # Do
ev3.speaker.beep(523, 500)  # Do
ev3.speaker.beep(784, 500)  # So
ev3.speaker.beep(784, 500)  # So
ev3.speaker.beep(880, 500)  # La
ev3.speaker.beep(880, 500)  # La
ev3.speaker.beep(784, 1000) # So (拖长音)
wait(200)

# 第二句: 满天都是小星星 (4 4 3 3 | 2 2 1)
ev3.speaker.beep(698, 500)  # Fa
ev3.speaker.beep(698, 500)  # Fa
ev3.speaker.beep(659, 500)  # Mi
ev3.speaker.beep(659, 500)  # Mi
ev3.speaker.beep(587, 500)  # Re
ev3.speaker.beep(587, 500)  # Re
ev3.speaker.beep(523, 1000) # Do (拖长音)

# --- 挑战任务 ---
# 挑战1：尝试用关键字参数重写上面的代码
# 挑战2：修改 duration 参数，让机器人的歌声变慢或变快
# 挑战3：尝试用不同的频率组合，创作一句你自己的"机器人旋律"`,
    diagramDescriptions: ["米吴和原子小象在回声站比较两声蜂鸣。音高和时长以程序与实机听到的效果为准。"],
    tags: ["参数", "音乐", "函数参数"],
    hasAI: false
  } satisfies Lesson;
