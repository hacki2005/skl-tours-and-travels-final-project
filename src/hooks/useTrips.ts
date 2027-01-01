import { useSearchParams } from "react-router-dom";
import { content } from "../lib/content";

export const activeTrips = content.trips.filter((trip) => trip.active);

/** Filters are kept in the URL, so they survive going back from a trip. */
export function useTrips() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("type") ?? "";
  const duration = searchParams.get("length") ?? "";

  function setFilter(filterName: "type" | "length", value: string) {
    const newParams = new URLSearchParams(searchParams);
    if (value) newParams.set(filterName, value);
    else newParams.delete(filterName);
    setSearchParams(newParams, { replace: true });
  }

  function resetFilters() {
    setSearchParams({}, { replace: true });
  }

  return {
    category,
    duration,
    setFilter,
    resetFilters,
    categories: [...new Set(activeTrips.map((trip) => trip.category))],
    durations: [...new Set(activeTrips.map((trip) => trip.duration).filter(Boolean))],
    trips: activeTrips.filter((trip) => (!category || trip.category === category) && (!duration || trip.duration === duration)),
  };
}
