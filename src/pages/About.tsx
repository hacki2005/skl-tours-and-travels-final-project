import { content } from "../lib/content";
import Heading from "../components/Heading";
import Photo from "../components/Photo";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";

export default function About() {
  const { about, business, hero } = content;
  return (
    <div className="wrap pt-10">
      <Seo {...content.seo.about} />
      <div className="grid items-center gap-10 md:grid-cols-[3fr_2fr]">
        <div>
          <Heading as="h1">{about.title}</Heading>
          {about.paragraphs.map((paragraph) => <p key={paragraph} className="mt-5 text-lg">{paragraph}</p>)}
          <p className="mt-5 font-semibold">{business.owner}, owner · {business.area} · {business.hours}</p>
        </div>
        <Photo {...hero.slides[1]} className="arch mx-auto aspect-[4/5] w-full max-w-xs" />
      </div>
      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {about.reasons.map((reason, index) => (
          <Reveal key={reason.title} delay={index * 0.1} className="border-t-4 border-secondary pt-4">
            <h2 className="text-2xl font-bold">{reason.title}</h2>
            <p className="mt-2">{reason.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
