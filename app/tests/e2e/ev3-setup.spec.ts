import { expect, test } from "@playwright/test";

test("家长能核对系统卡和 USB 步骤，下载静音程序，再进入第 1 课", async ({ page, request }) => {
  await page.goto("./#/");
  await page.getByRole("link", { name: "真机准备", exact: true }).click();
  await expect(page).toHaveURL(/#\/ev3-setup$/);
  await expect(page.getByRole("heading", { name: "EV3 真机准备" })).toBeVisible();
  await expect(page.getByText(/烧录会清空所选磁盘/)).toBeVisible();
  await expect(page.getByRole("link", { name: "LEGO 镜像和视频" })).toHaveAttribute("href", /^https:\/\/education\.lego\.com\/.+python-for-ev3\/$/);
  await expect(page.getByRole("link", { name: "LEGO 扩展" })).toHaveAttribute("href", /lego-education\.ev3-micropython$/);

  const checklist = page.getByRole("checkbox");
  await expect(checklist).toHaveCount(5);
  for (const item of await checklist.all()) await item.check();
  await expect(page.getByRole("status")).toHaveText("已勾选 5 / 5 项");
  await checklist.first().uncheck();
  await expect(page.getByRole("status")).toHaveText("已勾选 4 / 5 项");
  const ready = page.getByRole("link", { name: "下载 ready.py" });
  await expect(ready).toHaveAttribute("download", "");
  const file = await request.get((await ready.getAttribute("href"))!);
  expect(file.ok()).toBeTruthy();
  expect(await file.text()).toContain('ev3.screen.print("READY")');
  await page.getByRole("link", { name: "去第 1 课发信号" }).click();
  await expect(page).toHaveURL(/#\/lessons\/1$/);
  await expect(page.getByText(/学习进度：已完成 0\/10 课/)).toBeVisible();
  await page.getByRole("link", { name: "真机准备与系统烧录" }).click();
  await expect(page.getByRole("status")).toHaveText("已勾选 0 / 5 项");
});

test("手机可以查连接故障，打印清单保留关机提示并隐藏操作按钮", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("./#/");
  await page.getByRole("button", { name: "打开导航菜单" }).click();
  await page.getByRole("link", { name: "真机准备", exact: true }).click();
  await page.getByText(/找不到设备，或 F5/).click();
  await expect(page.getByRole("link", { name: "查看全部排查步骤" })).toHaveAttribute("href", /EV3-SETUP\.md#故障排查$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await page.emulateMedia({ media: "print" });
  await expect(page.getByText(/Power Off/)).toBeVisible();
  await expect(page.locator("pre")).toContainText('ev3.screen.print("READY")');
  const qr = page.getByAltText("完整烧录教程二维码");
  await expect(qr).toBeVisible();
  await expect.poll(() => qr.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByRole("button", { name: "打印清单" })).toBeHidden();
  await expect(page.getByText("备份已确认，卡和线都准备好了")).toBeVisible();
});
