import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

// Read declared strings only. Never run lesson code to produce media.
export function parseLesson(filePath) {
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

  const property = (object, name) => object?.properties?.find((item) =>
    ts.isPropertyAssignment(item) && item.name.getText(sourceFile).replace(/["']/g, "") === name,
  )?.initializer;
  const scalar = (node) => {
    if (!node) return undefined;
    if (ts.isNumericLiteral(node)) return Number(node.text);
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
    return undefined;
  };
  const stringArray = (node) => node && ts.isArrayLiteralExpression(node)
    ? node.elements.map(scalar).filter((value) => typeof value === "string" && value.length > 0)
    : [];

  const experience = property(lessonObject, "experience");
  const stages = property(experience, "stages");
  const panels = comicObject
    ? ["opening", "ending"].map((name) => property(comicObject, name))
    : [property(experience, "opening"), ...(stages && ts.isArrayLiteralExpression(stages)
      ? stages.elements.map((stage) => property(stage, "comic")).filter(Boolean)
      : [])];
  const narration = narrationObject ?? property(experience, "narration");
  const field = (name) => scalar(property(lessonObject, name));
  const chapters = property(narration, "chapters");

  return {
    filePath,
    id: field("id"),
    title: field("title"),
    image: field("image"),
    images: stringArray(property(lessonObject, "images")),
    audio: field("audio"),
    scripts: ["introScript", "demoScript", "practiceScript", "summaryScript"].map(field),
    panels: panels.map((panel) => ({
      image: scalar(property(panel, "image")),
      audio: scalar(property(panel, "audio")),
      speech: scalar(property(panel, comicObject ? "dialogue" : "speech")),
    })),
    narrationAssets: ["video", "captions", "poster"].map((name) => scalar(property(narration, name))),
    starts: chapters && ts.isArrayLiteralExpression(chapters)
      ? chapters.elements.map((chapter) => scalar(property(chapter, "start"))) : [],
    source: lessonObject.getText(sourceFile),
  };
}
