import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const workspace = fileURLToPath(new URL("../../", import.meta.url));
const app = fileURLToPath(new URL("../", import.meta.url));

function runPnpm(command, stdio) {
  // Windows 的 pnpm 通常由 pnpm.cmd 提供。这里只传入固定命令。
  return spawnSync(`pnpm ${command}`, { cwd: workspace, shell: true, stdio });
}

function dependenciesReady(stdio) {
  // 导入 Vite 会加载 Rollup，运行一次转换则会实际启动 esbuild。
  const probe = spawnSync(process.execPath, ["--input-type=module", "-e", `
    import { transformWithEsbuild } from "vite";
    await transformWithEsbuild("", "startup.js");
  `], { cwd: app, stdio });

  // 从另一种系统复制来的 Vite 可能可加载，但缺少本机的命令入口。
  return probe.status === 0 && runPnpm("--dir app exec vite --version", stdio).status === 0;
}

function installDependencies(force = false) {
  const command = "install --frozen-lockfile --config.confirm-modules-purge=false";
  const result = runPnpm(force ? `${command} --force` : command, "inherit");
  if (result.error) console.error(result.error.message);
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (!dependenciesReady("ignore")) {
  console.log("正在按锁文件安装本机所需的课程依赖…");
  installDependencies();
  if (!dependenciesReady("ignore")) {
    console.log("正在重建现有依赖目录…");
    installDependencies(true);
    if (!dependenciesReady("inherit")) process.exitCode = 1;
  }
}
