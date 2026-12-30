import { Link } from "react-router-dom";
import { lessons } from "@/data/lessons";
import { useLessonProgress } from "@/hooks/use-lesson-progress";
import {
  ArrowRight,
  Bot,
  Code,
  Cpu,
  Lightbulb,
  Music,
  Repeat,
  Settings,
  Shield,
  Sparkles,
  Target,
  Wrench,
  // Zap,
  Clock,
  CheckCircle2,
  Layers,
} from "lucide-react";

const featureIcons = [
  Bot, Code, Cpu, Music, Target, Settings, Wrench, Repeat, Shield, Sparkles,
];

const tagColors: Record<string, string> = {
  "入门": "bg-green-100 text-green-700",
  "基础语法": "bg-blue-100 text-blue-700",
  "主机控制": "bg-cyan-100 text-cyan-700",
  "参数": "bg-yellow-100 text-yellow-700",
  "音乐": "bg-pink-100 text-pink-700",
  "函数参数": "bg-orange-100 text-orange-700",
  "电机控制": "bg-red-100 text-red-700",
  "正负数": "bg-teal-100 text-teal-700",
  "运动控制": "bg-indigo-100 text-indigo-700",
  "转向": "bg-violet-100 text-violet-700",
  "差速控制": "bg-fuchsia-100 text-fuchsia-700",
  "分解问题": "bg-rose-100 text-rose-700",
  "循环": "bg-emerald-100 text-emerald-700",
  "for循环": "bg-lime-100 text-lime-700",
  "range": "bg-amber-100 text-amber-700",
  "机械臂": "bg-sky-100 text-sky-700",
  "精确控制": "bg-purple-100 text-purple-700",
  "安全": "bg-red-100 text-red-700",
  "函数": "bg-blue-100 text-blue-700",
  "def": "bg-green-100 text-green-700",
  "模块化": "bg-orange-100 text-orange-700",
  "随机数": "bg-pink-100 text-pink-700",
  "条件判断": "bg-yellow-100 text-yellow-700",
  "if-else": "bg-cyan-100 text-cyan-700",
  "AI": "bg-purple-100 text-purple-700",
  "人机协作": "bg-indigo-100 text-indigo-700",
  "代码审查": "bg-rose-100 text-rose-700",
  "综合": "bg-amber-100 text-amber-700",
  "项目": "bg-emerald-100 text-emerald-700",
  "创意": "bg-pink-100 text-pink-700",
  "挑战": "bg-orange-100 text-orange-700",
};

export default function LessonListPage() {
  const { completedCount, isLessonComplete } = useLessonProgress();
  const progressPercent = Math.round((completedCount / lessons.length) * 100);

  return (
    <div className="min-h-screen bg-[#fffaf0]">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
              <Layers className="w-5 h-5 text-amber-900" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">课程目录</h1>
              <p className="text-sm text-gray-500 mt-0.5">
                和米吴、原子小象从秘密信号开始，一站一站做实验。
              </p>
            </div>
          </div>
          <div className="mt-5 max-w-xl" aria-label={`已完成 ${completedCount} / ${lessons.length} 节课程`}>
            <div className="mb-2 flex items-center justify-between text-xs text-gray-500">
              <span>我的学习进度</span>
              <span className="font-semibold text-blue-600">{completedCount}/{lessons.length} · {progressPercent}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-gray-100">
              <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Lesson List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-4">
          {lessons.map((lesson, index) => {
            const Icon = featureIcons[index] || Bot;
            const isAIFocus = lesson.isAIFocus;
            const isComplete = isLessonComplete(lesson.id);

            return (
              <Link
                key={lesson.id}
                to={`/lessons/${lesson.id}`}
                aria-label={`第${lesson.id}课：${lesson.title}${isComplete ? "，已完成" : ""}`}
                className={`group flex flex-col md:flex-row bg-white rounded-2xl border shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden ${
                  isAIFocus
                    ? "border-purple-200 hover:border-purple-300"
                    : "border-gray-100 hover:border-blue-200"
                }`}
              >
                {/* Image */}
                <div className="md:w-64 lg:w-72 h-44 md:h-auto flex-shrink-0 relative overflow-hidden">
                  <img
                    src={lesson.image}
                    alt={lesson.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 md:bg-gradient-to-l" />
                  <div className="absolute top-3 left-3">
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                        isAIFocus
                          ? "bg-purple-500 text-white"
                          : "bg-blue-500 text-white"
                      }`}
                    >
                      第{lesson.id}课
                    </span>
                  </div>
                  {isComplete && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      已完成
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 p-5 md:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start gap-3 mb-2">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          isAIFocus
                            ? "bg-purple-100 text-purple-600"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors text-lg">
                          {lesson.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-0.5">{lesson.subtitle}</p>
                      </div>
                    </div>

                    {/* Objectives preview */}
                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Code className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                        <span className="truncate">{lesson.objectives.syntax}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                        <span className="truncate">{lesson.objectives.thinking}</span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {lesson.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                            tagColors[tag] || "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50">
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {lesson.duration}
                      </span>
                      {lesson.hasAI && (
                        <span className="text-xs text-purple-500 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          含AI内容
                        </span>
                      )}
                    </div>
                    <span className="text-sm text-blue-500 font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      查看详情
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Progress indicator */}
        <div className="mt-10 bg-white rounded-2xl border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-4">学习路径</h3>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-100" />
            {lessons.map((lesson) => (
              <div key={lesson.id} className="relative flex items-start gap-4 mb-4 last:mb-0">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold z-10 flex-shrink-0 ${
                    isLessonComplete(lesson.id)
                      ? "bg-emerald-500 text-white"
                      : lesson.isAIFocus
                        ? "bg-purple-500 text-white"
                        : "bg-blue-500 text-white"
                  }`}
                >
                  {isLessonComplete(lesson.id) ? <CheckCircle2 className="h-4 w-4" /> : lesson.id}
                </div>
                <div className="pt-1">
                  <span className="text-sm font-medium text-gray-700">{lesson.title}</span>
                  <span className="text-xs text-gray-400 ml-2">{lesson.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
