import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import LessonSignalExperiment from "./LessonSignalExperiment";

function advanceStep() {
  act(() => vi.advanceTimersByTime(650));
}

function cards(label: string) {
  return within(screen.getByRole("list", { name: label })).getAllByRole("listitem");
}

describe("第一课的信号实验", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("记录猜测后才揭示 A，逐步显示结果并对照猜测", () => {
    vi.useFakeTimers();
    const onObserved = vi.fn();
    render(<LessonSignalExperiment onObserved={onObserved} />);

    const play = screen.getByRole("button", { name: "播放 A 信号" });
    expect(play).toBeDisabled();
    expect(cards("A 信号的动作顺序").map((step) => step.textContent)).toEqual(["第 1 步", "第 2 步", "第 3 步"]);

    fireEvent.click(screen.getByRole("button", { name: "嘀声先响" }));
    fireEvent.click(play);
    expect(cards("A 信号的动作顺序")[0]).toHaveTextContent("灯亮");
    expect(cards("A 信号的动作顺序")[1]).toHaveTextContent("第 2 步");
    expect(onObserved).not.toHaveBeenCalled();

    advanceStep();
    expect(cards("A 信号的动作顺序")[1]).toHaveTextContent("嘀声响");
    advanceStep();
    expect(cards("A 信号的动作顺序")[2]).toHaveTextContent("显示 OK");
    expect(screen.getByText(/我猜先「嘀声响」/)).toBeInTheDocument();
    expect(screen.getByText(/第一张卡是「灯亮」/)).toBeInTheDocument();
    expect(onObserved).toHaveBeenCalledOnce();
  });

  it("交换前两张卡后重新预测，换回时取消正在播放的旧结果", () => {
    vi.useFakeTimers();
    const onObserved = vi.fn();
    render(<LessonSignalExperiment swapCards onObserved={onObserved} />);

    const swap = screen.getByRole("button", { name: "交换前两张卡" });
    expect(screen.getByRole("button", { name: "灯先亮" })).toBeDisabled();
    fireEvent.click(swap);
    expect(cards("可以交换的动作卡").map((card) => card.textContent)).toEqual(["嘀声响", "灯亮", "显示 OK固定"]);

    const play = screen.getByRole("button", { name: "播放 B 信号" });
    expect(play).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "我已举卡或口头猜过" }));
    fireEvent.click(play);
    expect(cards("B 信号的动作顺序")[0]).toHaveTextContent("嘀声响");

    fireEvent.click(swap);
    advanceStep();
    advanceStep();
    expect(onObserved).not.toHaveBeenCalled();
    expect(screen.queryByRole("list", { name: "B 信号对照" })).not.toBeInTheDocument();
    fireEvent.click(swap);
    expect(screen.getByRole("button", { name: "播放 B 信号" })).toBeDisabled();
  });
});
