import { FlaskConical } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#172444] py-12 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#ffcb57] text-[#172444]">
                <FlaskConical className="h-4 w-4" aria-hidden="true" />
              </div>
              <span className="font-bold text-white">米吴科学冒险</span>
            </div>
            <p className="text-sm leading-relaxed">
              和米吴、原子小象一起猜想、动手、找证据。适合小学低年级亲子共学。
            </p>
          </div>

          {/* Course Info */}
          <div>
            <h4 className="text-white font-semibold mb-3">课程信息</h4>
            <ul className="space-y-1.5 text-sm">
              <li>10 节机器人实验</li>
              <li>第 1 课约 15 分钟</li>
              <li>基于 Pybricks MicroPython</li>
            </ul>
          </div>

          {/* Hardware */}
          <div>
            <h4 className="text-white font-semibold mb-3">硬件平台</h4>
            <ul className="space-y-1.5 text-sm">
              <li>LEGO MINDSTORMS EV3</li>
              <li>大型电机 × 2（驱动轮）</li>
              <li>中型电机 × 1（机械臂）</li>
              <li>可选：触碰/颜色/超声波传感器</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-white/15 pt-5 text-sm">
          <p>米吴主题家庭学习改编 · 角色配音由 AI 合成</p>
          <a href="https://github.com/shiabo1121/ev3-python-course/blob/main/NOTICE.md" className="py-2 font-bold text-amber-200 underline underline-offset-4">仅限非商业用途</a>
          <a href="https://github.com/shiabo1121/ev3-python-course/issues/new?template=rights.md" className="py-2 underline underline-offset-4">如有侵权，请联系我删除</a>
        </div>
      </div>
    </footer>
  );
}
