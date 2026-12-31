import { phases, number, mediaList } from "./model.mjs";

const esc = s => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;").replaceAll("'", "&#39;");

export function teacher(course) {
  const lines = ["# " + course.title, course.audience, "全课目标　" + course.goal, "结课任务　" + course.finalTask];
  course.lessons.forEach((l, i) => {
    lines.push("## 第 " + (i + 1) + " 课 · " + l.title + "（" + l.minutes + " 分钟）",
      "目标　" + l.goal, "先备检查　" + l.prerequisite, "材料　" + l.materials.join("、"), "注意　" + l.safety);
    lines.push("开场对白　" + l.panels[0].line, "任务对白　" + l.panels[1].line);
    let t = 0;
    l.stages.forEach((s, k) => {
      lines.push("### " + t + "–" + (t + s.minutes) + " 分钟 · " + phases[k],
        "带课人　" + s.teacher, "孩子　" + s.student, "观察什么　" + s.evidence, "旁白　" + s.script);
      t += s.minutes;
    });
    lines.push("### 理解检查", l.check.question, l.check.options.join("　/　"),
      "提示　" + l.check.hint, "答案　" + l.check.answer + "。" + l.check.why,
      "常见误解　" + l.misconception, "再试一步　" + l.repair, "### 选择难度",
      "有帮助　" + l.levels.support, "独立完成　" + l.levels.core, "挑战　" + l.levels.stretch,
      "### 换个情境", l.transfer, "参考思路　" + l.solution, "### 达成证据",
      l.criteria.map(c => "- [ ] " + c).join("\n"),
      "试教记录　孩子独立做到了什么？哪一步需要提示？下次只改什么？");
  });
  return lines.join("\n\n") + "\n";
}

export function production(course) {
  return JSON.stringify({
    title: course.title, style: course.style, voice: course.voice,
    lessons: course.lessons.map((l, i) => ({
      directory: "media/" + number(i + 1), title: l.title, files: mediaList(l),
    })),
  }, null, 2) + "\n";
}

const css = `
*{box-sizing:border-box}body{margin:0;font:17px/1.75 system-ui,sans-serif;color:#153043;background:#faf7ee;overflow-wrap:anywhere}
header{background:#123144;color:#fff;padding:28px 0 32px;border-bottom:5px solid #efb861}
main,header>div{margin:auto;width:min(92%,900px)}h1,h2,h3{line-height:1.35;margin:0 0 .6em}h1{font-size:clamp(26px,4vw,38px)}
h2{font-size:25px}h3{font-size:19px}p{margin:.5em 0}small{font-size:14px}header small{color:#ffda97;letter-spacing:.1em}
nav{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}a{color:inherit;text-underline-offset:4px}nav a,button{border:1px solid #457379;border-radius:10px;padding:9px 15px;font:inherit;cursor:pointer}nav a{border-color:#7ea3a7;text-decoration:none}
a:focus-visible,button:focus-visible{outline:3px solid #df8736;outline-offset:3px}
article{background:white;border:1px solid #dddace;padding:clamp(16px,4vw,36px);margin:26px 0;border-radius:18px}
.chip{color:#17625c;font-weight:bold;font-size:15px}section{margin:20px 0;padding:18px;border-radius:14px;background:#eef6f3}
section span{font-size:21px;font-weight:650}#print{margin:20px 0 0}.question{font-weight:650;margin-top:14px;white-space:pre-line}img,video{width:100%;border-radius:10px}audio{width:100%;max-width:360px;display:block;margin-top:12px}
button{background:#fff;color:#123144;margin:4px 8px 4px 0;min-height:46px}button[aria-pressed=true]{background:#135754;color:white}
output{display:block;margin-top:12px;font-weight:bold}details{padding:12px 0}summary{cursor:pointer;color:#155d57;font-weight:bold}
.task{background:#fff2d8}.blank{height:100px;background:repeating-linear-gradient(transparent 0 31px,#bfc4be 31px 32px)}footer{padding-bottom:32px}
@media print{@page{size:A4;margin:16mm}body{background:white;color:black;font-size:12pt;line-height:1.55}main{width:100%}header,footer,button,output,details,audio,video,summary,img,.screen{display:none}article{margin:0;border:none;padding:0;break-after:page}article:last-of-type{break-after:auto}section{padding:10px 14px;margin:12px 0;border:1px solid #aaa;break-inside:avoid}section span{font-size:14pt}.blank{height:125px;border-bottom:1px solid #aaa;break-inside:avoid}}
`;
const js = `
for (const group of document.querySelectorAll('[data-quiz]')) {
  group.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    for (const item of group.querySelectorAll('button')) item.setAttribute('aria-pressed', String(item===button));
    group.querySelector('output').textContent = button.dataset.feedback;
  });
}
document.addEventListener('play',event=>{
  for(const media of document.querySelectorAll('audio,video')) if(media!==event.target)media.pause();
},true);
document.querySelector('#print').addEventListener('click',()=>window.print());
`;

// All author input is plain text. Only fixed, relative asset names are rendered.
export function page(course, available) {
  const lessons = course.lessons.map((l,i) => {
    const id = number(i+1);
    const url = file => "../media/" + id + "/" + file;
    const has = file => available.has(id + "/" + file);
    const audio = (file, title) => has(file) ? `<audio controls preload="none" aria-label="${title}" src="${url(file)}"></audio>` : "";
    const panel = (p,n) => {
      const stem=n?"task":"opening";
      const image=has(stem+".webp") ? `<img src="${url(stem+".webp")}" alt="${esc(p.alt)}">` : "";
      return `<section class="${n?"task":"intro"}">${image}<span>${esc(p.line)}</span>${audio(stem+".mp3",n?"任务对白":"开场对白")}</section>`;
    };
    const quiz=l.check;
    const options=quiz.options.map(o=>`<button type="button" aria-pressed="false" data-feedback="${esc(o===quiz.answer?"答对了。"+quiz.why:"再想想。"+quiz.hint)}">${esc(o)}</button>`).join("");
    const movie=has("lesson.mp4") && has("lesson.zh.vtt") ? `<video controls preload="none" src="${url("lesson.mp4")}"><track kind="captions" src="${url("lesson.zh.vtt")}" srclang="zh" label="中文" default></video>` : "";
    return `<article id="lesson-${id}"><p class="chip">${esc(course.title)}　/　第 ${i+1} 课 · ${l.minutes} 分钟</p>
    <h2>${esc(l.title)}</h2><p>${esc(l.goal)}</p><p><small>准备　${esc(l.materials.join("、"))}。 ${esc(l.safety)}</small></p>
    ${panel(l.panels[0],0)}
    <h3>一起试一试</h3><p class="question">${esc(quiz.question)}</p><ol>${l.stages.map(s=>"<li>"+esc(s.student)+"</li>").join("")}</ol>
    <section data-quiz><h3>说说你的选择</h3>${options}
    <div class="screen"><output aria-live="polite">先选一项，再看看提示。</output></div>
    <p class="print">可选　${quiz.options.map(esc).join("　/　")}</p></section>
    ${panel(l.panels[1],1)}
    <h3>换个情境</h3><p>${esc(l.transfer)}</p><p>我的想法和证据</p><div class="blank"></div>
    <details><summary>完成后听讲解或读讲稿</summary>${audio("intro.mp3","完整旁白")}${movie}
    ${l.stages.map((s,k)=>"<p><b>"+phases[k]+"</b>　"+esc(s.script)+"</p>").join("")}</details>
    <small class="print">仅限非商业用途</small><a href="#top" class="screen">回到目录 ↑</a></article>`;
  });
  return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(course.title)}</title><style>${css}@media screen{.print{display:none}}</style>
<header id="top"><div><small>亲子课堂　/　${course.lessons.length} 节 · 仅限非商业用途</small><h1>${esc(course.title)}</h1>
<p>${esc(course.goal)}</p><nav>${course.lessons.map((l,i)=>`<a href="#lesson-${number(i+1)}">${i+1}　${esc(l.title)}</a>`).join("")}</nav></div></header>
<main><button type="button" id="print">打印学生讲义</button>
${lessons.join("\n")}<footer><h2>最后的任务</h2>${esc(course.finalTask)}</footer></main>
<script>${js}</script></html>`;
}
