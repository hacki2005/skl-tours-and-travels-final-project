import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { content } from "../lib/content";
import { formatPrice } from "../utils/format";
import type { Trip } from "../types/trip";
import Photo from "./Photo";

/** A travel ticket: photo, perforated tear line, then the fare stub. */
export default function TripCard({ trip }: { trip: Trip }) {
  const { categories, askPrice } = content.tripsPage;
  return (
    <Link to={`/trips/${trip.id}`} className="group flex h-full overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/10 transition duration-300 active:scale-[0.98] sm:flex-col md:hover:-translate-y-1.5 md:hover:shadow-xl">
      <div className="relative w-28 shrink-0 overflow-hidden sm:aspect-[4/3] sm:w-full">
        <Photo {...trip.images[0]} className="absolute inset-0 h-full w-full transition duration-700 md:group-hover:scale-110" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1 p-3 sm:p-5">
          <p className="text-xs font-semibold text-primary">Madurai → {categories[trip.category]}{trip.duration && ` · ${trip.duration}`}</p>
          <h3 className="mt-1 text-lg font-bold sm:text-xl">{trip.title}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-ink/70">{trip.summary}</p>
        </div>
        <div className="relative flex items-center justify-between border-t-2 border-dashed border-ink/15 px-3 py-2 sm:px-5 sm:py-3">
          <span aria-hidden className="absolute -top-2.5 -left-2.5 h-5 w-5 rounded-full bg-paper max-sm:hidden" />
          <span aria-hidden className="absolute -top-2.5 -right-2.5 h-5 w-5 rounded-full bg-paper" />
          <span className="font-display font-bold">{trip.price ? formatPrice(trip.price) : askPrice}</span>
          <ArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1.5" />
        </div>
      </div>
    </Link>
  );
}
