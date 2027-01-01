import { Suspense } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { motion } from "motion/react";
import { useScrollTop } from "../hooks/useScrollTop";
import Footer from "./Footer";
import Navbar from "./Navbar";
import QuickActions from "./QuickActions";

export default function Layout() {
  const { pathname } = useLocation();
  const outlet = useOutlet();
  useScrollTop();
  return (
    <div className="flex min-h-dvh flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3">Skip to content</a>
      <Navbar />
      <motion.main id="main" key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} className="min-h-screen flex-1">
        <Suspense fallback={null}>{outlet}</Suspense>
      </motion.main>
      <Footer />
      <QuickActions />
    </div>
  );
}
