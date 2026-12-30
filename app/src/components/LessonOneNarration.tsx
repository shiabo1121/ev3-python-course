import LessonNarration from "@/components/LessonNarration";
import { lesson01, lesson01Narration } from "@/data/lessons/lesson-01";

export default function LessonOneNarration() {
  return (
    <LessonNarration
      narration={lesson01Narration}
      title={lesson01.title}
      watchNote="演示会说出 A、B 的顺序。先完成预测和换卡，再来看。"
    />
  );
}
