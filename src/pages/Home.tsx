import { content } from "../lib/content";
import { activeTrips } from "../hooks/useTrips";
import Button from "../components/Button";
import Gallery from "../components/Gallery";
import Heading from "../components/Heading";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";
import Services from "../components/Services";
import TripCard from "../components/TripCard";

export default function Home() {
  const { home, seo } = content;
  return (
    <>
      <Seo {...seo.home} />
      <Hero />
      <Marquee />
      <section className="wrap py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading>{home.featuredTitle}</Heading>
          <Button to="/trips">{home.allTrips}</Button>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {activeTrips.filter((trip) => trip.featured).map((trip, index) => <Reveal key={trip.id} delay={(index % 3) * 0.1}><TripCard trip={trip} /></Reveal>)}
        </div>
      </section>
      <section className="wrap py-6">
        <Heading>{home.servicesTitle}</Heading>
        <Services />
      </section>
      <Gallery />
      <Reveal className="wrap">
        <div className="rounded-3xl bg-secondary px-6 py-12 text-center">
          <h2 className="text-3xl font-extrabold md:text-5xl">{home.ctaTitle}</h2>
          <p className="mx-auto mt-3 max-w-md">{home.ctaText}</p>
          <Button to="/contact" className="mt-6">{home.cta}</Button>
        </div>
      </Reveal>
    </>
  );
}
