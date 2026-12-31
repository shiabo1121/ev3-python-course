import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const appRoot = fileURLToPath(new URL("../", import.meta.url));

export function loadVoiceConfig() {
  const file = path.join(appRoot, ".env");
  if (fs.existsSync(file)) process.loadEnvFile(file);
  if (!process.env.MINIMAX_API_KEY) throw new Error("请在 app/.env 中设置 MINIMAX_API_KEY，或使用 --dry-run 预览。");
}

export async function requestSpeech(endpoint, payload) {
  const url = new URL(endpoint);
  if (url.protocol !== "https:") throw new Error("MiniMax 服务地址需使用 HTTPS");
  const response = await fetch(url, {
    method: "POST",
    redirect: "error",
    headers: { Authorization: `Bearer ${process.env.MINIMAX_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(120000),
  });
  if (!response.ok) throw new Error(`MiniMax 请求失败，HTTP ${response.status}`);
  const result = await response.json();
  if (result.base_resp?.status_code !== 0) {
    throw new Error(`MiniMax 未完成请求，状态码 ${result.base_resp?.status_code ?? "未知"}。请检查模型、音色和账户额度。`);
  }
  return result;
}

export function decodeAudio(hex) {
  if (typeof hex !== "string" || !hex || hex.length % 2 !== 0 || /[^0-9a-f]/i.test(hex)) {
    throw new Error("未收到有效的十六进制音频");
  }
  const bytes = Buffer.from(hex, "hex");
  if (bytes.length < 4 || (bytes.toString("ascii", 0, 3) !== "ID3" && !(bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0))) {
    throw new Error("返回内容不是 MP3，已停止写入");
  }
  return bytes;
}

export async function speak(text) {
  const result = await requestSpeech(process.env.MINIMAX_API_URL || "https://api.minimax.cn/v1/t2a_v2", {
    model: "speech-2.8-turbo",
    text,
    stream: false,
    voice_setting: {
      voice_id: process.env.MINIMAX_VOICE_ID || "male-qn-qingse",
      speed: 0.95, vol: 1, pitch: 0, emotion: "happy",
    },
    audio_setting: { sample_rate: 32000, bitrate: 128000, format: "mp3", channel: 1 },
    output_format: "hex",
    language_boost: "Chinese",
  });
  return decodeAudio(result.data?.audio);
}
