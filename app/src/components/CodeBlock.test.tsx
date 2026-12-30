import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CodeBlock from "./CodeBlock";

describe("CodeBlock", () => {
  it("只解析受支持的硬件指令，不执行 Python", () => {
    const code = [
      "left.run(200)",
      "right.run(200)",
      "wait(1000)",
      'raise Exception("must never execute")',
    ].join("\n");

    render(<CodeBlock code={code} simulatable />);
    fireEvent.click(screen.getByRole("button", { name: /模拟预览/ }));

    expect(screen.getByText(/向前行驶/)).toBeInTheDocument();
    expect(screen.getByText(/约 1 秒/)).toBeInTheDocument();
    expect(screen.queryByText("must never execute", { selector: "p" })).not.toBeInTheDocument();
  });

  it("未识别指令时显示明确的空状态", () => {
    render(<CodeBlock code={'print("hello")'} simulatable />);
    fireEvent.click(screen.getByRole("button", { name: /模拟预览/ }));
    expect(screen.getByText("没有识别到可模拟的 EV3 硬件指令。")).toBeInTheDocument();
  });
});
