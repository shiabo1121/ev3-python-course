import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { number, template, validate, voices } from "./model.mjs";
import { inventory } from "./media.mjs";
import { page, production, teacher } from "./render.mjs";

function positive(n) {
  return /^[1-9]\d*$/.test(n) && Number.isSafeInteger(Number(n));
}

async function voice(course, values) {
  const lesson = values.lesson ?? "1", part = values.part ?? "opening";
  if (lesson !== "all" && (!positive(lesson) || Number(lesson) > course.lessons.length)) throw Error("课号超出课程范围");
  if (!["opening","task","intro","all"].includes(part)) throw Error("片段可选 opening、task、intro 或 all");
  if (values.synthesize && values["dry-run"]) throw Error("试听预览和联网合成不能同时选择");
  const jobs = course.lessons.flatMap((l,i) => {
    if (lesson !== "all" && i+1 !== Number(lesson)) return [];
    return voices(l).filter(v => part === "all" || v.part === part)
      .map(v => ({ file: number(i+1) + "/" + v.part + ".mp3", text: v.text }));
  });
  if (!values.synthesize) {
    for (const j of jobs) console.log(j.file, j.text);
    console.log("共", jobs.length, "段，未联网，未写入音频。");
    return;
  }
  const { appRoot, loadVoiceConfig, speak } = await import("../app/scripts/minimax.mjs");
  loadVoiceConfig();
  const base = path.join(appRoot, ".generated");
  fs.mkdirSync(base, {recursive:true, mode:0o700});
  const folder = fs.mkdtempSync(path.join(base, "course-"));
  console.log("本次试听目录", folder);
  for (const {file,text} of jobs) {
    const output = path.join(folder,file);
    fs.mkdirSync(path.dirname(output), {recursive:true});
    console.log("正在合成", file);
    fs.writeFileSync(output, await speak(text), {flag:"wx"});
  }
  console.log("请试听后再复制到课程的 media 目录。视频和字幕未更新。");
}

async function run() {
  const {positionals,values} = parseArgs({allowPositionals:true, options:{
    count:{type:"string"}, full:{type:"boolean"}, lesson:{type:"string"}, part:{type:"string"},
    synthesize:{type:"boolean"}, "dry-run":{type:"boolean"},
  }});
  const [action,root] = positionals;
  const allowed = {init:["count"], check:["full"], build:[], voice:["lesson","part","dry-run","synthesize"]};
  if (positionals.length !== 2 || !root || !Object.hasOwn(allowed,action))
    throw Error("用法 node authoring/course.mjs init|check|build|voice <课程文件夹> [选项]");
  for (const key of Object.keys(values)) if (!allowed[action].includes(key)) throw Error(action+" 不支持 --"+key);
  const dir = path.resolve(root), source = path.join(dir,"course.json");
  if (action === "init") {
    const count = values.count ?? "3";
    if (!positive(count) || Number(count)>999) throw Error("请为模板选择 1–999 节课");
    if (fs.existsSync(dir)) throw Error("请使用新目录，已有内容不会覆盖");
    fs.mkdirSync(dir, {recursive:true});
    fs.writeFileSync(source, JSON.stringify(template(Number(count)),null,2)+"\n", {flag:"wx"});
    console.log("请根据需求填写", source);
    return;
  }
  const course = JSON.parse(fs.readFileSync(source,"utf8").replace(/^\uFEFF/,""));
  const errors = validate(course);
  if (errors.length) throw Error("请先修正以下问题（课号和项目序号从 1 开始）\n"+errors.slice(0,24).join("\n"));
  if (action === "voice") return voice(course,values);
  const {available,missing} = inventory(dir,course,values.full);
  console.log("结构通过，共",course.lessons.length,"课。媒体存在",available.size,"项，缺少",missing.length,"项。");
  console.log(values.full ? "媒体技术检查通过，仍需人工审读、试听和试讲。" : "未检查文件内容、教学正确性或实际效果。");
  if (action === "build") {
    const out = path.join(dir,"preview");
    fs.mkdirSync(out,{recursive:true});
    const files = {"index.html":page(course,available), "teacher.md":teacher(course), "production.json":production(course)};
    for (const [name, text] of Object.entries(files)) {
      const file = path.join(out,name);
      if (fs.lstatSync(out).isSymbolicLink() || fs.lstatSync(file,{throwIfNoEntry:false})?.isSymbolicLink()) throw Error("输出不允许符号链接");
      fs.writeFileSync(file,text);
    }
    console.log("已更新",out,"中的学生课件、教师教案和制作清单。");
  }
}

run().catch(error => {console.error(error.message); process.exitCode=1;});
