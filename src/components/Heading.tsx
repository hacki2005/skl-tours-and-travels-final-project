import { motion } from "motion/react";
import { joinClasses } from "../lib/utils";

export default function Heading({ children, as: Tag = "h2", className }: { children: string; as?: "h1" | "h2"; className?: string }) {
  return (
    <div className={className}>
      <Tag className="text-3xl font-extrabold md:text-5xl">{children}</Tag>
      <svg aria-hidden viewBox="0 0 120 10" preserveAspectRatio="none" className="mt-2 h-2.5 w-28 text-accent">
        <motion.path d="M2 6 Q 17 0 32 6 T 62 6 T 92 6 T 118 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9 }} />
      </svg>
    </div>
  );
}
