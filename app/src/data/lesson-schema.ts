export interface LessonNarration {
  chapters: readonly { stage: string; title: string }[];
  media?: {
    video: string;
    captions: string;
    poster: string;
    starts: readonly [number, number, number, number];
  };
}

export interface LessonEvidence {
  label: string;
  detail: string;
  icon?: "forward" | "back" | "turn" | "stop" | "arm" | "light" | "sound" | "note" | "check";
  angle?: number;
}

export interface LessonTrial {
  label: string;
  evidence: LessonEvidence[];
  explanation: string;
  route?: { turn: number };
  motion?: "forward" | "backward" | "spin" | "spin-left" | "pivot" | "arc";
}

export interface LessonActivity {
  kind: "activity";
  title: string;
  task: string;
  fixed: string;
  prediction: string;
  guesses: string[];
  controls?: string;
  trials: LessonTrial[];
  reference?: LessonTrial;
  draw?: boolean;
  draft?: string;
  discuss: string;
  comic?: LessonComicPanel;
}

export type LessonTone = readonly [frequency: number, duration: number];

export interface LessonComicPanel {
  image: string;
  imageAlt: string;
  speech: string;
  audio?: string;
}

export interface LessonSoundStage {
  kind: "sound";
  title: string;
  task: string;
  baseline: LessonTone;
  choices: readonly [readonly number[], readonly number[]];
  discuss: string;
  comic?: LessonComicPanel;
  reference?: { title: string; changed: LessonTone };
  goal?: { duration: number; success: string; hint: string };
}

export interface LessonCodeStage {
  kind: "code";
  title: string;
  task: string;
  cards: { label: string; code: string; note: string }[];
}

export interface LessonExperience {
  opening: LessonComicPanel & { title: string; intro: string };
  stages: (LessonActivity | LessonCodeStage | LessonSoundStage)[];
  observation: string;
  narration: LessonNarration;
}

export interface Lesson {
  id: number;
  title: string;
  subtitle: string;
  duration: string;
  image: string;
  images: string[];
  audio?: string;
  experience?: LessonExperience;
  experienceUrl?: string;
  objectives: {
    syntax: string;
    thinking: string;
    engineering: string;
    hardware: string;
  };
  hardwareList: string[];
  prerequisites: string;
  timeline: {
    stage: string;
    minutes: number;
    focus: string;
  }[];
  commonMisconceptions: {
    issue: string;
    guidance: string;
  }[];
  successCriteria: string[];
  differentiation: {
    foundation: string;
    standard: string;
    challenge: string;
  };
  safetyChecklist: string[];
  realDeviceVerification: {
    status: "required" | "verified";
    note: string;
  };
  introScript: string;
  demoScript: string;
  practiceScript: string;
  summaryScript: string;
  studentHandout: {
    taskGoal: string;
    syntaxPoints: { title: string; description: string; example: string }[];
    fillInBlanks: string;
    activityTitle?: string;
    activityFormat?: "code" | "checklist" | "worksheet";
    activityFilename?: string;
    thinkingQuestions: string[];
  };
  fullCode: string;
  diagramDescriptions: string[];
  tags: string[];
  hasAI: boolean;
  isAIFocus?: boolean;
}

const assetPattern = /^(images|audio)\//;

function requireValue(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`课程数据无效：${message}`);
}

export function assertLessons(value: unknown): asserts value is Lesson[] {
  requireValue(Array.isArray(value) && value.length === 10, "必须包含 10 节课程");

  value.forEach((item, index) => {
    requireValue(typeof item === "object" && item !== null, `第 ${index + 1} 项必须是对象`);
    const lesson = item as Partial<Lesson>;
    requireValue(lesson.id === index + 1, `课程 ID 必须按 1–10 连续排列`);
    requireValue(typeof lesson.title === "string" && lesson.title.trim(), `第 ${index + 1} 课缺少标题`);
    requireValue(typeof lesson.duration === "string" && /^\d+分钟$/.test(lesson.duration), `第 ${index + 1} 课时长格式错误`);
    requireValue(typeof lesson.image === "string" && assetPattern.test(lesson.image), `第 ${index + 1} 课主图路径错误`);
    requireValue(lesson.audio === undefined || (typeof lesson.audio === "string" && /^audio\//.test(lesson.audio)), `第 ${index + 1} 课音频路径错误`);
    const { experience, experienceUrl } = lesson;
    requireValue(index === 0 || experience || experienceUrl, `第 ${index + 1} 课缺少互动课件`);
    if (experience) {
      requireValue(experience.stages.every((stage) => stage.title.trim() && stage.task.trim()), `第 ${index + 1} 课的课件幕缺少标题或任务`);
      requireValue(experience.stages.length > 1 && experience.stages[0].kind !== "code" && experience.stages.at(-1)?.kind !== "code", `第 ${index + 1} 课需以观察开始并以动手任务收尾`);
      requireValue(experience.stages.some((stage) => stage.kind === "code"), `第 ${index + 1} 课缺少代码对照`);
      requireValue(experience.stages.every((stage) => {
        if (stage.kind === "code") return stage.cards.length > 0;
        if (stage.kind === "sound") return stage.choices.some((choices) => choices.length > 0);
        return stage.guesses.length > 0 && stage.trials.length > 0 && stage.trials.every((trial) => trial.evidence.length > 0);
      }),
      `第 ${index + 1} 课缺少预测选项、观察结果或代码卡`);
      const { chapters, media } = experience.narration;
      requireValue(chapters.length === 4 && chapters.every((chapter) => chapter.title.trim() && chapter.stage.trim()),
        `第 ${index + 1} 课旁白分段有误`);
      if (media) {
        requireValue(media.starts.length === 4 && media.starts[0] === 0 &&
          media.starts.every((start, i) => i === 0 || start > media.starts[i - 1]),
        `第 ${index + 1} 课视频时间点有误`);
      }
    }
    requireValue(Array.isArray(lesson.images) && lesson.images.length > 0 && lesson.images.every((asset) => assetPattern.test(asset)), `第 ${index + 1} 课配图无效`);
    requireValue(Array.isArray(lesson.hardwareList) && lesson.hardwareList.length > 0, `第 ${index + 1} 课缺少硬件清单`);
    requireValue(Array.isArray(lesson.timeline) && lesson.timeline.length > 0, `第 ${index + 1} 课缺少课时安排`);
    requireValue(
      lesson.timeline?.every((item) => item.minutes > 0 && item.stage.trim() && item.focus.trim()),
      `第 ${index + 1} 课课时安排无效`,
    );
    requireValue(
      lesson.timeline?.reduce((total, item) => total + item.minutes, 0) === Number.parseInt(lesson.duration ?? "0", 10),
      `第 ${index + 1} 课课时安排与总时长不一致`,
    );
    requireValue(
      Array.isArray(lesson.commonMisconceptions) &&
        lesson.commonMisconceptions.length > 0 &&
        lesson.commonMisconceptions.every((item) => item.issue.trim() && item.guidance.trim()),
      `第 ${index + 1} 课缺少易错点`,
    );
    requireValue(
      Array.isArray(lesson.successCriteria) && lesson.successCriteria.length > 0 && lesson.successCriteria.every((item) => item.trim()),
      `第 ${index + 1} 课缺少达成标准`,
    );
    requireValue(
      typeof lesson.differentiation?.foundation === "string" &&
        typeof lesson.differentiation?.standard === "string" &&
        typeof lesson.differentiation?.challenge === "string",
      `第 ${index + 1} 课缺少分层任务`,
    );
    requireValue(
      Array.isArray(lesson.safetyChecklist) && lesson.safetyChecklist.length > 0 && lesson.safetyChecklist.every((item) => item.trim()),
      `第 ${index + 1} 课缺少安全清单`,
    );
    requireValue(
      lesson.realDeviceVerification?.status === "required" || lesson.realDeviceVerification?.status === "verified",
      `第 ${index + 1} 课缺少实机验证状态`,
    );
    requireValue(Boolean(lesson.realDeviceVerification?.note.trim()), `第 ${index + 1} 课缺少实机验证说明`);
    requireValue(Array.isArray(lesson.tags) && lesson.tags.length > 0, `第 ${index + 1} 课缺少标签`);
    requireValue(typeof lesson.fullCode === "string" && lesson.fullCode.trim(), `第 ${index + 1} 课缺少完整代码`);
    requireValue(Array.isArray(lesson.studentHandout?.thinkingQuestions) && lesson.studentHandout.thinkingQuestions.length > 0, `第 ${index + 1} 课缺少思考题`);
  });
}
