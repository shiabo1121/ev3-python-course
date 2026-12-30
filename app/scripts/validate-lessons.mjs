import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseLesson } from "./lesson-source.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const workspaceRoot = path.dirname(projectRoot);
const lessonDirectory = path.join(projectRoot, "src/data/lessons");
const reportPath = path.join(workspaceRoot, "report.md");

const lessonFiles = fs.readdirSync(lessonDirectory)
  .filter((file) => /^lesson-\d{2}\.ts$/.test(file))
  .sort()
  .map((file) => path.join(lessonDirectory, file));
const lessons = lessonFiles.map(parseLesson);
const errors = [];

const ids = lessons.map((lesson) => lesson.id);
const expectedIds = Array.from({ length: 10 }, (_, index) => index + 1);
if (JSON.stringify(ids) !== JSON.stringify(expectedIds)) {
  errors.push(`课程 ID 必须按文件名完整且唯一：当前为 ${ids.join(", ")}`);
}

const report = fs.readFileSync(reportPath, "utf8");
const reportTitles = new Map(
  [...report.matchAll(/^## 第(\d+)课：(.+)$/gm)].map((match) => [Number(match[1]), match[2].trim()]),
);
const semanticMarkers = new Map([
  [4, ["转弯参数卡", "实测近似值", "地面围挡区"]],
  [5, ["外转角=360÷边数", "接近120度", "接近60度"]],
  [6, ["reset_angle", "run_target", "不会自动寻找机械零点"]],
  [7, ["def go_forward", "搬运工", "抽象与模块化"]],
  [8, ["for dance in range(6)", "本课禁止在循环中加入小车移动"]],
  [9, ["不向AI输入姓名", "循环次数有限吗", "教师管理的账号"]],
  [10, ["声光故事", "地面巡逻", "机械臂展示", "不做碰撞、追逐、喂食"]],
]);
const requiredDataMarkers = [
  "timeline:",
  "commonMisconceptions:",
  "successCriteria:",
  "differentiation:",
  "safetyChecklist:",
  "realDeviceVerification:",
];

for (const lesson of lessons) {
  const expectedFilename = `lesson-${String(lesson.id).padStart(2, "0")}.ts`;
  if (path.basename(lesson.filePath) !== expectedFilename) {
    errors.push(`课程 ${lesson.id} 文件名应为 ${expectedFilename}`);
  }
  if (reportTitles.get(lesson.id) !== lesson.title) {
    errors.push(`第 ${lesson.id} 课标题与 report.md 不一致：${lesson.title} / ${reportTitles.get(lesson.id) ?? "缺失"}`);
  }
  const comicAssets = lesson.panels.flatMap((panel) => [panel.image, panel.audio]);
  if (lesson.panels.length !== 2 || !comicAssets.every(Boolean) || new Set(comicAssets).size !== 4 ||
    !lesson.panels.every((panel) => panel.speech?.trim())) {
    errors.push(`第 ${lesson.id} 课的两格漫画均需对白、独立图片和短音频`);
  }
  if (!lesson.narrationAssets.every(Boolean) || !lesson.audio || !lesson.scripts.every((line) => line?.trim()) ||
    lesson.starts.length !== 4 || lesson.starts[0] !== 0 ||
    !lesson.starts.every((start, i) => Number.isFinite(start) && (i === 0 || start > lesson.starts[i - 1]))) {
    errors.push(`第 ${lesson.id} 课需要四段旁白稿、MP3、视频、字幕、封面和四个递增的分段时间点`);
  }
  for (const asset of new Set([
    lesson.image, ...lesson.images, lesson.audio, ...comicAssets, ...lesson.narrationAssets,
  ].filter(Boolean))) {
    if (!/^(images|audio|video)\//.test(asset) || asset.includes("\\") || asset.split("/").includes("..")) {
      errors.push(`第 ${lesson.id} 课资源必须使用 public 内的相对路径：${asset}`);
      continue;
    }
    const file = path.join(projectRoot, "public", asset);
    if (!fs.existsSync(file) || fs.statSync(file).size === 0) {
      errors.push(`第 ${lesson.id} 课资源不存在：${asset}`);
    } else if (asset.endsWith(".vtt")) {
      const vtt = fs.readFileSync(file, "utf8").replaceAll("\r\n", "\n");
      const cues = vtt.trim().split(/\n\n+/).slice(1);
      if (!vtt.startsWith("WEBVTT\n") || !cues.length || cues.some((cue) => !cue.includes(" --> "))) {
        errors.push(`第 ${lesson.id} 课字幕格式错误：${asset}`);
      }
      const text = cues.map((cue) => cue.split("\n").slice(1).join("")).join("");
      if (text.replace(/\s/g, "") !== lesson.scripts.join("").replace(/\s/g, "")) {
        errors.push(`第 ${lesson.id} 课字幕与四段讲稿不一致，请核对配音和字幕。`);
      }
    }
  }
  for (const marker of semanticMarkers.get(lesson.id) ?? []) {
    if (!lesson.source.includes(marker)) errors.push(`第 ${lesson.id} 课缺少主题标记：${marker}`);
  }
  for (const marker of requiredDataMarkers) {
    if (!lesson.source.includes(marker)) errors.push(`第 ${lesson.id} 课缺少质量字段：${marker}`);
  }
  if (lesson.source.includes("dangerouslySetInnerHTML")) {
    errors.push(`第 ${lesson.id} 课不得包含 dangerouslySetInnerHTML`);
  }
}

const lessonNine = lessons.find((lesson) => lesson.id === 9)?.source ?? "";
const lessonOne = lessons.find((lesson) => lesson.id === 1)?.source ?? "";
const pilotFiles = [
  ["task-card.pdf", "task-card.pdf"],
  ["ready/main.py", "ready.py"],
  ["signal-a/main.py", "signal-a.py"],
  ["signal-b/main.py", "signal-b.py"],
];
for (const [original, download] of pilotFiles) {
  const sourcePath = path.join(workspaceRoot, "docs/pilots/lesson-01", original);
  const downloadPath = path.join(projectRoot, "public/pilot", download);
  if (!fs.existsSync(sourcePath) || !fs.existsSync(downloadPath) || !fs.readFileSync(sourcePath).equals(fs.readFileSync(downloadPath))) {
    errors.push(`第 1 课的下载资料需与试课原件一致：${download}`);
  }
}
if (!lessonOne.includes('activityFormat: "worksheet"')) errors.push("第 1 课必须包含信号实验记录");
for (const file of ["hero.webp", "miwu-turnaround.png", "elephant-turnaround.png"]) {
  if (!fs.statSync(path.join(projectRoot, "public/images/miwu", file), { throwIfNoEntry: false })?.size) {
    errors.push(`米吴主题缺少图片 ${file}`);
  }
}
if (!lessonNine.includes('activityFormat: "checklist"')) errors.push("第 9 课必须使用 checklist 讲义格式");
const lessonTen = lessons.find((lesson) => lesson.id === 10)?.source ?? "";
if (!lessonTen.includes('activityFormat: "worksheet"')) errors.push("第 10 课必须使用 worksheet 讲义格式");
const lessonEight = lessons.find((lesson) => lesson.id === 8)?.source ?? "";
if (lessonEight.includes("while True")) errors.push("第 8 课不得使用无限循环控制实体机械臂");
for (const unsafeIdea of ["机器人相扑", "自动喂食机", "逃避追兵"]) {
  if (lessonTen.includes(unsafeIdea)) errors.push(`第 10 课不得推荐高风险开放任务：${unsafeIdea}`);
}
if (!report.includes("统一实体安全与实机验证规则")) errors.push("report.md 缺少统一实体安全规则");

if (errors.length > 0) {
  console.error("课程数据校验失败：");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`课程数据校验通过：${lessons.length} 节课程、运行时契约、标题、主题及资源引用均有效。`);
