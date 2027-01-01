import { AnimatePresence, motion } from "motion/react";
import { content } from "../lib/content";
import { useTrips } from "../hooks/useTrips";
import Button from "../components/Button";
import Heading from "../components/Heading";
import Seo from "../components/Seo";
import TripCard from "../components/TripCard";

export default function Trips() {
  const page = content.tripsPage;
  const { category, duration, setFilter, resetFilters, categories, durations, trips } = useTrips();

  return (
    <div className="wrap pt-10">
      <Seo {...content.seo.trips} />
      <Heading as="h1">{page.title}</Heading>
      <p className="mt-3 text-ink/70">{page.intro}</p>
      <div className="sticky top-16 z-20 -mx-4 mt-6 bg-paper px-4 py-3 md:flex md:items-center md:justify-between">
        <div role="group" aria-label="Trip type" className="flex gap-2 overflow-x-auto p-1 [scrollbar-width:none]">
          {["", ...categories].map((option) => (
            <button key={option} type="button" aria-pressed={category === option} onClick={() => setFilter("type", option)} className={`relative min-h-11 shrink-0 rounded-full px-5 font-semibold ring-1 ring-ink/20 transition active:scale-95 ${category === option ? "text-white" : "bg-white"}`}>
              {category === option && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
              <span className="relative">{option ? page.categories[option as keyof typeof page.categories] : page.all}</span>
            </button>
          ))}
        </div>
        {durations.length > 0 && (
          <select aria-label="Trip length" value={duration} onChange={(event) => setFilter("length", event.target.value)} className="field md:w-52">
            <option value="">{page.anyLength}</option>
            {durations.map((length) => <option key={length}>{length}</option>)}
          </select>
        )}
      </div>
      <h2 aria-live="polite" className="my-4 font-sans text-sm text-ink/60">{trips.length} trips</h2>
      <ul className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <AnimatePresence mode="popLayout">
          {trips.map((trip) => (
            <motion.li key={trip.id} layout initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} exit={{ opacity: 0, scale: 0.94 }}>
              <TripCard trip={trip} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {trips.length === 0 && <div className="py-10 text-center"><p className="mb-4">{page.empty}</p><Button onClick={resetFilters}>{page.reset}</Button></div>}
    </div>
  );
}
