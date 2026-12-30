import { ArrowLeft, Bot } from "lucide-react";
import { Link } from "react-router-dom";

interface NotFoundPageProps {
  title?: string;
  description?: string;
}

export default function NotFoundPage({
  title = "页面走丢了",
  description = "机器人没有找到这条路线，请返回课程目录重新出发。",
}: NotFoundPageProps) {
  return (
    <div className="min-h-[70vh] bg-gradient-to-b from-blue-50/60 to-white px-4 py-20">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-xl shadow-blue-500/20">
          <Bot className="h-10 w-10 text-white" aria-hidden="true" />
        </div>
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.3em] text-blue-500">404</p>
        <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
        <p className="mx-auto mt-3 max-w-md text-gray-600">{description}</p>
        <Link
          to="/lessons"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          返回课程目录
        </Link>
      </div>
    </div>
  );
}
