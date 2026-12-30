import { useState } from "react";
import { ArrowRight, Check, Copy, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import AudioPlayer from "@/components/AudioPlayer";
import LessonNarration from "@/components/LessonNarration";
import { lessons } from "@/data/lessons";
import { useLessonExperience } from "@/hooks/use-lesson-experience";

const guide = "https://github.com/shiabo1121/ev3-python-course/blob/main/docs/design/MAKING-OF.md";
const lesson = lessons[1];
const miwu = "同一个米吴，深蓝色上翘短发、蓝眼睛、青蓝色问号耳饰。蓝色短袖外套配黄色领口、袖边和口袋，白色长袖内搭、深色长裤、蓝白运动鞋。";
const elephant = "原子小象是悬浮的粉白色小伙伴，一条短鼻，两条长耳各有一颗红珠，额前和腹部有红色圆饰，两只椭圆小脚，没有手和手臂。";
const turnaround = "白底横幅，全身正面、侧面、背面等高并排，脚底对齐，三视图里的衣饰和比例保持一致。儿童科普漫画，清晰线稿，平涂色块，柔和阴影。画面中不加文字。";

function Prompt({ title, text }: { title: string; text: string }) {
  const [message, setMessage] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("已复制");
    } catch {
      setMessage("请选中上方文字复制");
    }
  }
  return (
    <details className="mt-4 rounded-xl bg-[#f3f6fb] px-4" onToggle={(event) => {
      if (!event.currentTarget.open) setMessage("");
    }}>
      <summary className="cursor-pointer py-3 font-bold">{title}</summary>
      <p className="select-text pb-3 text-sm leading-7">{text}</p>
      <div className="flex items-center gap-3 pb-3">
        <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#172444] px-4 text-sm font-bold text-white">
          {message === "已复制" ? <Check size={16} /> : <Copy size={16} />} 复制提示词
        </button>
        <span role="status" className="text-sm">{message}</span>
      </div>
    </details>
  );
}

export default function MakingOfPage() {
  const { experience, failed, retry } = useLessonExperience(lesson);
  const task = experience?.stages.find((stage) => "comic" in stage && stage.comic);
  const panels = [experience?.opening, task && "comic" in task ? task.comic : undefined];
  const scenes = [
    "左下方的原子小象隔着木板侧耳听，右下方的米吴指向桌上的白色 EV3。木板遮住灯，让孩子思考只靠耳朵能听出什么。不要画数字或答案。",
    "同一间回声站，稍微俯视。米吴从右边把两张空白参数卡推给读者，小象在左侧闭眼听。只画两张卡，EV3 留在桌面后方。",
  ];

  return (
    <div className="bg-[#fffaf0] pb-16 text-[#172444]">
      <header className="bg-[#172444] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-7 px-5 py-9 md:grid-cols-[1.1fr_1fr] md:px-10 md:py-14">
          <div>
            <p className="mb-4 text-sm font-bold tracking-widest text-amber-300">创作手记 / 第 2 课 · 回声站</p>
            <h1 className="text-3xl font-black leading-tight md:text-5xl">让米吴开口提问</h1>
            <p className="mt-5 max-w-md text-lg leading-8 text-slate-100">“声音更高，就一定响得更久吗？” 从这句台词出发，看看米吴和原子小象怎样走进一格有声漫画。</p>
            <div className="mt-5">
              {experience && <AudioPlayer src={experience.opening.audio} compact title="听米吴问这句话" />}
            </div>
          </div>
          <img src={lesson.image} alt={lesson.diagramDescriptions[0]} className="w-full rounded-2xl border-4 border-white/90" />
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-12 px-5 pt-10 md:px-10">
        <aside className="rounded-xl border-l-4 border-amber-400 bg-white p-5 leading-7">
          <h2 className="text-xl font-black">给孩子换个主角</h2>
          <p className="mt-2">孩子喜欢太空？一起画只小兔宇航员，让它请孩子给月球基地发暗号。保留声光实验，先改两句对白试试。请用原创或获授权的角色和声音。{" "}
            <a href={guide + "#给孩子换个主角"} target="_blank" rel="noopener noreferrer" className="font-bold text-blue-800 underline">看第 1 课改编示例</a>
          </p>
        </aside>
        <section>
          <h2 className="text-2xl font-black md:text-3xl">01 先画一张角色三视图</h2>
          <p className="mt-3 leading-7">在 ImageGen 中分别画出两个角色。选定造型后，把这两张图作为下一格的参考。每次只改场景、表情和动作。</p>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {[
              { name: "米吴", file: "miwu", description: miwu },
              { name: "原子小象", file: "elephant", description: elephant },
            ].map(({ name, file, description }) => (
              <article key={name} className="flex flex-col rounded-2xl border border-amber-200 bg-white p-5">
                <a href={`images/miwu/${file}-turnaround.png`} target="_blank" rel="noreferrer" aria-label={`查看${name}三视图原图`}>
                  <img className="aspect-[3/2] w-full object-contain" loading="lazy" src={`images/miwu/${file}-turnaround.png`} alt={`${name}的正面、侧面和背面`} />
                </a>
                <h3 className="mt-3 text-xl font-bold">{name}</h3>
                <p className="mt-2 flex-1 leading-7">{description}</p>
                <Prompt title={`${name}三视图提示词`} text={description + turnaround} />
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-black md:text-3xl">02 用两格漫画讲一个实验</h2>
          <p className="mt-3 leading-7">第一格让小象看不见灯，孩子得靠听觉猜。第四幕再把卡片交到孩子手上，请他们只换一个数字。点按对白，听听两次提问的区别。</p>
          {failed && <button type="button" className="my-4 underline" onClick={retry}>重新加载回声站漫画</button>}
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {panels.map((panel, i) => panel && (
              <article key={panel.image} className="overflow-hidden rounded-2xl border border-amber-200 bg-white">
                <img src={panel.image} alt={panel.imageAlt} className="aspect-[3/2] w-full object-contain" />
                <div className="p-5">
                  <h3 className="mb-3 text-lg font-bold">{i ? "任务格 · 把问题交给搭档" : "开场格 · 先让孩子猜"}</h3>
                  <AudioPlayer src={panel.audio} compact title={panel.speech} />
                  <Prompt title="查看这一格的提示词" text={`按两张三视图保持角色一致。3:2 横幅，暖色木质实验室，儿童科普漫画。${scenes[i]}上方留一个白底黑边气泡，尾巴指向米吴，简体中文只写「${panel.speech}」。`} />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-amber-200 bg-white p-5 sm:p-8">
          <h2 className="text-2xl font-black md:text-3xl">03 给米吴配音</h2>
          <div className="mt-4 grid items-start gap-6 lg:grid-cols-2">
            <div className="space-y-3 leading-7">
              <p>这套课使用 MiniMax 合成配音。先用一句话试音，听“更高”和“更久”是否容易分清。选好音色，再分别录两句对白和四段旁白。</p>
              <p>可以使用平台系统音色、用文字设计新音色，或使用获授权的复刻音色。下面的提示词用来设计新的实验搭档声音。</p>
              <Prompt title="查看音色设计提示词" text="普通话青年男声，清亮自然，像在实验桌边邀请搭档一起找线索。语速略慢，数字咬字清楚，疑问句尾轻轻上扬，留出思考停顿。" />
            </div>
            <div className="space-y-4">
              <AudioPlayer src={lesson.audio} title="试听第 2 课完整旁白" />
              <p className="text-sm leading-6 text-slate-700">先运行下面的命令，核对三份台词。预览在本地完成，无需密钥。正式合成可能产生费用。</p>
              <pre className="whitespace-pre-wrap break-words rounded-xl bg-[#172444] p-4 text-sm leading-7 text-amber-100">pnpm design:voice --dry-run{"\n"}pnpm generate:audio --lesson=2 --part=all --dry-run</pre>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-black md:text-3xl">04 让画面跟着声音走</h2>
          <p className="my-4 leading-7">把旁白分成四幕，按最终录音标出起点。第 2 课的演示从 19.70 秒开始，练习从 40.30 秒开始。打开下方播放器，试着从练习跳回演示。</p>
          {experience && <LessonNarration narration={experience.narration} title={lesson.title} watchNote="听听每一幕的第一句，再看字幕与动作是否对齐。" />}
          <div className="mt-6 flex flex-wrap gap-3 font-bold">
            <a className="inline-flex items-center gap-2 rounded-xl bg-amber-300 px-5 py-3" href={guide} target="_blank" rel="noreferrer">
              完整制作指南 <ExternalLink size={17} />
            </a>
            <Link className="inline-flex items-center gap-2 rounded-xl border border-amber-300 px-5 py-3" to="/lessons/2">去回声站做实验 <ArrowRight size={17} /></Link>
          </div>
        </section>
      </div>
    </div>
  );
}
