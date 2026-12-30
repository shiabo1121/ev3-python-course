import { render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { describe, expect, it } from "vitest";
import LessonDetailPage from "./LessonDetailPage";

function renderLesson(id: number) {
  return render(
    <MemoryRouter initialEntries={[`/lessons/${id}`]}>
      <Routes>
        <Route path="/lessons/:id" element={<LessonDetailPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe("LessonDetailPage 教师备课信息", () => {
  it("展示课时、分层任务、安全清单和实机验证状态", () => {
    renderLesson(6);

    const preparation = screen.getByRole("region", { name: "教师备课与安全" });
    expect(within(preparation).getByText("课时安排")).toBeInTheDocument();
    expect(within(preparation).getByText("常见易错点")).toBeInTheDocument();
    expect(within(preparation).getByText("基础支持")).toBeInTheDocument();
    expect(within(preparation).getByText("运行前安全清单")).toBeInTheDocument();
    expect(within(preparation).getByText("仍需真实EV3验证")).toBeInTheDocument();
    expect(within(preparation).getByText(/reset_angle\(0\)会自动找到机械零点/)).toBeInTheDocument();
  });

  it("在AI课展示隐私规则和完整审查单", () => {
    renderLesson(9);

    expect(screen.getByText("提示词与AI代码审查单")).toBeInTheDocument();
    expect(screen.getAllByText(/不向AI输入姓名、学校、照片、联系方式/).length).toBeGreaterThan(0);
    expect(screen.getByText(/循环次数有限吗/)).toBeInTheDocument();
  });
});

describe("LessonDetailPage 米吴旁白", () => {
  it("第一课请孩子当实验搭档，并留下回声站的问题", () => {
    renderLesson(1);

    expect(screen.getByText("听米吴说 · 原子小象的秘密信号")).toBeInTheDocument();
    const narration = screen.getByRole("region", { name: "米吴旁白稿" });
    expect(within(narration).getByText(/我是米吴！.*你愿意当我的实验搭档/)).toBeInTheDocument();
    expect(within(narration).getByText(/下一站是回声站.*只剩嘀声/)).toBeInTheDocument();
  });

  it("实验展揭晓第一课的谜题，再由孩子邀请下一位搭档", () => {
    renderLesson(10);

    const narration = screen.getByRole("region", { name: "米吴旁白稿" });
    expect(within(narration).getByText(/第一站那两条结尾都是 OK 的消息/)).toBeInTheDocument();
    expect(within(narration).getByText(/轮到你发出邀请啦.*叫下一位搭档来破谜/)).toBeInTheDocument();
  });
});

describe("第 2 至第 10 课互动课件", () => {
  it.each([2, 3, 4, 5, 6, 7, 8, 9, 10])("第 %i 课提供开场和教师观察点", (id) => {
    renderLesson(id);

    const deck = screen.getByRole("region", { name: "米吴的实验任务" });
    expect(within(deck).getByRole("figure", { name: "开场漫画" })).toBeInTheDocument();
    expect(within(deck).getByRole("button", { name: "开始实验" })).toBeEnabled();
    expect(screen.getByText("互动课件观察点")).toBeInTheDocument();
  });
});
