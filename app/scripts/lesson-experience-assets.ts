import ts from "typescript";
import type { Plugin } from "vite";
import { lessons } from "../src/data/lessons";

export function lessonExperienceAssets(): Plugin {
  return {
    name: "lesson-experience-assets",
    apply: "build",
    enforce: "pre",
    transform(source, id) {
      const match = id.match(/\/src\/data\/lessons\/lesson-(\d{2})\.ts$/);
      if (!match || match[1] === "01") return;
      const lessonId = Number(match[1]);
      const experience = lessons[lessonId - 1]?.experience;
      if (!experience) this.error(`第 ${lessonId} 课缺少互动课件数据`);

      const parsed = ts.createSourceFile(id, source, ts.ScriptTarget.Latest, true);
      const declaration = parsed.statements
        .filter(ts.isVariableStatement)
        .flatMap((statement) => [...statement.declarationList.declarations])
        .find((item) => item.name.getText(parsed) === `lesson${match[1]}`);
      const value = declaration?.initializer;
      const object = value && ts.isSatisfiesExpression(value) ? value.expression : value;
      const field = object && ts.isObjectLiteralExpression(object) && object.properties
        .find((item) => ts.isPropertyAssignment(item) && item.name.getText(parsed) === "experience");
      if (!field) this.error(`无法打包第 ${lessonId} 课互动课件数据`);

      const asset = this.emitFile({
        type: "asset",
        name: `lesson-${match[1]}-experience.json`,
        source: JSON.stringify(experience),
      });

      return {
        code: source.slice(0, field.getStart(parsed)) + `experienceUrl: import.meta.ROLLUP_FILE_URL_${asset}` + source.slice(field.end),
        map: null,
      };
    },
  };
}
