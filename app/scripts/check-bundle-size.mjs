import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assetsDirectory = path.join(appRoot, "dist/assets");
const limits = {
  javascript: 400 * 1024,
  css: 80 * 1024,
};

if (!fs.existsSync(assetsDirectory)) throw new Error("缺少 dist/assets，请先执行 pnpm build");

const totals = fs.readdirSync(assetsDirectory).reduce((result, file) => {
  if (file.startsWith("._")) return result;
  const size = fs.statSync(path.join(assetsDirectory, file)).size;
  if (file.endsWith(".js")) result.javascript += size;
  if (file.endsWith(".css")) result.css += size;
  return result;
}, { javascript: 0, css: 0 });

const failures = Object.entries(totals)
  .filter(([type, size]) => size > limits[type])
  .map(([type, size]) => `${type}: ${(size / 1024).toFixed(1)} KiB > ${(limits[type] / 1024).toFixed(0)} KiB`);

if (failures.length > 0) throw new Error(`构建体积超出预算：\n${failures.join("\n")}`);
console.log(`构建体积通过：JS ${(totals.javascript / 1024).toFixed(1)} KiB，CSS ${(totals.css / 1024).toFixed(1)} KiB。`);
