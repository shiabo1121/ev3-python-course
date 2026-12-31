import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { expect, test } from "@playwright/test";

test("独立数学课在离线窄屏能重答，打印只保留学生任务", async ({ page, context }) => {
  const kit = resolve(import.meta.dirname, "../../../authoring");
  const folder = mkdtempSync(resolve(tmpdir(), "standalone-course-"));
  try {
    copyFileSync(resolve(kit, "example/course.json"), resolve(folder, "course.json"));
    execFileSync(process.execPath, [resolve(kit, "course.mjs"), "build", folder]);
    await context.setOffline(true);
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto(pathToFileURL(resolve(folder, "preview/index.html")).href);
    const lessons = page.getByRole("article");
    await expect(lessons).toHaveCount(3);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const answers = ["○ △", "○ ○ △", "第二组第三张"];
    const mistakes = ["△ ○", "△ ○ ○", "第三组第一张"];
    for (let i = 0; i < answers.length; i++) {
      const lesson = lessons.nth(i);
      const feedback = lesson.locator("output");
      await lesson.getByRole("button", { name: mistakes[i], exact: true }).click();
      await expect(feedback).toContainText("再想想");
      await lesson.getByRole("button", { name: answers[i], exact: true }).click();
      await expect(feedback).toContainText("答对了");
      await expect(lesson.locator("button[aria-pressed=true]")).toHaveText(answers[i]);
    }
    await page.getByRole("link", { name: /找回被换掉的邮票/ }).click();
    await expect(page).toHaveURL(/#lesson-03$/);
    await expect(page.locator("audio,video,img")).toHaveCount(0);
    await page.emulateMedia({ media: "print" });
    await expect(page.locator("button:visible,output:visible,details:visible")).toHaveCount(0);
    await expect(page.locator("article p.print:visible")).toHaveCount(3);
    await expect(page.getByText(/第二组第二张圆应换成三角/)).toHaveCount(0);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});
