import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync, cpSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const app = resolve(import.meta.dirname, "..");
const mock = `
globalThis.fetch = async (url, options) => {
  const payload = JSON.parse(options.body);
  if (process.env.PREVIEW_ONLY) throw new Error("Dry run must be offline");
  const audio = "4944330000";
  const base_resp = { status_code: 0 };
  if (String(url).endsWith("/voice_design") && payload.prompt && payload.preview_text) {
    return Response.json({ voice_id: "test-voice", trial_audio: audio, base_resp });
  }
  if (String(url).endsWith("/t2a_v2") && payload.voice_setting.voice_id === "test-voice" && payload.output_format === "hex") {
    return Response.json({ base_resp, data: { audio: process.env.BAD_AUDIO ? "invalid" : audio } });
  }
  throw new Error("Unexpected API call");
};
`;

function fixture(run: (dir: string, invoke: (script: string, args: string[], env?: Record<string, string>) => string) => void) {
  const dir = mkdtempSync(join(app, ".voice-test-"));
  try {
    cpSync(join(app, "scripts"), join(dir, "scripts"), { recursive: true });
    cpSync(join(app, "src/data/lessons"), join(dir, "src/data/lessons"), { recursive: true });
    writeFileSync(join(dir, "mock.mjs"), mock);
    run(dir, (script, args, env = {}) => execFileSync(process.execPath, [
      "--import", "./mock.mjs", "scripts/" + script + ".mjs", ...args,
    ], {
      cwd: dir, encoding: "utf8", stdio: "pipe",
      env: { ...process.env, MINIMAX_API_KEY: "fake", MINIMAX_VOICE_ID: "test-voice", MINIMAX_API_URL: "", ...env },
    }));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("米吴配音制作工具", () => {
  it("离线预览十课三十段，保留第一课 ending 与其他课 task 的命名", () => {
    fixture((dir, invoke) => {
      const env = { PREVIEW_ONLY: "1", MINIMAX_API_KEY: "" };
      const text = invoke("generate-audio", ["--part=all", "--dry-run"], env);
      expect(text.match(/^audio\/.+\.mp3 /gm)).toHaveLength(30);
      expect(text).toContain("lesson1-comic-ending.mp3 你来定暗号，我来猜！");
      expect(text).toContain("lesson2-comic-task.mp3 怎样把这声嘀拉长，音高还一样？");
      expect(text).toContain("lesson10-intro.mp3 欢迎来到原子小象实验展！");
      expect(invoke("design-voice", ["--dry-run"], env)).toContain("preview_text");
      expect(existsSync(join(dir, ".generated"))).toBe(false);
    });
  }, 15000);

  it("模拟音色设计和合成，试听文件与课程成品分开，错误响应不会覆盖原件", () => {
    fixture((dir, invoke) => {
      const voiceDir = invoke("design-voice", []).split("\n")[0].split("目录 ")[1];
      expect(readFileSync(join(voiceDir, "voice-id.txt"), "utf8")).toBe("test-voice");
      expect(existsSync(join(voiceDir, "preview.mp3"))).toBe(true);
      const args = ["--lesson=2", "--part=opening"];
      const file = "audio/lesson2-comic-opening.mp3";
      invoke("generate-audio", args);
      expect(existsSync(join(dir, ".generated", file))).toBe(true);
      const published = join(dir, "public", file);
      expect(existsSync(published)).toBe(false);
      invoke("generate-audio", [...args, "--write"]);
      expect(() => invoke("generate-audio", [...args, "--write"], { BAD_AUDIO: "1" })).toThrow();
      expect(readFileSync(published).toString("hex")).toBe("4944330000");
    });
  }, 15000);
});
