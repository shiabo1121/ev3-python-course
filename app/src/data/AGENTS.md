# Lesson content guidance

- Keep one lesson in each `lessons/lesson-NN.ts` file and export it as `lessonNN`.
- Use `satisfies Lesson` so fields are checked without widening literal values.
- Write concise, encouraging Chinese suitable for second-grade pupils.
- Explain Python syntax with concrete examples, without sacrificing technical accuracy.
- Hardware examples must include safe speeds, bounded motion, and teacher supervision where relevant.
- Any Pybricks API used in `fullCode` must be imported in the same snippet.
- Keep `studentHandout.activityFormat`, activity content, and filename consistent.
- Update `report.md` when a canonical lesson title changes.
- Run `pnpm validate` after every curriculum change.
