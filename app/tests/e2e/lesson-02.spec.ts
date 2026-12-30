import { expect, test } from "@playwright/test";
import { lesson02 } from "../../src/data/lessons/lesson-02";

const openingAudio = 'audio[src$="lesson2-comic-opening.mp3"]';
const taskAudio = 'audio[src$="lesson2-comic-task.mp3"]';

test("回声站从开场走完六幕，先猜再换卡，返页保留对照", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("./#/lessons/2");
  const deck = page.getByRole("region", { name: "米吴的实验任务" });
  const opening = deck.getByRole("figure", { name: "开场漫画" });
  const start = deck.getByRole("button", { name: "开始实验" });
  const next = deck.getByRole("button", { name: "下一幕" });
  const previous = deck.getByRole("button", { name: "上一幕" });
  const play = deck.getByRole("button", { name: "播放两声", exact: true });
  const paper = deck.getByRole("button", { name: "用纸卡看示意" });

  await expect(opening).toBeInViewport({ ratio: 1 });
  await expect(start).toBeInViewport({ ratio: 1 });
  await expect(opening.getByRole("img")).toHaveAttribute("src", lesson02.experience.opening.image);
  await expect(deck.locator(openingAudio)).toHaveJSProperty("paused", true);
  await opening.getByRole("button", { name: "听米吴说" }).click();
  await expect(deck.locator(openingAudio)).toHaveJSProperty("paused", false);
  await deck.getByRole("button", { name: "全屏演示" }).click();
  await page.keyboard.press("ArrowRight");
  await expect(deck.locator(openingAudio)).toHaveJSProperty("paused", true);
  await expect(deck.getByRole("heading", { name: "换第一张数字卡" })).toBeFocused();

  const firstCard = deck.getByRole("button", { name: "把第 1 张换成 784" });
  await expect(firstCard).toBeDisabled();
  await expect(play).toBeDisabled();
  await expect(next).toBeDisabled();
  await deck.getByRole("button", { name: "高低变了", exact: true }).click();
  await expect(play).toBeDisabled();
  await firstCard.click();
  await play.click();
  await expect(deck.getByRole("region", { name: "这次 · 原声和新声" })).toBeHidden();
  await expect(deck.getByText("第二声更高，响得一样久。")).toBeVisible();
  await expect(deck.getByText("784 赫兹 · 500 毫秒")).toBeVisible();
  await page.keyboard.press("ArrowRight");

  await expect(deck.getByRole("heading", { name: "换第二张数字卡" })).toBeFocused();
  await deck.getByRole("button", { name: "长短变了", exact: true }).click();
  await deck.getByRole("button", { name: "把第 2 张换成 900" }).click();
  await play.click();
  await expect(deck.getByText("一样高，第二声更长。")).toBeVisible();
  await expect(deck.getByRole("region", { name: "刚才 · 换第一张卡" })).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(deck.getByRole("status")).toContainText("我的预测 · 高低变了");
  await next.click();
  await expect(deck.getByRole("status")).toContainText("我的预测 · 长短变了");
  await next.click();

  const task = deck.getByRole("figure", { name: "暗号任务漫画" });
  await expect(task.getByRole("img")).toHaveAttribute("src", "images/miwu/lesson-02-comic-task.webp");
  await expect(deck.locator(taskAudio)).toHaveJSProperty("paused", true);
  await task.getByRole("button", { name: "听暗号任务" }).click();
  await expect(deck.locator(taskAudio)).toHaveJSProperty("paused", false);
  await deck.getByRole("button", { name: "我已举卡或口头猜过" }).click();
  await deck.getByRole("button", { name: "把第 2 张换成 700" }).click();
  await paper.click();
  await expect(deck.getByText("587 赫兹 · 700 毫秒")).toBeVisible();
  await next.click();
  await expect(deck.locator(taskAudio)).toHaveJSProperty("paused", true);
  await deck.getByRole("button", { name: "给数字写上名字" }).click();
  await expect(deck.getByText("ev3.speaker.beep(frequency=523, duration=500)", { exact: true })).toBeVisible();
  await next.click();

  await deck.getByRole("button", { name: "长短变了", exact: true }).click();
  await deck.getByRole("button", { name: "把第 1 张换成 880" }).click();
  await deck.getByRole("button", { name: "把第 2 张换成 1000" }).click();
  await expect(deck.getByRole("button", { name: "把第 1 张换成 880" })).toHaveAttribute("aria-pressed", "false");
  await paper.click();
  await expect(deck.getByText("659 赫兹 · 1000 毫秒")).toBeVisible();
  await expect(deck.getByText(/通行信号完成/)).toBeVisible();
  await deck.getByRole("button", { name: "退出全屏" }).click();
  await previous.click();
  await expect(deck.getByText("ev3.speaker.beep(frequency=523, duration=500)", { exact: true })).toBeVisible();
});

test("回声站窄屏可换卡，旁白可按四段跳转并显示中文字幕", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    await page.goto("./#/lessons/2");
    const deck = page.getByRole("region", { name: "米吴的实验任务" });
    await deck.getByRole("button", { name: "开始实验" }).tap();
    await deck.getByRole("button", { name: "我已举卡或口头猜过" }).tap();
    await deck.getByRole("button", { name: "把第 1 张换成 784" }).tap();
    await deck.getByRole("button", { name: "用纸卡看示意" }).tap();
    await expect(deck.getByText("第二声更高，响得一样久。")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

    const panel = page.locator("details").filter({ hasText: "看米吴旁白动画" });
    const video = panel.locator("video");
    await panel.getByText("看米吴旁白动画", { exact: true }).click();
    await expect(panel.getByText(/做完预测和比较/)).toBeVisible();
    for (const { title, start } of lesson02.experience.narration.chapters) {
      const button = panel.getByRole("button", { name: new RegExp(title) });
      await button.tap();
      await expect(button).toHaveAttribute("aria-current", "step");
      await expect.poll(() => video.evaluate((element) => element.currentTime)).toBeGreaterThanOrEqual(start);
    }
    await expect.poll(() => video.evaluate((element) => element.textTracks[0]?.cues?.length ?? 0)).toBeGreaterThan(8);
    await video.evaluate((element) => { element.currentTime = element.duration - 0.4; });
    await expect.poll(() => video.evaluate((element) => element.ended)).toBe(true);
    await panel.getByText("看米吴旁白动画", { exact: true }).click();
    await expect(video).toHaveJSProperty("paused", true);
  } finally {
    await page.close();
  }
});
