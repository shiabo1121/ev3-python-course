import { expect, test } from "@playwright/test";

test("从首页进入创作手记，看三视图、复制提示词、听对白和旁白", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("./#/");
  await page.getByRole("link", { name: "创作手记" }).click();
  await expect(page).toHaveURL(/#\/making-of$/);
  await expect(page.getByRole("heading", { name: "让米吴开口提问" })).toBeVisible();
  for (const character of ["米吴", "原子小象"]) {
    const image = page.getByRole("img", { name: character + "的正面、侧面和背面" });
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(500);
  }
  await page.getByText("原子小象三视图提示词").click();
  await page.getByRole("button", { name: "复制提示词" }).click();
  await expect(page.getByText("已复制")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("没有手和手臂");

  const opening = page.getByRole("article").filter({ hasText: "开场格" });
  const task = page.getByRole("article").filter({ hasText: "任务格" });
  await opening.getByRole("button", { name: "声音更高，就一定响得更久吗？" }).click();
  await expect(opening.locator("audio")).toHaveJSProperty("paused", false);
  await task.getByRole("button", { name: "怎样把这声嘀拉长，音高还一样？" }).click();
  await expect(task.locator("audio")).toHaveJSProperty("paused", false);
  await expect(opening.locator("audio")).toHaveJSProperty("paused", true);
  await page.getByRole("button", { name: "播放课程音频" }).click();
  await expect(task.locator("audio")).toHaveJSProperty("paused", true);
  await page.getByText("看米吴旁白动画", { exact: true }).click();
  await page.getByRole("button", { name: /两次只换一张卡/ }).click();
  await expect.poll(() => page.locator("video").evaluate((el) => el.currentTime)).toBeGreaterThanOrEqual(19.7);
  await expect(page.locator('audio[src$="lesson2-intro.mp3"]')).toHaveJSProperty("paused", true);
  await page.getByRole("link", { name: "去回声站做实验" }).click();
  await expect(page).toHaveURL(/#\/lessons\/2$/);
});

test("创作手记在手机菜单可达，命令和图片不撑宽页面", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 790 });
  await page.goto("./#/");
  await page.getByRole("button", { name: "打开导航菜单" }).click();
  await page.getByRole("link", { name: "创作手记" }).click();
  await page.getByText("查看这一格的提示词").first().click();
  await expect(page.getByText(/木板遮住灯/)).toBeVisible();
  await expect(page.getByRole("link", { name: "完整制作指南" })).toHaveAttribute("href", /MAKING-OF\.md$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});
