import { useMemo, useState, type ReactNode } from "react";
import { Bot, Check, Copy, Play, X } from "lucide-react";

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  simulatable?: boolean;
}

interface SimulationEvent {
  label: string;
  detail: string;
  tone: string;
}

const PYTHON_TOKEN_PATTERN = /(#.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(def|class|import|from|if|elif|else|for|while|return|True|False|None|and|or|not|in|is|as|try|except|finally|with|yield|lambda|global|nonlocal|assert|break|continue|del|pass|raise)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)(?=\s*\()/g;

function highlightPythonLine(line: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let cursor = 0;

  for (const match of line.matchAll(PYTHON_TOKEN_PATTERN)) {
    const index = match.index ?? 0;
    if (index > cursor) nodes.push(line.slice(cursor, index));

    const className = match[1]
      ? "text-gray-400 italic"
      : match[2]
        ? "text-green-400"
        : match[3]
          ? "text-pink-400 font-medium"
          : match[4]
            ? "text-amber-400"
            : "text-blue-300";

    nodes.push(
      <span className={className} key={`${index}-${match[0]}`}>
        {match[0]}
      </span>,
    );
    cursor = index + match[0].length;
    if (match[1]) break;
  }

  if (cursor < line.length) nodes.push(line.slice(cursor));
  return nodes;
}

function firstArguments(line: string) {
  return line.match(/\((.*)\)/)?.[1]?.trim() ?? "";
}

function buildSimulationEvents(code: string): SimulationEvent[] {
  const events: SimulationEvent[] = [];
  let leftSpeed: number | undefined;
  let rightSpeed: number | undefined;

  for (const rawLine of code.split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;

    const leftMatch = line.match(/^left\.run\((-?\d+)/);
    const rightMatch = line.match(/^right\.run\((-?\d+)/);
    if (leftMatch) leftSpeed = Number(leftMatch[1]);
    if (rightMatch) rightSpeed = Number(rightMatch[1]);

    if (line.startsWith("wait(") && leftSpeed !== undefined && rightSpeed !== undefined) {
      const duration = Number(firstArguments(line));
      const direction = leftSpeed > 0 && rightSpeed > 0
        ? "向前行驶"
        : leftSpeed < 0 && rightSpeed < 0
          ? "向后行驶"
          : leftSpeed > rightSpeed
            ? "向右转向"
            : "向左转向";
      events.push({
        label: direction,
        detail: `左轮 ${leftSpeed}，右轮 ${rightSpeed}，约 ${Number.isFinite(duration) ? duration / 1000 : "?"} 秒`,
        tone: "bg-blue-500",
      });
      continue;
    }

    if (line.includes("arm.reset_angle(")) {
      events.push({ label: "机械臂归零", detail: `将当前位置设为 ${firstArguments(line)}°`, tone: "bg-orange-500" });
    } else if (line.includes("arm.run_target(")) {
      events.push({ label: "机械臂移动", detail: firstArguments(line), tone: "bg-orange-500" });
    } else if (line.includes("speaker.beep(")) {
      events.push({ label: "扬声器发声", detail: firstArguments(line) || "默认提示音", tone: "bg-pink-500" });
    } else if (line.includes("light.on(")) {
      events.push({ label: "指示灯变化", detail: firstArguments(line), tone: "bg-emerald-500" });
    } else if (line.includes("screen.print(")) {
      events.push({ label: "屏幕显示", detail: firstArguments(line), tone: "bg-violet-500" });
    }

    if (line === "left.stop()") leftSpeed = undefined;
    if (line === "right.stop()") rightSpeed = undefined;
  }

  return events.slice(0, 16);
}

export default function CodeBlock({
  code,
  language = "python",
  filename,
  simulatable = false,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [showSimulation, setShowSimulation] = useState(false);
  const simulationEvents = useMemo(() => buildSimulationEvents(code), [code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block print-break-inside-avoid rounded-xl overflow-hidden bg-[#1e1e2e] border border-gray-700/50 shadow-lg">
      <div className="code-toolbar flex items-center justify-between gap-3 px-4 py-2.5 bg-[#181825] border-b border-gray-700/50">
        <div className="flex min-w-0 items-center gap-2">
          <div className="hidden sm:flex gap-1.5" aria-hidden="true">
            <div className="w-3 h-3 rounded-full bg-red-400/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
            <div className="w-3 h-3 rounded-full bg-green-400/80" />
          </div>
          {filename && <span className="truncate text-xs text-gray-400 sm:ml-2 font-mono">{filename}</span>}
          <span className="text-xs text-gray-500 font-mono">{language}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {simulatable && (
            <button
              type="button"
              onClick={() => setShowSimulation((value) => !value)}
              className="print-hide flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-blue-200 hover:text-white hover:bg-blue-500/20 transition-all"
              aria-expanded={showSimulation}
            >
              {showSimulation ? <X className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {showSimulation ? "关闭预览" : "模拟预览"}
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="print-hide flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs text-gray-400 hover:text-white hover:bg-gray-700/50 transition-all"
            aria-label={copied ? "代码已复制" : "复制代码"}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "已复制" : "复制"}
          </button>
        </div>
      </div>

      {showSimulation && (
        <div className="print-hide border-b border-blue-400/20 bg-gradient-to-br from-blue-950/80 to-indigo-950/80 p-4 text-blue-50">
          <div className="mb-3 flex items-start gap-2">
            <Bot className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
            <div>
              <p className="text-sm font-semibold">EV3 教学模拟预览</p>
              <p className="mt-0.5 text-xs leading-relaxed text-blue-200/75">
                按源码顺序展示可识别的硬件指令；不执行 Python 函数、循环或真实端口通信，下载到机器人前仍需检查与实测。
              </p>
            </div>
          </div>
          {simulationEvents.length > 0 ? (
            <ol className="grid gap-2 sm:grid-cols-2">
              {simulationEvents.map((event, index) => (
                <li key={`${event.label}-${index}`} className="flex gap-2 rounded-lg bg-white/5 p-2.5 text-xs">
                  <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${event.tone}`} />
                  <span>
                    <strong className="block text-blue-50">{index + 1}. {event.label}</strong>
                    <span className="text-blue-200/70">{event.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="rounded-lg bg-white/5 p-3 text-xs text-blue-200">没有识别到可模拟的 EV3 硬件指令。</p>
          )}
        </div>
      )}

      <pre className="overflow-x-auto p-3 text-gray-100" tabIndex={0} aria-label={filename ? `${filename} 代码` : "Python 代码"}>
        <code>
          {code.split("\n").map((line, index) => {
            const highlighted = highlightPythonLine(line);
            return (
              <span className="flex min-w-max" key={`${index}-${line}`}>
                <span className="inline-block w-8 flex-shrink-0 select-none pr-3 text-right font-mono text-sm text-gray-600" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="whitespace-pre font-mono text-sm">{highlighted.length ? highlighted : " "}</span>
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
