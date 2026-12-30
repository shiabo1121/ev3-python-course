import { expect, test, type Locator } from "@playwright/test";

async function observe(deck: Locator, change?: string) {
  const reveal = deck.getByRole("button", { name: "查看结果" });
  await expect(reveal).toBeDisabled();
  const option = change && deck.getByRole("button", { name: change, exact: true });
  if (option) await expect(option).toBeDisabled();
  await deck.getByRole("button", { name: "我已举卡或口头猜过" }).click();
  if (option) {
    await expect(reveal).toBeDisabled();
    await option.click();
  }
  await reveal.click();
  const rest = deck.getByRole("button", { name: "看完整结果" });
  if (await rest.isVisible()) await rest.click();
}

const activities = [
  { id: 3, change: "两轮都用 −150", task: "300 毫秒", transfer: "500 毫秒", evidence: "半秒后就发出停止指令" },
  { id: 4, change: "右轮慢慢向前", task: "右轮 0", transfer: "右轮 +100", evidence: "等速反向，原地向左转" },
  { id: 5, change: "重复 3 次", task: "重复三整组", transfer: "每次 120°", evidence: "三条等长边在理想图里合上" },
  { id: 6, change: "目标 30°", task: "让指针转到原来的 0°", transfer: "目标 30°", evidence: "指针从 45° 回到 30°" },
  { id: 7, change: "取起 → 前进 → 放下", task: "取起样本", transfer: "arm_down()", evidence: "单独检查放下动作" },
  { id: 8, change: "数字 2", task: "把第 2 行改成红灯", transfer: "数字 3", evidence: "这次亮绿灯" },
  { id: 9, change: "left.stop()", task: "range(1)", transfer: "range(2)", evidence: "草稿在第二段后结束" },
  { id: 10, change: "地面巡逻", task: "单独试灯光", transfer: "嘀 → 灯 → OK", evidence: "按约定邀请观众来破谜" },
];

for (const { id, change, task, transfer, evidence } of activities) {
  test(`第 ${id} 课完成预测、两轮对照、搭档任务、代码和课末挑战`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto(`./#/lessons/${id}`);
    const deck = page.getByRole("region", { name: "米吴的实验任务" });
    const start = deck.getByRole("button", { name: "开始实验" });
    const next = deck.getByRole("button", { name: "下一幕" });
    const previous = deck.getByRole("button", { name: "上一幕" });
    const opening = deck.getByRole("figure", { name: "开场漫画" });
    const openingAudio = deck.locator(`audio[src$="lesson${id}-comic-opening.mp3"]`);
    const taskAudio = deck.locator(`audio[src$="lesson${id}-comic-task.mp3"]`);
    await expect(opening).toBeInViewport({ ratio: 1 });
    await expect(start).toBeInViewport({ ratio: 1 });
    await expect(deck.getByRole("progressbar", { name: "课件幕数" })).toHaveJSProperty("max", 6);
    await expect.poll(() => opening.getByRole("img").evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(openingAudio).toHaveJSProperty("paused", true);
    await opening.getByRole("button", { name: "听米吴说" }).click();
    await expect(openingAudio).toHaveJSProperty("paused", false);
    await expect(page.locator("video")).toBeHidden();
    if (id === 3) {
      await deck.getByRole("button", { name: "全屏演示" }).click();
      await page.keyboard.press("ArrowRight");
    } else {
      await start.click();
    }
    await expect(openingAudio).toHaveJSProperty("paused", true);
    await expect(next).toBeDisabled();

    await observe(deck);
    await next.click();
    await observe(deck, change);
    await next.click();
    const taskComic = deck.getByRole("figure", { name: "任务漫画" });
    await expect(taskComic).toBeVisible();
    await expect.poll(() => taskComic.getByRole("img").evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    await expect(taskAudio).toHaveJSProperty("paused", true);
    await taskComic.getByRole("button", { name: "听任务", exact: true }).click();
    await expect(taskAudio).toHaveJSProperty("paused", false);
    await observe(deck, task);
    await next.click();
    await expect(taskAudio).toHaveJSProperty("paused", true);
    const codeCard = deck.getByRole("button", { expanded: false }).first();
    await codeCard.click();
    await expect(deck.locator("code:visible").first()).toBeVisible();

    await previous.click();
    await expect(taskComic).toBeVisible();
    await expect(deck.getByRole("status")).toContainText("已记录口头或纸卡预测");
    await previous.click();
    await expect(deck.getByRole("status")).toContainText("已记录口头或纸卡预测");
    await expect(deck.getByRole("button", { name: "再试一次" })).toBeVisible();
    await next.click();
    await next.click();
    await next.click();
    await observe(deck, transfer);
    await expect(deck.getByText(evidence, { exact: false })).toBeVisible();
  });

  test(`第 ${id} 课的四段旁白均可跳转并加载字幕`, async ({ page }) => {
    await page.goto(`./#/lessons/${id}`);
    const panel = page.locator("details").filter({ hasText: "看米吴旁白动画" });
    const video = panel.locator("video");
    await panel.getByText("看米吴旁白动画", { exact: true }).click();
    const chapters = panel.getByRole("list").getByRole("button");
    await expect(chapters).toHaveCount(4);
    let previousTime = -1;
    for (const chapter of await chapters.all()) {
      await chapter.click();
      await expect(chapter).toHaveAttribute("aria-current", "step");
      await expect.poll(() => video.evaluate((el) => el.currentTime)).toBeGreaterThan(previousTime);
      previousTime = await video.evaluate((el) => el.currentTime);
    }
    await expect.poll(() => video.evaluate((el) => el.textTracks[0]?.cues?.length ?? 0)).toBeGreaterThan(8);
    if (id === 10) {
      await expect(page.getByRole("heading", { name: "原子小象实验展", exact: true })).toBeVisible();
      await expect.poll(() => video.evaluate((el) =>
        Array.from(el.textTracks[0]?.cues ?? [], (cue) => (cue as VTTCue).text).join("\n"),
      )).toContain("欢迎来到原子小象实验展！");
    }
    await video.evaluate((el) => { el.currentTime = el.duration - 0.3; });
    await expect.poll(() => video.evaluate((el) => el.ended)).toBe(true);
    await panel.getByText("看米吴旁白动画", { exact: true }).click();
    await expect(video).toHaveJSProperty("paused", true);
  });
}

test("草稿审查支持窄屏触摸、下载参考程序和打印讲义", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    await page.goto("./#/lessons/9");
    const deck = page.getByRole("region", { name: "米吴的实验任务" });
    await deck.getByRole("button", { name: "开始实验" }).tap();
    await expect(deck.locator("pre:visible")).toContainText("wait(500)");
    await deck.getByRole("button", { name: "发停止指令", exact: true }).tap();
    await deck.getByRole("button", { name: "查看结果" }).tap();
    await deck.getByRole("button", { name: "看完整结果" }).tap();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

    await page.getByText("完整旁白和任务资料", { exact: true }).click();
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("link", { name: "下载参考程序" }).click(),
    ]);
    expect(download.suggestedFilename()).toBe("lesson9.py");
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    expect(Buffer.concat(chunks).toString("utf8")).toContain("from pybricks.parameters import Color");

    await page.emulateMedia({ media: "print" });
    await expect(deck.getByRole("button", { name: "上一幕" })).toBeHidden();
    await expect(page.getByRole("heading", { name: "学生讲义" })).toBeVisible();
    await expect(page.getByText("提示词与AI代码审查单")).toBeVisible();
  } finally {
    await page.close();
  }
});

test("课件资源加载失败后可以重试，切换课程从开场重新开始", async ({ page }) => {
  const failedAsset = /lesson-06-experience-[^.]+\.json$/;
  await page.route(failedAsset, (route) => route.abort());
  await page.goto("./#/lessons/6");
  await expect(page.getByText("互动课件暂时无法加载。")).toBeVisible();
  await page.unroute(failedAsset);
  await page.getByRole("button", { name: "重新加载课件" }).click();

  const deck = page.getByRole("region", { name: "米吴的实验任务" });
  const start = deck.getByRole("button", { name: "开始实验" });
  await start.click();
  await expect(deck.getByRole("heading", { name: "先给当前位置贴 0°" })).toBeVisible();
  await page.getByRole("button", { name: /下一课/ }).click();
  await expect(page).toHaveURL(/#\/lessons\/7$/);
  await expect(start).toBeVisible();
  await expect(deck.getByRole("heading", { name: "泡沫样本在哪儿" })).toBeVisible();
});
