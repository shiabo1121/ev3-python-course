import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
});

afterEach(() => {
  window.history.replaceState(null, "", "/");
});

// The first lazy route import may exceed Testing Library's 1 s default on a cold CI worker.
const lazyRoute = { timeout: 4000 };

describe("App 静态发布路由", () => {
  it("从子目录 Hash 地址直接进入课程详情", async () => {
    window.history.replaceState(null, "", "/ev3-python-course/#/lessons/1");

    render(<App />);

    expect((await screen.findAllByRole("heading", { level: 1, name: "原子小象的秘密信号" }, lazyRoute)).length).toBeGreaterThan(0);
    expect(window.location.pathname).toBe("/ev3-python-course/");
    expect(window.location.hash).toBe("#/lessons/1");
  });

  it("站内导航只修改 Hash，不请求课程静态路径", async () => {
    window.history.replaceState(null, "", "/ev3-python-course/");
    const user = userEvent.setup();
    render(<App />);

    await user.click(await screen.findByRole("link", { name: "查看课程目录" }, lazyRoute));

    expect(window.location.pathname).toBe("/ev3-python-course/");
    expect(window.location.hash).toBe("#/lessons");
  });
});
