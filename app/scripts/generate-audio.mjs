#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const lessonDirectory = path.join(projectRoot, "src/data/lessons");
const audioDirectory = path.join(projectRoot, "public/audio");

const envFile = path.join(projectRoot, ".env");
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);

const MINIMAX_API_KEY = process.env.MINIMAX_API_KEY;
const MINIMAX_VOICE_ID = process.env.MINIMAX_VOICE_ID || "Lively_Girl";
const MINIMAX_API_URL = process.env.MINIMAX_API_URL || "https://api.minimaxi.com/v1/t2a_v2";

const args = process.argv.slice(2);
const lessonArg = args.find((arg) => arg.startsWith("--lesson="));
const targetLessonId = lessonArg ? Number(lessonArg.replace("--lesson=", "")) : null;

if (!MINIMAX_API_KEY) {
  console.error("错误：请设置环境变量 MINIMAX_API_KEY");
  console.error("示例：MINIMAX_API_KEY=sk-xxx pnpm generate:audio");
  process.exit(1);
}

function parseLesson(filePath) {
  const sourceText = fs.readFileSync(filePath, "utf8");
  const sourceFile = ts.createSourceFile(filePath, sourceText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS);
  let lessonObject;

  function visit(node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(sourceFile).startsWith("lesson")) {
      const initializer = ts.isSatisfiesExpression(node.initializer) ? node.initializer.expression : node.initializer;
      if (ts.isObjectLiteralExpression(initializer)) lessonObject = initializer;
    }
    ts.forEachChild(node, visit);
  }
  visit(sourceFile);

  if (!lessonObject) throw new Error(`无法读取课程对象：${path.basename(filePath)}`);

  const property = (name) => lessonObject.properties.find((item) =>
    ts.isPropertyAssignment(item) && item.name.getText(sourceFile).replace(/["']/g, "") === name,
  )?.initializer;

  const scalar = (node) => {
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
    return undefined;
  };

  const idNode = property("id");
  const idValue = ts.isNumericLiteral(idNode) ? Number(idNode.text) : Number(scalar(idNode));

  return {
    id: idValue,
    title: scalar(property("title")),
    introScript: scalar(property("introScript")),
    demoScript: scalar(property("demoScript")),
    practiceScript: scalar(property("practiceScript")),
    summaryScript: scalar(property("summaryScript")),
  };
}

function buildSpeechText(lesson) {
  const parts = [
    `第 ${lesson.id} 课：${lesson.title}。`,
    lesson.introScript,
    lesson.demoScript,
    lesson.practiceScript,
    lesson.summaryScript,
  ];
  return parts.filter(Boolean).join("\n<#0.6#>\n");
}

async function synthesize(text, outputPath) {
  const response = await fetch(MINIMAX_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${MINIMAX_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "speech-2.8-turbo",
      text,
      stream: false,
      voice_setting: {
        voice_id: MINIMAX_VOICE_ID,
        speed: 0.95,
        vol: 1,
        pitch: 0,
        emotion: "happy",
      },
      audio_setting: {
        sample_rate: 32000,
        bitrate: 128000,
        format: "mp3",
        channel: 1,
      },
      output_format: "url",
      language_boost: "Chinese",
    }),
  });

  const result = await response.json();
  if (!response.ok || result.base_resp?.status_code !== 0) {
    throw new Error(`Minimax API 错误：${result.base_resp?.status_msg || response.statusText} (status ${response.status})`);
  }

  const audioUrl = result.data?.audio;
  if (!audioUrl) throw new Error("Minimax 响应中未找到音频 URL");

  const audioResponse = await fetch(audioUrl);
  if (!audioResponse.ok) {
    throw new Error(`下载音频失败：${audioResponse.status} ${audioResponse.statusText}`);
  }

  const buffer = Buffer.from(await audioResponse.arrayBuffer());
  fs.writeFileSync(outputPath, buffer);
}

async function main() {
  fs.mkdirSync(audioDirectory, { recursive: true });

  const lessonFiles = fs.readdirSync(lessonDirectory)
    .filter((file) => /^lesson-\d{2}\.ts$/.test(file))
    .sort()
    .map((file) => path.join(lessonDirectory, file));

  const lessons = lessonFiles.map(parseLesson).filter((lesson) =>
    targetLessonId === null || lesson.id === targetLessonId,
  );

  if (lessons.length === 0) {
    console.error(`错误：找不到第 ${targetLessonId} 课`);
    process.exit(1);
  }

  const errors = [];

  for (const lesson of lessons) {
    const outputName = `lesson${lesson.id}-intro.mp3`;
    const outputPath = path.join(audioDirectory, outputName);

    try {
      const text = buildSpeechText(lesson);
      const wordCount = text.length;
      if (wordCount > 10000) {
        throw new Error(`文本长度 ${wordCount} 超过 Minimax 单次 10000 字符限制`);
      }

      console.log(`正在生成第 ${lesson.id} 课音频（约 ${wordCount} 字）…`);
      await synthesize(text, outputPath);
      console.log(`✓ 已保存：${outputPath}`);
    } catch (error) {
      errors.push({ id: lesson.id, error: error.message });
      console.error(`✗ 第 ${lesson.id} 课生成失败：${error.message}`);
    }
  }

  if (errors.length > 0) {
    console.error("\n生成失败的课程：");
    errors.forEach((item) => console.error(`- 第 ${item.id} 课：${item.error}`));
    process.exit(1);
  }

  console.log("\n全部课程音频生成完成。");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
