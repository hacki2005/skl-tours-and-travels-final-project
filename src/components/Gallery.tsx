import { useLayoutEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { content } from "../lib/content";
import Heading from "./Heading";
import Photo from "./Photo";

/** Desktop: slides sideways as you scroll. Phone: swipe. */
export default function Gallery() {
  const { galleryTitle, gallery } = content.home;
  const sectionRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measureRow = () => {
      const row = rowRef.current;
      const shouldPin = window.matchMedia("(min-width: 768px) and (min-height: 620px)").matches && !reduceMotion;
      setDistance(row && shouldPin ? Math.max(0, row.scrollWidth - row.clientWidth) : 0);
    };
    measureRow();
    window.addEventListener("resize", measureRow);
    return () => window.removeEventListener("resize", measureRow);
  }, [reduceMotion]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start 64px", "end end"] });
  const slideX = useSpring(useTransform(scrollYProgress, (progress) => -progress * distance), { stiffness: 200, damping: 35 });
  const pinned = distance > 0;

  return (
    <section ref={sectionRef} style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}>
      <div className={pinned ? "sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden" : "py-14"}>
        <div className="wrap">
          <Heading>{galleryTitle}</Heading>
          <motion.div ref={rowRef} style={{ x: pinned ? slideX : 0 }} className={`mt-8 flex gap-5 pb-3 ${pinned ? "" : "-mx-4 snap-x snap-mandatory scroll-px-4 overflow-x-auto px-4"}`}>
            {gallery.map((photo) => (
              <figure key={photo.label} className="w-[70%] shrink-0 snap-start md:w-80">
                <Photo src={photo.src} alt={photo.alt} className="arch aspect-[3/4] max-h-[55vh] w-full" />
                <figcaption className="mt-3 text-center font-display font-bold">{photo.label}</figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
