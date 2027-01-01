import { content } from "../lib/content";
import { getWhatsAppLink } from "../services/whatsapp";
import { formatPrice } from "../utils/format";
import Button from "../components/Button";
import Heading from "../components/Heading";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";
import ServiceList from "../components/Services";

/** One fare board instead of nine boxes: easy to compare. */
export default function Services() {
  const page = content.servicesPage;
  return (
    <div className="wrap pt-10">
      <Seo {...content.seo.services} />
      <Heading as="h1">{page.title}</Heading>
      <p className="mt-3 max-w-xl text-ink/70">{page.intro}</p>
      <ServiceList />
      <Heading className="mt-14">{page.fareTitle}</Heading>
      <p className="mt-3 max-w-xl text-ink/70">{page.fareNote}</p>
      <ul className="mt-6 overflow-hidden rounded-2xl bg-deep text-white">
        {content.vehicles.filter((vehicle) => vehicle.active).map((vehicle) => (
          <li key={vehicle.id} className="border-b border-white/15 last:border-0">
            <Reveal className="grid grid-cols-3 items-center gap-3 p-4 md:grid-cols-[2fr_1fr_1fr_1fr_auto] md:px-6">
              <div className="col-span-3 md:col-span-1">
                <h2 className="text-lg font-bold text-secondary">{vehicle.name}</h2>
                <p className="text-sm text-white/70">{vehicle.seats} seats</p>
              </div>
              {([100, 200] as const).map((km) => {
                const plan = vehicle.plans.find((item) => item.km === km);
                return <p key={km}><span className="block text-xs text-white/60">{km} km / day</span><span className="font-display font-bold tabular-nums">{plan ? formatPrice(plan.price) : page.onRequest}</span></p>;
              })}
              <p><span className="block text-xs text-white/60">Extra km</span><span className="font-display font-bold tabular-nums">{vehicle.extraKmRate ? formatPrice(vehicle.extraKmRate) : "–"}</span></p>
              <Button href={getWhatsAppLink(`Hello SKL Tours, I want to rent: ${vehicle.name}`)} variant="whatsapp" className="col-span-3 md:col-span-1">{page.enquire}</Button>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
