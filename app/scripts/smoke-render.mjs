import path from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { createServer } from "vite";
import react from "@vitejs/plugin-react";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const server = await createServer({
  root: projectRoot,
  configFile: false,
  appType: "custom",
  logLevel: "error",
  plugins: [react()],
  resolve: { alias: { "@": path.join(projectRoot, "src") } },
  server: { middlewareMode: true },
});

function renderRoute(Component, pathName, routePath) {
  return renderToString(
    React.createElement(
      MemoryRouter,
      { initialEntries: [pathName] },
      React.createElement(
        Routes,
        null,
        React.createElement(Route, { path: routePath, element: React.createElement(Component) }),
      ),
    ),
  );
}

function assertIncludes(html, text, label) {
  if (!html.includes(text)) throw new Error(`${label} 未渲染预期文本：${text}`);
}

try {
  const LessonDetailPage = (await server.ssrLoadModule("/src/pages/LessonDetailPage.tsx")).default;
  const LessonListPage = (await server.ssrLoadModule("/src/pages/LessonListPage.tsx")).default;
  const HomePage = (await server.ssrLoadModule("/src/pages/HomePage.tsx")).default;

  const lessonSix = renderRoute(LessonDetailPage, "/lessons/6", "/lessons/:id");
  assertIncludes(lessonSix, "机械臂的角度刻度", "第 6 课");
  assertIncludes(lessonSix, "安全基准位", "第 6 课正文");

  const lessonSeven = renderRoute(LessonDetailPage, "/lessons/7", "/lessons/:id");
  assertIncludes(lessonSeven, "把样本送到实验室", "第 7 课");
  assertIncludes(lessonSeven, "逐个验证", "第 7 课正文");

  const lessonNine = renderRoute(LessonDetailPage, "/lessons/9", "/lessons/:id");
  assertIncludes(lessonNine, "AI代码审查清单", "第 9 课讲义");

  const invalidLesson = renderRoute(LessonDetailPage, "/lessons/1abc", "/lessons/:id");
  assertIncludes(invalidLesson, "课程未找到", "非法课程路由");

  const lessonList = renderRoute(LessonListPage, "/lessons", "/lessons");
  assertIncludes(lessonList, "我的学习进度", "课程列表进度");

  const home = renderRoute(HomePage, "/", "/");
  assertIncludes(home, "米吴科学冒险", "首页");
  assertIncludes(home, 'src="images/miwu/hero.webp"', "首页主图");

  console.log("页面冒烟测试通过：首页、课程列表、第 6/7/9 课及非法课程路由渲染正确。");
} finally {
  await server.close();
}
