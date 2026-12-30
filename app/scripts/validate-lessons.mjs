import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const workspaceRoot = path.dirname(projectRoot);
const lessonDirectory = path.join(projectRoot, "src/data/lessons");
const reportPath = path.join(workspaceRoot, "report.md");

function parseLesson(filePath) {
  const sourceText = fs.readFileSync(filePath, "utf8");
  const sourceFile = ts.createSourceFile(filePath, sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  let lessonObject;
  let comicObject;
  let narrationObject;

  function visit(node) {
    if (ts.isVariableDeclaration(node) && node.initializer) {
      const name = node.name.getText(sourceFile);
      const initializer = ts.isSatisfiesExpression(node.initializer) || ts.isAsExpression(node.initializer)
        ? node.initializer.expression : node.initializer;
      if (ts.isObjectLiteralExpression(initializer)) {
        if (/^lesson\d{2}$/.test(name)) lessonObject = initializer;
        if (name === "lesson01Comic") comicObject = initializer;
        if (name === "lesson01Narration") narrationObject = initializer;
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sourceFile);
  if (!lessonObject) throw new Error(`无法读取课程对象：${path.basename(filePath)}`);

  const property = (object, name) => object?.properties.find((item) =>
    ts.isPropertyAssignment(item) && item.name.getText(sourceFile).replace(/["']/g, "") === name,
  )?.initializer;
  const scalar = (node) => {
    if (!node) return undefined;
    if (ts.isNumericLiteral(node)) return Number(node.text);
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
    return undefined;
  };
  const stringArray = (node) => ts.isArrayLiteralExpression(node)
    ? node.elements.map(scalar).filter((value) => typeof value === "string" && value.length > 0)
    : [];

  const experience = property(lessonObject, "experience");
  const stages = property(experience, "stages");
  const panels = comicObject
    ? ["opening", "ending"].map((name) => property(comicObject, name))
    : [
        property(experience, "opening"),
        ...(stages && ts.isArrayLiteralExpression(stages)
          ? stages.elements.map((stage) => property(stage, "comic")).filter(Boolean)
          : []),
      ];
  const narration = narrationObject ?? property(experience, "narration");
  const chapters = property(narration, "chapters");
  const media = property(narration, "media");
  const narrationAssets = media
    ? ["video", "captions", "poster"].map((name) => scalar(property(media, name)))
    : [];
  const panelImages = panels.map((panel) => scalar(property(panel, "image")));
  const panelAudio = panels.map((panel) => scalar(property(panel, "audio")));

  return {
    filePath,
    id: scalar(property(lessonObject, "id")),
    title: scalar(property(lessonObject, "title")),
    image: scalar(property(lessonObject, "image")),
    images: stringArray(property(lessonObject, "images")),
    audio: scalar(property(lessonObject, "audio")),
    panelImages,
    panelAudio,
    narrationAssets,
    validNarration: chapters && ts.isArrayLiteralExpression(chapters) && chapters.elements.length === 4 &&
      chapters.elements.every((chapter) => scalar(property(chapter, "title"))?.trim()) &&
      ["introScript", "demoScript", "practiceScript", "summaryScript"].every((name) => scalar(property(lessonObject, name))?.trim()),
    source: lessonObject.getText(sourceFile),
  };
}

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
  if (lesson.panelImages.length !== 2 || lesson.panelImages.some((image) => !image) || new Set(lesson.panelImages).size !== 2) {
    errors.push(`第 ${lesson.id} 课需要独立的开场图解和任务图解`);
  }
  if (!lesson.validNarration || !lesson.narrationAssets.every(Boolean)) {
    errors.push(`第 ${lesson.id} 课需要四段讲解，配置视频时还需提供字幕和封面`);
  }
  for (const asset of new Set([
    lesson.image, ...lesson.images, lesson.audio, ...lesson.panelImages, ...lesson.panelAudio, ...lesson.narrationAssets,
  ].filter(Boolean))) {
    if (!/^(images|audio|video)\//.test(asset) || asset.includes("\\") || asset.split("/").includes("..")) {
      errors.push(`第 ${lesson.id} 课资源必须使用 public 内的相对路径：${asset}`);
      continue;
    }
    const file = path.join(projectRoot, "public", asset);
    if (!fs.existsSync(file) || fs.statSync(file).size === 0) {
      errors.push(`第 ${lesson.id} 课资源不存在：${asset}`);
    } else if (asset.endsWith(".vtt") && !fs.readFileSync(file, "utf8").startsWith("WEBVTT\n")) {
      errors.push(`第 ${lesson.id} 课字幕格式错误：${asset}`);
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
if (!fs.existsSync(path.join(projectRoot, "public/images/hero.svg"))) errors.push("首页缺少主图");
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
