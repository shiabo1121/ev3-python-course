import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { mediaList, number } from "./model.mjs";

export function checkVtt(text, scripts, duration) {
  const [head, ...blocks] = text.replaceAll("\r\n", "\n").trim().split(/\n\n+/);
  if (head !== "WEBVTT" || !blocks.length) throw Error("需要 WEBVTT 和逐句字幕");
  const seconds = stamp => stamp.split(":").reduce((t, x) => t * 60 + Number(x), 0);
  let last = 0;
  const words = blocks.map(block => {
    const [line, ...lines] = block.split("\n");
    const m = /^(\d{2,}:[0-5]\d:[0-5]\d\.\d{3}) --> (\d{2,}:[0-5]\d:[0-5]\d\.\d{3})(?: line:(?:100|[0-9]{1,2})%)?$/.exec(line);
    if (!m || !lines.join("").trim()) throw Error("字幕需要完整起止时间和正文，只支持可选的 line 百分比位置");
    const start = seconds(m[1]), end = seconds(m[2]);
    if (start < last || start >= end || end > duration + 0.001) throw Error("字幕重叠、逆序或超出视频");
    last = end;
    return lines.join("");
  }).join("");
  if (words.replace(/\s/g, "") !== scripts.join("").replace(/\s/g, "")) throw Error("字幕与四段讲稿不符");
}

function probe(file, types) {
  const raw = execFileSync("ffprobe", ["-v", "error", "-show_entries",
    "stream=codec_type,codec_name:format=duration", "-of", "json", file], {encoding:"utf8", timeout:30000});
  const { streams, format } = JSON.parse(raw);
  if (!types.every(type => streams.some(s => s.codec_type === type))) throw Error("缺少音频或图像轨");
  const duration = Number(format.duration);
  if (types.includes("audio") && !(duration > 0)) throw Error("没有可读的媒体时长");
  if (file.endsWith(".mp3") && !streams.some(s => s.codec_name === "mp3")) throw Error("需要 MP3 编码");
  if (file.endsWith(".webp") && !streams.some(s => s.codec_name === "webp")) throw Error("需要 WebP 图片");
  return duration;
}

export function inventory(dir, course, full) {
  const available = new Set(), missing = [];
  course.lessons.forEach((l, i) => {
    const id = number(i + 1);
    for (const {file} of mediaList(l)) {
      const relative = id + "/" + file;
      const info = fs.statSync(path.join(dir, "media", relative), {throwIfNoEntry:false});
      if (info?.isFile() && info.size) available.add(relative);
      else missing.push(relative);
    }
  });
  if (full && missing.length) throw Error("媒体未齐，缺少 " + missing.length + " 项\n" + missing.join("\n"));
  if (full) course.lessons.forEach((l, i) => {
    const at = name => path.join(dir, "media", number(i+1), name);
    try {
      for (const part of ["opening", "task"]) {
        probe(at(part + ".webp"), ["video"]);
        probe(at(part + ".mp3"), ["audio"]);
      }
      const mp3 = probe(at("intro.mp3"), ["audio"]);
      const duration = probe(at("lesson.mp4"), ["audio","video"]);
      checkVtt(fs.readFileSync(at("lesson.zh.vtt"), "utf8"), l.stages.map(s => s.script), duration);
      console.log("第",i+1,"课旁白与视频时长（秒）",mp3,duration,"请分别试听");
    } catch (err) {
      throw Error("第 " + (i+1) + " 课需要检查媒体或 ffprobe 安装情况。" + err.message);
    }
  });
  return {available, missing};
}
