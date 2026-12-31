# Repository guidance for AI coding agents

## Mission

This repository contains a Chinese EV3 and Pybricks Python course website for second-grade pupils. Changes must remain technically accurate, age-appropriate, safe around physical robots, and easy for teachers to review.

## Creating another course

For a new subject or a different lesson count, start with [AI-COURSE.md](AI-COURSE.md) and work in a separate course directory. The portable format in `authoring/` is independent of the ten original lessons. Keep the EV3 site intact. Start with offline checks. Do not submit credentials or personal recordings. Report any missing media, pending reviews and untested activities.

## Project map

- `report.md`: curriculum design source and canonical lesson-title reference.
- `app/src/data/lessons/`: lesson content, one lesson per file.
- `app/src/data/lesson-schema.ts`: lesson data contract.
- `app/src/pages/`: route-level React components.
- `app/src/components/`: reusable UI components.
- `app/public/`: lesson images and audio.
- `app/scripts/validate-lessons.mjs`: content and asset validation.
- `app/scripts/generate-audio.mjs`: generate lesson audio from teacher scripts using Minimax TTS.
- `app/tests/e2e/`: browser-level learning-flow tests.
- `docs/ARCHITECTURE.md`: architecture and change recipes.

## Commands

Run these commands from the repository root:

- `pnpm install`: install workspace dependencies using the root lockfile.
- `pnpm dev`: start Vite on port 3000.
- `pnpm lint`: run ESLint.
- `pnpm test`: run unit and component tests.
- `pnpm test:e2e`: run Playwright tests.
- `pnpm check`: run the complete local quality gate except browser E2E.
- `pnpm check:all`: run the complete quality gate including browser E2E.
- `pnpm generate:audio`: regenerate lesson MP3s from the teacher scripts via Minimax TTS (requires `MINIMAX_API_KEY`).

## Change rules

- Keep lesson IDs unique and contiguous from 1 through 10.
- When changing a lesson title, update the matching heading in `report.md`.
- Keep lesson content in its matching `lesson-NN.ts` file.
- Add every referenced image or audio file under `app/public/`.
- When regenerating audio, keep filenames matching the existing `lessonN-intro.mp3` convention so lesson data does not need to change.
- Never commit API keys; use `app/.env` (ignored) and `app/.env.example` for configuration.
- Do not use `dangerouslySetInnerHTML` for curriculum content.
- Never execute lesson Python code in the browser; the simulator may only parse a documented instruction subset.
- Preserve backward compatibility for the `ev3-python-course-progress` localStorage value.
- Clearly label simulated behavior; do not present it as physical-hardware verification.
- Do not commit `node_modules/`, `dist/`, Playwright reports, or OS-generated files.

## Definition of done

1. Add or update tests for changed behavior.
2. Run `pnpm check` from the repository root.
3. Run `pnpm test:e2e` for navigation, persistence, or browser behavior changes.
4. Confirm referenced curriculum assets exist.
5. Document any behavior that still requires a real EV3 device.
