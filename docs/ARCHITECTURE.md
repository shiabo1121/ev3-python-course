# Architecture

## System purpose

The application turns a reviewed Chinese EV3 curriculum into a static, browser-based teaching site. It has no backend and sends no student data to a server. Learning progress is stored in the browser only.

## Data flow

```text
report.md (curriculum and canonical titles)
    ↓ validate-lessons.mjs checks consistency
app/src/data/lessons/*.ts (renderable lesson records)
    ↓ aggregated by app/src/data/lessons.ts
React routes and components
    ↓ Vite build
static HTML, CSS, JavaScript, images, audio, MP4 and WebVTT

app/src/data/lessons/*.ts comic dialogue and four teacher scripts
    ↓ lesson-source.mjs reads string literals from TypeScript
    ↓ generate-audio.mjs (MiniMax speech-2.8-turbo TTS)
app/.generated/audio/ for review, app/public/audio/ with --write
    ↓ edit video and check cue points against final audio
app/public/video/ for MP4 and WebVTT

browser localStorage ↔ useLessonProgress → progress UI
lesson fullCode → safe parser-only preview → explanatory events
```

## Boundaries

- `report.md` defines curriculum intent and canonical lesson titles.
- Lesson TypeScript files define the renderable website content.
- `lesson-schema.ts` is the compile-time contract; `validate-lessons.mjs` enforces cross-file and asset invariants.
- The simulation preview parses a small instruction subset. It never evaluates Python or communicates with an EV3 device.
- Lessons 2–10 define their opening, observations, code cards, and final task in the lesson's `experience` field. `LessonSlides` renders authored outcomes and synthesizes preset tones for lesson 2. Predictions, selections, and revealed results stay in React state while moving between slides in one lesson.
- The production build emits one content-hashed JSON asset per interactive lesson. The course detail page loads the current lesson's asset on entry. Development reads the same authored records directly.
- The narration player uses the lesson's MP4, WebVTT captions, poster, and chapter timestamps. When replacing narration, check chapter start times, the caption safe area, and the accompanying narration against the final track.
- `localStorage` contains only completed lesson IDs and must remain backward compatible.

## Routes

- `/`: course introduction.
- `/ev3-setup`: printable manual checklist for the EV3 MicroPython v2.0 system card and USB connection. Its checkboxes are local to the page. The printed page shows the text of `docs/pilots/lesson-01/ready/main.py`. Validation checks that the `pilot/ready.py` download matches this source. After editing the checklist, open a fresh page and print it to `docs/ev3-setup-checklist.pdf` with A4 paper and browser headers off. The QR code points to the public guide on GitHub.
- `/making-of`: character reference sheets, comic prompts, voice previews and the lesson 2 narration player.
- `/lessons`: lesson index and progress.
- `/lessons/:id`: lesson detail for IDs 1–10.
- Any other path: dedicated not-found page.

## Common changes

### Change a lesson

1. Edit only the matching `app/src/data/lessons/lesson-NN.ts` file.
2. If the title changes, update the corresponding `report.md` heading.
3. Add referenced assets under `app/public/`.
4. Run `pnpm validate` and `pnpm test`.

### Add a new lesson

1. Add its heading and curriculum to `report.md`.
2. Create the next `lesson-NN.ts` file and export it from `lessons.ts`.
3. Update validation expectations and relevant navigation tests.
4. Add images and audio, then run `pnpm check:all`.

### Change browser behavior

1. Update or add a Vitest component/hook test.
2. Update the Playwright flow when navigation or persistence changes.
3. Run `pnpm check:all`.

## Deployment notes

Vite emits a static site under `app/dist/`. The app uses `HashRouter` and `base: "./"`; lesson media, downloads, and compiled entry assets use relative paths. Serve the directory over HTTP from either a server root or a subdirectory; direct `file://` opening is not supported. Hash-based lesson routes do not require server rewrite rules. No GitHub Pages or custom-domain deployment is configured.
