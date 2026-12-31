// The portable course model is independent of the ten EV3 lesson records.
export const phases = ["导入", "演示", "练习", "总结"];
export const number = (n) => String(n).padStart(2, "0");

export function template(count) {
  return {
    title: "", audience: "", goal: "", finalTask: "", style: "", voice: "",
    lessons: Array.from({ length: count }, () => ({
      title: "", goal: "", minutes: 0, prerequisite: "", materials: [""], safety: "",
      panels: Array.from({ length: 2 }, () => ({ line: "", scene: "", alt: "" })),
      stages: phases.map(() => ({ minutes: 0, teacher: "", student: "", evidence: "", script: "", frame: "" })),
      check: { question: "", options: ["", "", ""], answer: "", hint: "", why: "" },
      misconception: "", repair: "", levels: { support: "", core: "", stretch: "" },
      transfer: "", solution: "", criteria: [""],
    })),
  };
}

export function validate(course) {
  const errors = [];
  function inspect(entry, pattern, where) {
    if (Array.isArray(pattern)) {
      if (!Array.isArray(entry) || entry.length < pattern.length ||
          (["stages", "panels"].includes(where.split(".").at(-1)) && entry.length !== pattern.length)) {
        errors.push(where + " 数量不符");
        return;
      }
      entry.forEach((item, i) => inspect(item, pattern[0], where + "[" + (i + 1) + "]"));
    } else if (typeof pattern === "object") {
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
        errors.push(where + " 需要对象");
        return;
      }
      for (const key of Object.keys(pattern)) inspect(entry[key], pattern[key], where + "." + key);
      for (const key of Object.keys(entry)) if (!Object.hasOwn(pattern, key)) errors.push(where + " 未知字段 " + key);
    } else if (typeof pattern === "number") {
      if (!Number.isSafeInteger(entry) || entry < 1) errors.push(where + " 请填写正整数分钟");
    } else if (typeof entry !== "string" || !entry.trim() || /^(TODO|TBD|待填|待补充|示例文字|\.\.\.)$/i.test(entry.trim())) {
      errors.push(where + " 需要完整文字");
    }
  }
  inspect(course, template(1), "course");
  if (errors.length) return errors;
  const seen = new Set();
  course.lessons.forEach((lesson, i) => {
    const prefix = "第 " + (i + 1) + " 课 ";
    if (seen.has(lesson.title.trim())) errors.push(prefix + "标题重复");
    seen.add(lesson.title.trim());
    if (lesson.stages.reduce((sum, stage) => sum + stage.minutes, 0) !== lesson.minutes) {
      errors.push(prefix + "四段分钟数与总时长不符");
    }
    const { options, answer } = lesson.check;
    if (new Set(options.map(x => x.trim())).size !== options.length || !options.includes(answer)) {
      errors.push(prefix + "选项不能重复，答案必须逐字匹配其中一项");
    }
    for (const job of voices(lesson)) {
      if (job.text.length >= 10000) errors.push(prefix + job.part + " 台词过长，请分段");
    }
  });
  return errors;
}

export function voices(lesson) {
  return [
    { part: "opening", text: lesson.panels[0].line },
    { part: "task", text: lesson.panels[1].line },
    { part: "intro", text: lesson.stages.map(stage => stage.script).join("<#0.6#>") },
  ];
}

export function mediaList(lesson) {
  return [
    ...lesson.panels.map((panel, i) => ({ file: (i ? "task" : "opening") + ".webp", prompt: panel.scene, alt: panel.alt })),
    ...voices(lesson).map(job => ({ file: job.part + ".mp3", text: job.text })),
    { file: "lesson.mp4", frames: lesson.stages.map(stage => stage.frame) },
    { file: "lesson.zh.vtt", paragraphs: lesson.stages.map(stage => stage.script) },
  ];
}
