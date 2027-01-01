import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { MessageCircle } from "lucide-react";
import { content } from "../lib/content";
import { getWhatsAppLink } from "../services/whatsapp";
import Button from "./Button";
import Photo from "./Photo";

export default function Hero() {
  const { eyebrow, lines, text, primary, secondary, slides } = content.hero;
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const photoOffset = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 80]);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => setSlideIndex((current) => (current + 1) % slides.length), 4500);
    return () => clearInterval(timer);
  }, [reduceMotion, slides.length, slideIndex]);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-deep text-white">
      <div className="wrap grid items-center gap-10 pt-8 md:grid-cols-[7fr_5fr] md:pt-8">
        <div className="md:pb-10">
          <p className="font-semibold text-secondary">{eyebrow}</p>
          <h1 className="mt-4 text-[2.75rem] font-extrabold md:text-[clamp(2.5rem,8vh,4.25rem)]">
            {lines.map((line, lineIndex) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span className={`block ${lineIndex === lines.length - 1 ? "text-secondary" : ""}`} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.75, delay: lineIndex * 0.18, ease: [0.22, 1, 0.36, 1] }}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-md text-lg text-white/85">{text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={getWhatsAppLink()} variant="whatsapp"><MessageCircle aria-hidden size={20} />{primary}</Button>
            <Button to="/trips" variant="ghost">{secondary}</Button>
          </div>
        </div>

        {/* Arch frame, after the halls of Nayakkar Mahal */}
        <motion.div style={{ y: photoOffset }} className="mx-auto w-full max-w-sm self-end md:w-[min(100%,24rem,56vh)]">
          <motion.div initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} className="arch relative aspect-[4/5] overflow-hidden border-4 border-secondary">
            <AnimatePresence initial={false}>
              <motion.div key={slideIndex} className="absolute inset-0" initial={{ opacity: 0, scale: 1 }} animate={{ opacity: 1, scale: 1.08 }} exit={{ opacity: 0 }} transition={{ opacity: { duration: 1 }, scale: { duration: 6, ease: "linear" } }}>
                <Photo src={slides[slideIndex].src} alt={slides[slideIndex].alt} eager className="h-full w-full" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 px-3 pt-10 pb-1 text-center">
              <p className="font-display font-semibold">{slides[slideIndex].label}</p>
              <div className="flex justify-center">
                {slides.map((slide, index) => (
                  <button key={slide.label} type="button" aria-label={`Show ${slide.label}`} aria-pressed={index === slideIndex} onClick={() => setSlideIndex(index)} className="grid h-11 w-8 place-items-center">
                    <span className={`h-2 rounded-full bg-white transition-all ${index === slideIndex ? "w-6" : "w-2 opacity-60"}`} />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
