import { Car, Clock, MapPin, Route } from "lucide-react";
import { content } from "../lib/content";
import Reveal from "./Reveal";

const icons = [MapPin, Route, Car, Clock];

export default function Services() {
  return (
    <div className="mt-8 grid gap-x-10 md:grid-cols-2">
      {content.services.map((service, index) => {
        const Icon = icons[index % icons.length];
        return (
          <Reveal key={service.title} delay={(index % 2) * 0.1} className="flex gap-4 border-t border-ink/15 py-5">
            <Icon aria-hidden className="mt-1 shrink-0 text-primary" />
            <div>
              <h3 className="text-xl font-bold">{service.title}</h3>
              <p className="mt-1 text-ink/75">{service.text}</p>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
