import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { content } from "../lib/content";

export default function Navbar() {
  const { pathname } = useLocation();
  const [isMenuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);
  const { business, navigation } = content;

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-white">
      <div className="wrap flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-extrabold text-primary">
          <img src={business.logo} alt="" width={56} height={48} className="h-12 w-14 object-contain" />
          <span className="text-sm leading-tight">{business.name}</span>
        </Link>
        <nav aria-label="Main" className="hidden gap-7 md:flex">
          {navigation.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === "/"} className="relative py-2 font-semibold">
              {({ isActive }) => (<>{label}{isActive && <motion.span layoutId="nav" className="absolute inset-x-0 -bottom-0.5 h-1 rounded-full bg-secondary" />}</>)}
            </NavLink>
          ))}
        </nav>
        <button type="button" onClick={() => setMenuOpen(!isMenuOpen)} aria-expanded={isMenuOpen} aria-label="Menu" className="grid h-11 w-11 place-items-center md:hidden">
          {isMenuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav aria-label="Mobile" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute inset-x-0 top-full bg-deep p-4 text-white shadow-xl md:hidden">
            {navigation.map(({ to, label }, index) => (
              <motion.div key={to} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
                <NavLink to={to} end={to === "/"} onClick={() => setMenuOpen(false)} className={({ isActive }) => `block py-3 font-display text-2xl font-bold ${isActive ? "text-secondary" : ""}`}>{label}</NavLink>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
