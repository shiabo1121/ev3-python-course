import { lazy, Suspense, useEffect } from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const HomePage = lazy(() => import("@/pages/HomePage"));
const LessonListPage = lazy(() => import("@/pages/LessonListPage"));
const LessonDetailPage = lazy(() => import("@/pages/LessonDetailPage"));
const Ev3SetupPage = lazy(() => import("@/pages/Ev3SetupPage"));
const MakingOfPage = lazy(() => import("@/pages/MakingOfPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

function PageLoader() {
  return (
    <div className="mx-auto min-h-[70vh] max-w-5xl animate-pulse px-4 py-12" role="status" aria-label="页面加载中">
      <div className="mb-8 h-10 w-52 rounded-xl bg-gray-200" />
      <div className="grid gap-4 md:grid-cols-2">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="h-40 rounded-2xl bg-gray-100" />
        ))}
      </div>
      <span className="sr-only">正在加载课程内容</span>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/lessons" element={<LessonListPage />} />
              <Route path="/lessons/:id" element={<LessonDetailPage />} />
              <Route path="/ev3-setup" element={<Ev3SetupPage />} />
              <Route path="/making-of" element={<MakingOfPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;
