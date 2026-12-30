import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const workspace = resolve(import.meta.dirname, "../..");
const windows = process.platform === "win32";
const start = "dev --open --strictPort";
const cli = "exec vite --version";
const install = "install --frozen-lockfile --config.confirm-modules-purge=false";
const rebuild = `${install} --force`;

function runLauncher(dependencies: "ready" | "needs-install" | "missing-shim" | "broken") {
  const fixture = mkdtempSync(join(tmpdir(), "EV3 课程启动 "));
  try {
    const vite = join(fixture, "node_modules", "vite");
    mkdirSync(vite, { recursive: true });
    mkdirSync(join(fixture, "app", "scripts"), { recursive: true });
    for (const file of ["start.sh", "start.bat", "package.json", "app/scripts/ensure-dev-dependencies.mjs"]) {
      copyFileSync(join(workspace, file), join(fixture, file));
    }

    writeFileSync(join(vite, "package.json"), '{"type":"module","exports":"./index.js"}');
    writeFileSync(join(vite, "index.js"), String.raw`
import { appendFileSync, existsSync } from "node:fs";
export function transformWithEsbuild() {
  appendFileSync(new URL("../../commands.log", import.meta.url), "probe\n");
  const mode = process.env.EV3_TEST_DEPENDENCIES;
  if (mode === "broken" || (mode === "needs-install" && !existsSync(new URL("../../installed", import.meta.url)))) {
    throw new Error("Native dependency unavailable");
  }
}
`);

    writeFileSync(join(fixture, "pnpm-fixture.cjs"), String.raw`
const { spawnSync } = require("node:child_process");
const { appendFileSync, existsSync, writeFileSync } = require("node:fs");
const args = process.argv.slice(2);
switch (args[0]) {
  case "start":
    process.exitCode = spawnSync(require("./package.json").scripts.start, {
      shell: true, stdio: "inherit",
    }).status ?? 1;
    break;
  case "install":
    appendFileSync("commands.log", args.join(" ") + "\n");
    writeFileSync(args.includes("--force") ? "rebuilt" : "installed", "");
    break;
  case "--dir":
    appendFileSync("commands.log", args.slice(2).join(" ") + "\n");
    if (args[2] === "exec" && process.env.EV3_TEST_DEPENDENCIES === "missing-shim" && !existsSync("rebuilt")) {
      process.exitCode = 1;
    }
    break;
  default:
    process.exitCode = 1;
}
`);

    writeFileSync(join(fixture, "pnpm"), '#!/bin/sh\nexec "$EV3_TEST_NODE" "$PWD/pnpm-fixture.cjs" "$@"\n', { mode: 0o755 });
    writeFileSync(join(fixture, "pnpm.cmd"), '@"%EV3_TEST_NODE%" "%~dp0pnpm-fixture.cjs" %*\r\n');

    const { status, error, stderr } = spawnSync(windows ? "call start.bat" : "sh ./start.sh", {
      cwd: fixture,
      shell: true,
      encoding: "utf8",
      env: {
        ...process.env,
        EV3_TEST_NODE: process.execPath,
        EV3_TEST_DEPENDENCIES: dependencies,
        PATH: [fixture, process.env.PATH].join(delimiter),
      },
      timeout: 10_000,
    });
    if (error) throw error;
    const log = join(fixture, "commands.log");
    if (!existsSync(log)) throw new Error(`启动器未执行依赖检查。${stderr}`);
    const commands = readFileSync(log, "utf8").trim().split("\n");
    return { status, commands };
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
}

describe(windows ? "start.bat" : "start.sh", () => {
  it("本机依赖可用时直接启动 Vite", () => {
    expect(runLauncher("ready")).toEqual({ status: 0, commands: ["probe", cli, start] });
  });

  it("原生依赖不兼容时按锁文件安装，确认可用后启动 Vite", () => {
    expect(runLauncher("needs-install")).toEqual({
      status: 0,
      commands: ["probe", install, "probe", cli, start],
    });
  });

  it("常规安装后仍缺少 Vite 命令入口时重建依赖目录", () => {
    expect(runLauncher("missing-shim")).toEqual({
      status: 0,
      commands: ["probe", cli, install, "probe", cli, rebuild, "probe", cli, start],
    });
  });

  it("重建后依赖仍不可用时停止启动", () => {
    expect(runLauncher("broken")).toEqual({
      status: 1,
      commands: ["probe", install, "probe", rebuild, "probe"],
    });
  });
});
