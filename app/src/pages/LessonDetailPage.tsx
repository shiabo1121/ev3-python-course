import ReadAloud from "@/components/ReadAloud";
import { stopReading } from "@/components/reading";
import { useParams, Link, useNavigate } from "react-router-dom";
import { lessons } from "@/data/lessons";
import AudioPlayer from "@/components/AudioPlayer";
import CodeBlock from "@/components/CodeBlock";
import LessonNarration from "@/components/LessonNarration";
import LessonSlides from "@/components/LessonSlides";
import LessonOneNarration from "@/components/LessonOneNarration";
import LessonOneSlides from "@/components/LessonOneSlides";
import { useLessonExperience } from "@/hooks/use-lesson-experience";
import { useLessonProgress } from "@/hooks/use-lesson-progress";
import NotFoundPage from "@/pages/NotFoundPage";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  CheckCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code,
  Cpu,
  Download,
  Lightbulb,
  ClipboardCheck,
  MessageCircle,
  Pencil,
  Printer,
  Settings,
  Shield,
  Sparkles,
  Target,
  Users,
  Volume2,
  Wrench,
} from "lucide-react";

export default function LessonDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { completedCount, isLessonComplete, toggleLesson } = useLessonProgress();
  const lessonId = id && /^\d+$/.test(id) ? Number(id) : Number.NaN;
  const lesson = lessons.find((l) => l.id === lessonId);
  const { experience, loading, failed, retry } = useLessonExperience(lesson);

  if (!lesson) {
    return <NotFoundPage title="课程未找到" description="这个课程编号不存在，请返回目录选择第 1–10 课。" />;
  }

  const prevLesson = lessons.find((l) => l.id === lesson.id - 1);
  const nextLesson = lessons.find((l) => l.id === lesson.id + 1);
  const isComplete = isLessonComplete(lesson.id);
  const isFirstLesson = lesson.id === 1;
  const activityFormat = lesson.studentHandout.activityFormat ?? "code";

  const objectiveCards = [
    {
      icon: Code,
      label: "Python语法",
      content: lesson.objectives.syntax,
      color: "bg-blue-50 border-blue-100 text-blue-700",
      iconBg: "bg-blue-100",
    },
    {
      icon: Lightbulb,
      label: "编程思想",
      content: lesson.objectives.thinking,
      color: "bg-amber-50 border-amber-100 text-amber-700",
      iconBg: "bg-amber-100",
    },
    {
      icon: Shield,
      label: "软件工程",
      content: lesson.objectives.engineering,
      color: "bg-green-50 border-green-100 text-green-700",
      iconBg: "bg-green-100",
    },
    {
      icon: Cpu,
      label: "机器人硬件",
      content: lesson.objectives.hardware,
      color: "bg-orange-50 border-orange-100 text-orange-700",
      iconBg: "bg-orange-100",
    },
  ];

  const audioPlayer = lesson.audio
    ? <AudioPlayer src={lesson.audio} title={`听讲解 · ${lesson.title}`} />
    : <ReadAloud label="朗读完整讲解" text={[lesson.introScript, lesson.demoScript, lesson.practiceScript, lesson.summaryScript].join("\n")} />;
  const progressActions = (
    <section className="print-hide mb-8 flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-semibold text-gray-900">学习进度：已完成 {completedCount}/{lessons.length} 课</p>
        <p className="mt-0.5 text-xs text-gray-500">学完本课后标记完成，进度会保存在这台设备上。</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-blue-300 hover:text-blue-600"
        >
          <Printer className="h-4 w-4" />
          打印讲义
        </button>
        <button
          type="button"
          onClick={() => toggleLesson(lesson.id)}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors ${
            isComplete ? "bg-emerald-600 hover:bg-emerald-700" : "bg-blue-600 hover:bg-blue-700"
          }`}
          aria-pressed={isComplete}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isComplete ? "已完成本课" : "标记为已完成"}
        </button>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-[#fffaf0]">
      <header className="print-hide mx-auto max-w-6xl px-4 pb-4 pt-5 sm:px-6 lg:px-8">
        <Link to="/lessons" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#172444]">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> 课程目录
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
          <h1 className="text-3xl font-black tracking-tight text-[#172444] md:text-4xl">{lesson.title}</h1>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-950">
            第{lesson.id}课 <Clock className="ml-1 h-3.5 w-3.5" aria-hidden="true" /> {lesson.duration}
          </span>
          {lesson.hasAI && (
            <span className="rounded-full bg-purple-100 px-3 py-1 text-sm font-semibold text-purple-900">
              {lesson.isAIFocus ? "AI专题课" : "含AI内容"}
            </span>
          )}
        </div>
      </header>

      <div key={lesson.id} className="mx-auto max-w-6xl px-4 pb-8 pt-2 sm:px-6 lg:px-8">
        <header className="mb-8 hidden border-b-2 border-gray-900 pb-4 print:block">
          <p className="text-sm text-gray-500">机器人实验室 · 第{lesson.id}课</p>
          <h1 className="mt-1 text-3xl font-bold text-gray-950">{lesson.title}</h1>
          <p className="mt-1 text-gray-600">{lesson.subtitle} · {lesson.duration}</p>
        </header>

        {isFirstLesson && <LessonOneSlides />}
        {experience && <LessonSlides experience={experience} />}
        {loading && <p role="status" className="print-hide mb-4 rounded-2xl border border-amber-200 bg-white p-5 text-slate-700">正在加载互动课件…</p>}
        {failed && (
          <div className="print-hide mb-4 flex flex-wrap items-center gap-3 rounded-2xl border border-amber-200 bg-white p-5">
            <p role="status" className="text-slate-700">互动课件暂时无法加载。</p>
            <button type="button" className="min-h-11 rounded-xl bg-[#172444] px-4 font-bold text-white" onClick={retry}>重新加载课件</button>
          </div>
        )}
        <section className="hidden print:block" aria-label={isFirstLesson ? "亲子实验任务" : "纸面实验任务"}>
          <h2 className="text-xl font-bold text-[#172444]">亲子实验任务</h2>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-800 md:text-lg">
            {lesson.studentHandout.taskGoal}
          </p>
        </section>

        {isFirstLesson && <LessonOneNarration />}
        {experience && (
          <LessonNarration
            narration={experience.narration}
            lesson={lesson}
            watchNote="演示会讲出观察结果。做完预测和比较，再选一幕看。"
          />
        )}

        {isFirstLesson ? (
          <details className="print-hide group mb-8 rounded-2xl border border-amber-200 bg-white" onToggle={(event) => {
            if (!event.currentTarget.open) {
              stopReading();
              event.currentTarget.querySelector("audio")?.pause();
            }
          }}>
            <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-[#172444] hover:bg-amber-50 [&::-webkit-details-marker]:hidden">
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              讲解和任务资料
              <ChevronDown className="ml-auto h-4 w-4 shrink-0 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="space-y-4 px-4 pb-4">
              <p className="text-sm leading-relaxed text-slate-700">完整讲解会揭晓两条信号的顺序，适合在第 3 幕换卡后阅读。</p>
              {audioPlayer}
              <div className="flex flex-wrap gap-2">
                {[
                  { file: "task-card.pdf", label: "下载 A4 任务卡" },
                  { file: "signal-a.py", label: "下载 A 版程序" },
                  { file: "signal-b.py", label: "下载 B 版程序" },
                ].map(({ file, label }) => (
                  <a key={file} href={`pilot/${file}`} download className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-amber-200 bg-white px-3 text-sm font-semibold text-[#172444] hover:border-amber-500">
                    <Download className="h-4 w-4" aria-hidden="true" /> {label}
                  </a>
                ))}
              </div>
              <div>
                <h2 className="mb-2 text-base font-bold text-[#172444]">完整代码 · A 版</h2>
                <CodeBlock code={lesson.fullCode} filename="lesson1.py" simulatable />
              </div>
            </div>
          </details>
        ) : (
          <details className="print-hide group mb-8 rounded-2xl border border-amber-200 bg-white" onToggle={(event) => {
            if (!event.currentTarget.open) {
              stopReading();
              event.currentTarget.querySelector("audio")?.pause();
            }
          }}>
            <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-[#172444] hover:bg-amber-50 [&::-webkit-details-marker]:hidden">
              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              讲解和任务资料
              <ChevronDown className="ml-auto h-4 w-4 shrink-0 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="space-y-4 px-4 pb-4">
              <p className="text-sm text-slate-700">动手比较后可以读下面的教师旁白稿。运行参考程序前，请教师核对端口、参数和安全条件。</p>
              {audioPlayer}
              <a className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-amber-200 bg-white px-3 text-sm font-semibold text-[#172444] hover:border-amber-500"
                href={`data:text/x-python;charset=utf-8,${encodeURIComponent(lesson.fullCode)}`} download={`lesson${lesson.id}.py`}>
                <Download className="h-4 w-4" aria-hidden="true" /> 下载参考程序
              </a>
            </div>
          </details>
        )}

        {progressActions}

        {/* Student Handout */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-green-600" />
            学生讲义
          </h2>

          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            {/* Syntax Points */}
            <div className="p-5 border-b border-gray-50">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Code className="w-4 h-4 text-blue-600" />
                Python语法点
              </h3>
              <div className="space-y-3">
                {lesson.studentHandout.syntaxPoints.map((point, i) => (
                  <div key={i} className="bg-gray-50 rounded-xl p-4">
                    <h4 className="font-semibold text-gray-800 text-sm mb-1">{point.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">{point.description}</p>
                    <CodeBlock code={point.example} filename="示例" />
                  </div>
                ))}
              </div>
            </div>

            {/* Handout activity */}
            <div className="p-5 border-b border-gray-50">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                {activityFormat === "code" ? (
                  <Pencil className="w-4 h-4 text-amber-600" />
                ) : (
                  <ClipboardCheck className="w-4 h-4 text-amber-600" />
                )}
                {lesson.studentHandout.activityTitle ?? "填空挑战"}
              </h3>
              <p className="print-hide mb-3 text-sm leading-relaxed text-slate-700">{lesson.studentHandout.taskGoal}</p>
              {activityFormat === "code" ? (
                <CodeBlock
                  code={lesson.studentHandout.fillInBlanks}
                  filename={lesson.studentHandout.activityFilename ?? "填空练习.py"}
                />
              ) : (
                <div className="print-break-inside-avoid rounded-xl border border-amber-100 bg-amber-50/60 p-5">
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-gray-700">{lesson.studentHandout.fillInBlanks}</pre>
                </div>
              )}
            </div>

            {/* Thinking Questions */}
            <div className="p-5">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                想一想
              </h3>
              <div className="space-y-2">
                {lesson.studentHandout.thinkingQuestions.map((q, i) => (
                  <div key={i} className="flex items-start gap-3 bg-amber-50 rounded-xl p-4">
                    <span className="w-6 h-6 bg-amber-200 text-amber-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </span>
                    <p className="text-sm text-gray-700 leading-relaxed">{q}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Full Code */}
        <section className={isFirstLesson ? "mb-10 hidden print:block" : "mb-10"}>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Code className="w-5 h-5 text-blue-600" />
            {isFirstLesson ? "完整代码 · A 版" : "完整代码"}
          </h2>
          <CodeBlock code={lesson.fullCode} filename={`lesson${lesson.id}.py`} simulatable={[2, 3, 6, 9].includes(lesson.id)} />
        </section>

        {/* Objectives */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-600" />
            核心目标
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {objectiveCards.map((card) => (
              <div
                key={card.label}
                className={`${card.color} border rounded-xl p-4`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <div className={`w-7 h-7 ${card.iconBg} rounded-lg flex items-center justify-center`}>
                    <card.icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-semibold text-sm">{card.label}</span>
                </div>
                <p className="text-sm opacity-90 leading-relaxed">{card.content}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Hardware & Prerequisites */}
        <section className="mb-10 bg-white rounded-2xl border border-gray-100 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Settings className="w-4 h-4 text-blue-600" />
                所需硬件
              </h3>
              <ul className="space-y-1.5">
                {lesson.hardwareList.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-600" />
                前置知识
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{lesson.prerequisites}</p>
            </div>
          </div>
        </section>

        <section className="print-hide mb-10" aria-labelledby="narration-title">
          <h2 id="narration-title" className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-blue-600" />
            教师旁白稿
          </h2>

          <div className="space-y-4">
            {/* Intro */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-5 py-3 border-b border-blue-100">
                <h3 className="font-bold text-blue-800 text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  导入
                </h3>
              </div>
              <div className="p-5">
                <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
                  {lesson.introScript}
                </div>
              </div>
            </div>

            {/* Demo */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-5 py-3 border-b border-green-100">
                <h3 className="font-bold text-green-800 text-sm flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  演示
                </h3>
              </div>
              <div className="p-5">
                <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
                  {lesson.demoScript}
                </div>
              </div>
            </div>

            {/* Practice */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 px-5 py-3 border-b border-amber-100">
                <h3 className="font-bold text-amber-800 text-sm flex items-center gap-2">
                  <Pencil className="w-4 h-4" />
                  练习
                </h3>
              </div>
              <div className="p-5">
                <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
                  {lesson.practiceScript}
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 px-5 py-3 border-b border-purple-100">
                <h3 className="font-bold text-purple-800 text-sm flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  总结
                </h3>
              </div>
              <div className="p-5">
                <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
                  {lesson.summaryScript}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Teacher preparation and safety */}
        <section className="print-hide mb-10" aria-labelledby="teacher-preparation-title">
          <h2 id="teacher-preparation-title" className="mb-4 flex items-center gap-2 text-xl font-bold text-gray-900">
            <Shield className="h-5 w-5 text-emerald-600" />
            教师备课与安全
          </h2>

          {experience && (
            <article className="mb-4 rounded-2xl border border-blue-100 bg-blue-50 p-5">
              <h3 className="mb-2 font-bold text-[#172444]">互动课件观察点</h3>
              <p className="text-sm leading-relaxed text-slate-700">{experience.observation}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">记下孩子第一次预测、改卡时是否需要提醒，以及他解释结果时用的原话。注明使用的是网页、纸卡还是 EV3。</p>
            </article>
          )}
          <div className="grid gap-4 lg:grid-cols-2">
            <article className="rounded-2xl border border-gray-100 bg-white p-5">
              <h3 className="mb-3 flex items-center gap-2 font-bold text-gray-900">
                <Clock className="h-4 w-4 text-blue-600" />
                课时安排
              </h3>
              <ol className="space-y-3">
                {lesson.timeline.map((item) => (
                  <li key={item.stage} className="flex gap-3 text-sm">
                    <span className="flex h-7 min-w-14 items-center justify-center rounded-full bg-blue-50 px-2 text-xs font-semibold text-blue-700">
                      {item.minutes}分钟
                    </span>
                    <div>
                      <p className="font-semibold text-gray-800">{item.stage}</p>
                      <p className="mt-0.5 leading-relaxed text-gray-600">{item.focus}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>

            <article className="rounded-2xl border border-amber-100 bg-amber-50/40 p-5">
              <h3 className="mb-3 flex items-center gap-2 font-bold text-amber-900">
                <Lightbulb className="h-4 w-4" />
                常见易错点
              </h3>
              <ul className="space-y-3">
                {lesson.commonMisconceptions.map((item) => (
                  <li key={item.issue} className="rounded-xl bg-white/80 p-3 text-sm">
                    <p className="font-semibold text-gray-800">{item.issue}</p>
                    <p className="mt-1 leading-relaxed text-gray-600">引导：{item.guidance}</p>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5">
              <h3 className="mb-3 flex items-center gap-2 font-bold text-emerald-900">
                <CheckCircle2 className="h-4 w-4" />
                本课达成标准
              </h3>
              <ul className="space-y-2">
                {lesson.successCriteria.map((criterion) => (
                  <li key={criterion} className="flex items-start gap-2 text-sm leading-relaxed text-gray-700">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    {criterion}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-purple-100 bg-purple-50/40 p-5">
              <h3 className="mb-3 flex items-center gap-2 font-bold text-purple-900">
                <Users className="h-4 w-4" />
                分层任务
              </h3>
              <dl className="space-y-3 text-sm">
                {[
                  ["基础支持", lesson.differentiation.foundation],
                  ["标准任务", lesson.differentiation.standard],
                  ["拓展挑战", lesson.differentiation.challenge],
                ].map(([label, content]) => (
                  <div key={label} className="rounded-xl bg-white/80 p-3">
                    <dt className="font-semibold text-gray-800">{label}</dt>
                    <dd className="mt-1 leading-relaxed text-gray-600">{content}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </div>

          <article className="mt-4 rounded-2xl border-2 border-rose-200 bg-rose-50 p-5">
            <h3 className="mb-3 flex items-center gap-2 font-bold text-rose-900">
              <Shield className="h-4 w-4" />
              运行前安全清单
            </h3>
            <ul className="grid gap-2 md:grid-cols-2">
              {lesson.safetyChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2 rounded-xl bg-white/80 p-3 text-sm leading-relaxed text-gray-700">
                  <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-rose-200 bg-white p-4">
              <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" />
              <div>
                <p className="text-sm font-bold text-rose-900">
                  {lesson.realDeviceVerification.status === "verified" ? "已记录实机验证" : "仍需真实EV3验证"}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-gray-700">{lesson.realDeviceVerification.note}</p>
              </div>
            </div>
          </article>
        </section>

        {/* Diagrams */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Bot className="w-5 h-5 text-blue-600" />
            实验配图
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lesson.images.map((img, i) => (
              <figure key={img} className="print-break-inside-avoid bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <img src={img} alt={`${lesson.title} 课程配图 ${i + 1}`} className="w-full h-48 object-contain" loading="lazy" />
              </figure>
            ))}
          </div>
          <ol className="mt-4 grid gap-3 md:grid-cols-2">
            {lesson.diagramDescriptions.map((description, index) => (
              <li key={description} className="print-break-inside-avoid flex gap-3 rounded-xl border border-gray-100 bg-white p-4 text-sm leading-relaxed text-gray-600">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">{index + 1}</span>
                {description}
              </li>
            ))}
          </ol>
        </section>

        {/* Navigation */}
        <section className="print-hide mb-10">
          <div className="flex items-center justify-between gap-4">
            {prevLesson ? (
              <button
                type="button"
                onClick={() => navigate(`/lessons/${prevLesson.id}`)}
                className="flex items-center gap-2 bg-white border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-600 px-5 py-3 rounded-xl transition-all shadow-sm hover:shadow"
              >
                <ArrowLeft className="w-4 h-4" />
                <div className="text-left">
                  <div className="text-[10px] text-gray-400">上一课</div>
                  <div className="text-sm font-medium">{prevLesson.title}</div>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextLesson ? (
              <button
                type="button"
                onClick={() => navigate(`/lessons/${nextLesson.id}`)}
                className="flex items-center gap-2 bg-white border border-gray-200 hover:border-blue-300 text-gray-700 hover:text-blue-600 px-5 py-3 rounded-xl transition-all shadow-sm hover:shadow"
              >
                <div className="text-right">
                  <div className="text-[10px] text-gray-400">下一课</div>
                  <div className="text-sm font-medium">{nextLesson.title}</div>
                </div>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
