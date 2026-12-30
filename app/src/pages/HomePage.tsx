import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import { lessons } from "@/data/lessons";

export default function HomePage() {
  return (
    <div className="bg-[#fffaf0]">
      <section className="relative isolate overflow-hidden bg-[#172444] text-white">
        <img
          src="images/miwu/hero.webp"
          alt="米吴和原子小象在实验台旁观察 EV3"
          className="absolute inset-0 h-full w-full object-cover object-[72%_48%] max-md:relative max-md:h-60 max-md:object-[85%_42%]"
          fetchPriority="high"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#172444] via-[#172444]/60 to-transparent to-[75%] max-md:hidden" />
        <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-7 md:px-10 md:py-24 lg:py-28">
          <div className="max-w-xl">
            <p className="mb-4 text-sm font-bold tracking-wide text-amber-200">EV3 · Python 亲子实验课</p>
            <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
              米吴科学冒险
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-slate-100 md:text-lg">
              “两条都写着 OK。第一步也一样吗？” 和米吴、原子小象一起，解开十个机器人实验里的谜题。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/lessons/1"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#ffcb57] px-5 py-3 font-bold text-[#172444] transition-colors hover:bg-amber-200"
              >
                开始第 1 课 <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/lessons"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/40 bg-[#172444]/70 px-5 py-3 font-bold transition-colors hover:bg-white/15"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" /> 查看课程目录
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-16" aria-labelledby="missions-title">
        <h2 id="missions-title" className="mb-6 text-2xl font-black text-[#172444] md:mb-8 md:text-4xl">实验任务</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              to={`/lessons/${lesson.id}`}
              className="group overflow-hidden rounded-2xl border border-[#e8dfcb] bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md"
            >
              <img
                src={lesson.image}
                alt=""
                width={960}
                height={640}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
              <div className="p-5">
                <div className="mb-2 flex items-center justify-between gap-2 text-sm text-slate-600">
                  <span className="font-bold text-[#785017]">第 {lesson.id} 课</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock3 className="h-4 w-4" aria-hidden="true" /> {lesson.duration}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#172444]">{lesson.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{lesson.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
