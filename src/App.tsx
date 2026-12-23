import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";

const pages = {
  "/menu": lazy(() => import("./pages/Menu")),
  "/book-table": lazy(() => import("./pages/BookTable")),
  "/order": lazy(() => import("./pages/Order")),
  "/track": lazy(() => import("./pages/Track")),
  "/about": lazy(() => import("./pages/About")),
  "/contact": lazy(() => import("./pages/Contact")),
};

export default function App() {
  const { pathname } = useLocation();
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {Object.entries(pages).map(([path, Page]) => (
          <Route key={path} path={path} element={
            <Suspense key={pathname} fallback={<div role="status" aria-label="Loading" className="mx-auto my-12 h-72 max-w-6xl animate-pulse rounded-3xl bg-peach" />}><Page /></Suspense>} />
        ))}
        <Route path="*" element={<p className="px-4 py-24 text-center text-xl">Page nahi mila.</p>} />
      </Route>
    </Routes>
  );
}
