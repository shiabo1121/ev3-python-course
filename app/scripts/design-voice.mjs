#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { appRoot, decodeAudio, loadVoiceConfig, requestSpeech } from "./minimax.mjs";

const { values } = parseArgs({ options: {
  "dry-run": { type: "boolean" },
  prompt: { type: "string" },
  text: { type: "string" },
} });

const payload = {
  prompt: values.prompt ?? "普通话青年男声，清亮自然，像在实验桌边邀请搭档一起找线索。语速略慢，数字咬字清楚，疑问句尾轻轻上扬，留出思考停顿。",
  preview_text: values.text ?? "实验搭档，你来了！声音更高，就一定响得更久吗？先把时间卡留在五百毫秒，我们只换一张卡。",
};

async function main() {
  if (!payload.prompt.trim() || !payload.preview_text.trim() || payload.preview_text.length > 500) {
    throw new Error("请填写音色描述和 1 到 500 字的试听台词");
  }
  if (values["dry-run"]) {
    console.log(JSON.stringify(payload, null, 2));
    return;
  }
  loadVoiceConfig();
  const dir = path.join(appRoot, ".generated");
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const response = await requestSpeech("https://api.minimax.cn/v1/voice_design", payload);
  if (!response.voice_id || typeof response.voice_id !== "string") throw new Error("没有返回音色 ID");
  const output = fs.mkdtempSync(path.join(dir, "voice-"));
  fs.writeFileSync(path.join(output, "voice-id.txt"), response.voice_id, { mode: 0o600 });
  console.log("音色 ID 保存在私有预览目录", output);
  fs.writeFileSync(path.join(output, "preview.mp3"), decodeAudio(response.trial_audio));
  console.log("试听 preview.mp3，满意后将 voice-id.txt 中的值填入 app/.env 的 MINIMAX_VOICE_ID。");
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
