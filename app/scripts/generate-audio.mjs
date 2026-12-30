#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { parseLesson } from "./lesson-source.mjs";
import { appRoot, decodeAudio, loadVoiceConfig, requestSpeech } from "./minimax.mjs";

const { values } = parseArgs({ options: {
  lesson: { type: "string" },
  part: { type: "string", default: "intro" },
  "dry-run": { type: "boolean" },
  write: { type: "boolean" },
} });

function jobsFor(id) {
  const file = path.join(appRoot, "src/data/lessons", `lesson-${String(id).padStart(2, "0")}.ts`);
  const lesson = parseLesson(file);
  if (lesson.id !== id || lesson.panels.length !== 2 || !lesson.scripts.every((text) => text?.trim())) {
    throw new Error(`请核对第 ${id} 课的课号、对白和四段讲稿`);
  }
  const [opening, task] = lesson.panels;
  const jobs = {
    opening: { file: opening.audio, text: opening.speech },
    task: { file: task.audio, text: task.speech },
    intro: { file: lesson.audio, text: lesson.scripts.join("<#0.6#>") },
  };
  return values.part === "all" ? Object.values(jobs) : [jobs[values.part]];
}

async function main() {
  if (!["opening", "task", "intro", "all"].includes(values.part)) throw new Error("请使用 --part=opening、task、intro 或 all");
  if (values.lesson !== undefined && !/^(0?[1-9]|10)$/.test(values.lesson)) throw new Error("课号必须为 1 到 10");
  const lessons = values.lesson === undefined ? Array.from({ length: 10 }, (_, i) => i + 1) : [Number(values.lesson)];
  const jobs = lessons.flatMap(jobsFor);
  for (const { file, text } of jobs) {
    if (!/^audio\/lesson([1-9]|10)-(intro|comic-(opening|ending|task))\.mp3$/.test(file) ||
        !text?.trim() || text.length > 10000) throw new Error("请检查课程音频文件名和台词长度");
  }
  if (new Set(jobs.map((job) => job.file)).size !== jobs.length) throw new Error("音频文件名重复");
  if (values["dry-run"]) {
    for (const { file, text } of jobs) console.log(file, text);
    console.log(`共 ${jobs.length} 段，未联网，未写文件。`);
    return;
  }

  loadVoiceConfig();
  const base = path.join(appRoot, values.write ? "public" : ".generated");
  fs.mkdirSync(path.join(base, "audio"), { recursive: true });
  for (const { file, text } of jobs) {
    console.log("合成", file);
    const result = await requestSpeech(process.env.MINIMAX_API_URL || "https://api.minimax.cn/v1/t2a_v2", {
      model: "speech-2.8-turbo",
      text,
      stream: false,
      voice_setting: {
        voice_id: process.env.MINIMAX_VOICE_ID || "male-qn-qingse",
        speed: 0.95, vol: 1, pitch: 0, emotion: "happy",
      },
      audio_setting: { sample_rate: 32000, bitrate: 128000, format: "mp3", channel: 1 },
      output_format: "hex",
      language_boost: "Chinese",
    });
    const clip = decodeAudio(result.data?.audio);
    const dest = path.join(base, file);
    const temp = `${dest}.${process.pid}.tmp`;
    try {
      fs.writeFileSync(temp, clip, { flag: "wx" });
      fs.renameSync(temp, dest);
    } finally {
      fs.rmSync(temp, { force: true });
    }
  }
  console.log(`共生成 ${jobs.length} 段，保存到 ${path.join(base, "audio")}。MP4 和字幕未修改。`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
