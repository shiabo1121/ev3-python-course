import { expect, test } from "@playwright/test";

test("学生可以完成一课并在刷新后保留进度", async ({ page }) => {
  await page.goto("./#/");
  await expect(page.getByRole("heading", { name: "米吴科学冒险", exact: true })).toBeVisible();
  await expect.poll(() => page.getByRole("img", { name: "米吴和原子小象在实验台旁观察 EV3" })
    .evaluate((element) => (element as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await page.getByRole("link", { name: "查看课程目录" }).click();
  await expect(page).toHaveURL(/#\/lessons/);

  await page.getByRole("link", { name: /第1课/ }).first().click();
  await expect(page.getByRole("heading", { name: "原子小象的秘密信号" })).toBeVisible();
  await page.getByRole("button", { name: "标记为已完成" }).click();
  await expect(page.getByRole("button", { name: "已完成本课" })).toBeVisible();

  await page.reload();
  await expect(page.getByRole("button", { name: "已完成本课" })).toBeVisible();

  await page.getByRole("link", { name: "课程目录" }).first().click();
  await expect(page.getByText("1/10 · 10%")).toBeVisible();
});

test("课程资源请求不返回 404", async ({ page }) => {
  const missingAssets = [];
  page.on("response", (response) => {
    if (response.status() === 404 && /\.(?:webp|jpg|png|mp3)$/.test(response.url())) missingAssets.push(response.url());
  });
  await page.goto("./#/lessons/1");
  await page.locator("img").last().scrollIntoViewIfNeeded();
  await expect.poll(() => missingAssets).toEqual([]);
});

test("首页可以直接进入米吴试课并获取完整任务资料", { tag: "@desktop-launcher" }, async ({ page, request }) => {
  await page.goto("./#/");
  await page.getByRole("link", { name: "开始第 1 课" }).click();
  await expect(page).toHaveURL(/#\/lessons\/1$/);
  await expect(page.getByRole("region", { name: "米吴的实验任务" })).toBeVisible();
  await expect(page.getByRole("link", { name: "下载 A4 任务卡" })).toBeHidden();
  const lessonResources = page.locator("details").filter({ hasText: "完整旁白和任务资料" });
  await lessonResources.getByText("完整旁白和任务资料", { exact: true }).click();
  await expect(lessonResources.getByRole("button", { name: "播放课程音频" })).toBeVisible();
  for (const [label, signature] of [
    ["下载 A4 任务卡", "%PDF-"],
    ["下载 A 版程序", "#!/usr/bin/env pybricks-micropython"],
    ["下载 B 版程序", "#!/usr/bin/env pybricks-micropython"],
  ]) {
    const href = await page.getByRole("link", { name: label }).getAttribute("href");
    expect(href).toBeTruthy();
    const response = await request.get(href!);
    expect(response.ok()).toBeTruthy();
    expect((await response.text()).startsWith(signature)).toBeTruthy();
  }
});

test("电脑和投影可走完六幕，预测、换卡并用新动作卡练习", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("./#/lessons/1");
  const experiment = page.getByRole("region", { name: "米吴的实验任务" });
  const opening = experiment.getByRole("figure", { name: "开场漫画" });
  const advance = experiment.getByRole("button", { name: "下一幕" });
  const progress = experiment.getByRole("progressbar", { name: "课件幕数" });
  await expect(opening).toBeInViewport({ ratio: 1 });
  await expect(experiment.getByRole("button", { name: "开始实验" })).toBeInViewport({ ratio: 1 });

  const openingAudio = opening.locator("audio");
  const openingClip = await openingAudio.elementHandle();
  await expect(openingAudio).toHaveJSProperty("paused", true);
  await opening.getByRole("button", { name: "听米吴说" }).click();
  await expect(openingAudio).toHaveJSProperty("paused", false);
  await experiment.getByRole("button", { name: "全屏演示" }).click();
  await expect(experiment.getByRole("button", { name: "退出全屏" })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(progress).toHaveAttribute("aria-valuenow", "2");
  await expect(opening).toBeHidden();
  await expect.poll(() => openingClip.evaluate((audio) => audio.paused)).toBe(true);
  await expect(experiment.getByRole("heading", { name: "先猜，再看 A" })).toBeFocused();

  const playA = experiment.getByRole("button", { name: "播放 A 信号" });
  const stepsA = experiment.getByRole("list", { name: "A 信号的动作顺序" }).getByRole("listitem");
  await expect(advance).toBeDisabled();
  await expect(playA).toBeDisabled();
  await expect(stepsA).toHaveText(["第 1 步", "第 2 步", "第 3 步"]);
  await experiment.getByRole("button", { name: "灯先亮" }).click();
  await playA.click();
  await expect(stepsA).toHaveText(["灯亮", "嘀声响", "显示 OK"]);
  await expect(experiment.getByText(/我猜先「灯亮」/)).toBeVisible();
  await advance.click();

  const cards = experiment.getByRole("list", { name: "可以交换的动作卡" }).getByRole("listitem");
  await expect(cards).toHaveText(["灯亮", "嘀声响", /显示 OK.*固定/]);
  await experiment.getByRole("button", { name: "交换前两张卡" }).click();
  await expect(cards).toHaveText(["嘀声响", "灯亮", /显示 OK.*固定/]);
  await experiment.getByRole("button", { name: "我已举卡或口头猜过" }).click();
  await experiment.getByRole("button", { name: "播放 B 信号" }).click();
  const comparisonA = experiment.getByRole("list", { name: "A 信号对照" }).getByRole("listitem");
  const comparisonB = experiment.getByRole("list", { name: "B 信号对照" }).getByRole("listitem");
  await expect(comparisonA).toHaveText(["灯亮", "嘀声响", "显示 OK"]);
  await expect(comparisonB).toHaveText(["嘀声响", "灯亮", "显示 OK"]);
  await experiment.getByRole("button", { name: "只看第一步" }).click();
  await expect(comparisonA).toHaveText(["灯亮"]);
  await expect(comparisonB).toHaveText(["嘀声响"]);
  await advance.click();

  const ending = experiment.getByRole("figure", { name: "暗号任务漫画" });
  await expect(ending.locator("audio")).toHaveJSProperty("paused", true);
  await ending.getByRole("button", { name: "听暗号任务" }).click();
  await expect(ending.locator("audio")).toHaveJSProperty("paused", false);
  await experiment.getByRole("button", { name: "模拟发送 A" }).click();
  const received = experiment.getByRole("list", { name: "接收员看到的信号" }).getByRole("listitem");
  await expect(received).toHaveText(["灯亮", "嘀声响", "显示 OK"]);
  await advance.click();
  await experiment.getByRole("button", { name: "灯亮", exact: true }).click();
  const codeCard = experiment.getByRole("listitem").filter({ hasText: "ev3.light.off()" });
  await expect(codeCard.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  await expect(codeCard).toContainText("wait(350)");
  await advance.click();

  await expect(progress).toHaveAttribute("aria-valuenow", "6");
  await experiment.getByRole("button", { name: "短嘀", exact: true }).click();
  await expect(experiment.getByRole("status")).toContainText("试着换一张卡");
  await experiment.getByRole("button", { name: "长嘀", exact: true }).click();
  await expect(experiment.getByRole("status")).toContainText("下一站是回声站");
  await experiment.getByRole("button", { name: "退出全屏" }).click();
  await expect(experiment.getByRole("button", { name: "全屏演示" })).toBeVisible();

  await page.emulateMedia({ media: "print" });
  await expect(progress).toBeHidden();
  await expect(page.getByRole("region", { name: "米吴的实验任务" }).getByText(/帮我给两条秘密信号定个意思/)).toBeVisible();
  await expect(page.getByText("米吴的信号实验记录")).toBeVisible();
  await expect(page.getByRole("heading", { name: "完整代码 · A 版" })).toBeVisible();
});

test("窄屏可触摸翻页，且不出现横向滚动", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    await page.goto("./#/lessons/1");
    const experiment = page.getByRole("region", { name: "米吴的实验任务" });
    await expect(experiment.getByRole("figure", { name: "开场漫画" })).toBeInViewport();
    await experiment.getByRole("button", { name: "开始实验" }).tap();
    await experiment.getByRole("button", { name: "我已举卡或口头猜过" }).tap();
    await experiment.getByRole("button", { name: "播放 A 信号" }).tap();
    await experiment.getByRole("button", { name: "下一幕" }).tap();
    await experiment.getByRole("button", { name: "交换前两张卡" }).tap();
    await experiment.getByRole("button", { name: "嘀声先响" }).tap();
    await experiment.getByRole("button", { name: "播放 B 信号" }).tap();
    await expect(experiment.getByRole("list", { name: "B 信号对照" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    await experiment.getByRole("button", { name: "上一幕" }).tap();
    await expect(experiment.getByRole("heading", { name: "先猜，再看 A" })).toBeVisible();
  } finally {
    await page.close();
  }
});

test("第一课旁白动画能选幕播放并显示中文字幕", async ({ page }) => {
  await page.goto("./#/lessons/1");
  const panel = page.locator("details").filter({ hasText: "看米吴旁白动画" });
  const video = panel.locator("video");
  await expect(video).toBeHidden();
  await panel.getByText("看米吴旁白动画", { exact: true }).click();
  await expect(video).toBeVisible();
  await expect(video).toHaveJSProperty("paused", true);

  await expect(panel.getByRole("button", { name: /收到两条消息/ })).toBeVisible();
  await expect(panel.getByRole("button", { name: /给信号定暗号/ })).toBeVisible();
  await expect(panel.getByRole("button", { name: /前往回声站/ })).toBeVisible();
  const demo = panel.getByRole("button", { name: /排好动作卡/ });
  await demo.click();
  await expect(demo).toHaveAttribute("aria-current", "step");
  await expect(video).toHaveJSProperty("paused", false);
  await expect.poll(() => video.evaluate((element) => element.currentTime)).toBeGreaterThan(18.42);
  await expect.poll(() => video.evaluate((element) => element.textTracks[0]?.cues?.length ?? 0)).toBe(17);
  await expect.poll(() => video.evaluate((element) =>
    Array.from(element.textTracks[0]?.cues ?? [], (cue) => (cue as VTTCue).text).join("\n"),
  )).toContain("原子小象请我");

  await panel.getByText("看米吴旁白动画", { exact: true }).click();
  await expect(video).toBeHidden();
  await expect(video).toHaveJSProperty("paused", true);
});

test("未知 Hash 地址显示专用 404 页面", async ({ page }) => {
  await page.goto("./#/not-a-course");
  await expect(page.getByRole("heading", { name: "页面走丢了" })).toBeVisible();
  await page.getByRole("link", { name: "返回课程目录" }).click();
  await expect(page).toHaveURL(/#\/lessons$/);
});
