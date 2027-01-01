import { Link } from "react-router-dom";
import { activeTrips } from "../hooks/useTrips";

export default function Marquee() {
  return (
    <div className="marquee-box overflow-hidden bg-secondary">
      <div className="marquee flex w-max">
        {[0, 1].map((copyNumber) => (
          <ul key={copyNumber} aria-hidden={copyNumber === 1} className="flex">
            {activeTrips.filter((trip) => trip.featured).map((trip) => (
              <li key={trip.id}>
                <Link to={`/trips/${trip.id}`} tabIndex={copyNumber ? -1 : 0} className="flex items-center gap-6 py-3 pr-6 font-display text-lg font-bold whitespace-nowrap">
                  {trip.title.replace(" Tour", "")}<span aria-hidden className="text-accent">〰</span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
