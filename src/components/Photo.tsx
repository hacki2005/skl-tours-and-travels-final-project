import { useState } from "react";
import { joinClasses } from "../lib/utils";
import type { Picture } from "../types/trip";

export default function Photo({ src, alt, className, eager }: Picture & { className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div role="img" aria-label={alt} className={joinClasses("bg-secondary/40", className)} />;
  return <img src={src} alt={alt} width={800} height={600} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} className={joinClasses("object-cover", className)} />;
}
