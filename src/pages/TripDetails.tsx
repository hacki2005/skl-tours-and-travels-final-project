import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { content } from "../lib/content";
import { activeTrips } from "../hooks/useTrips";
import { trackEvent } from "../services/analytics";
import { formatPrice } from "../utils/format";
import Button from "../components/Button";
import Photo from "../components/Photo";
import Seo from "../components/Seo";
import NotFound from "./NotFound";

export default function TripDetails() {
  const { id } = useParams();
  const trip = activeTrips.find((item) => item.id === id);
  const tripExists = !!trip;
  useEffect(() => { if (tripExists) trackEvent("trip_view"); }, [id, tripExists]);
  if (!trip) return <NotFound />;
  const page = content.tripPage;

  return (
    <div className="wrap grid gap-8 py-10 md:grid-cols-[2fr_3fr]">
      <Seo title={`${trip.title} | ${content.business.name}`} description={trip.summary} />
      <div className="space-y-3">
        <Photo {...trip.images[0]} eager className="arch aspect-[4/5] w-full" />
        {trip.images.length > 1 && <div className="grid grid-cols-3 gap-2">{trip.images.slice(1).map((picture) => <Photo key={picture.src} {...picture} className="aspect-square rounded-lg" />)}</div>}
      </div>
      <div>
        <p className="font-semibold text-primary">{content.tripsPage.categories[trip.category]}{trip.duration && ` · ${trip.duration}`}</p>
        <h1 className="mt-2 text-4xl font-extrabold md:text-5xl">{trip.title}</h1>
        <p className="mt-4 text-lg">{trip.summary}</p>
        <p className="mt-6 font-display text-3xl font-bold">{trip.price ? <>{formatPrice(trip.price)} <span className="text-base font-normal">{page.perPerson}</span></> : content.tripsPage.askPrice}</p>
        <Button to={`/contact?trip=${encodeURIComponent(trip.title)}`} className="mt-4">{page.book}</Button>
        <h2 className="mt-10 text-2xl font-bold">{page.itinerary}</h2>
        {trip.itinerary.length === 0 && <p className="mt-2 text-ink/70">{page.pending}</p>}
        {trip.itinerary.map((plan) => (
          <details key={plan.day} className="border-b border-ink/15 py-3">
            <summary className="min-h-11 cursor-pointer font-semibold">Day {plan.day}: {plan.title}</summary>
            <p>{plan.description}</p>
          </details>
        ))}
        {([[page.inclusions, trip.inclusions], [page.exclusions, trip.exclusions]] as const).map(([title, items]) => items.length > 0 && (
          <div key={title} className="mt-6"><h2 className="text-xl font-bold">{title}</h2><ul className="mt-2 list-disc pl-5">{items.map((item) => <li key={item}>{item}</li>)}</ul></div>
        ))}
      </div>
    </div>
  );
}
