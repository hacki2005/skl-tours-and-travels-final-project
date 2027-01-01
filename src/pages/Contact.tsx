import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { content } from "../lib/content";
import { trackEvent } from "../services/analytics";
import { phoneLink, getWhatsAppLink } from "../services/whatsapp";
import BookingForm from "../components/BookingForm";
import Heading from "../components/Heading";
import Seo from "../components/Seo";

export default function Contact() {
  const { business, form, contact } = content;
  const mapQuery = encodeURIComponent(business.address);
  const rowStyle = "flex min-h-11 items-center gap-3";
  return (
    <div className="wrap pt-10">
      <Seo {...content.seo.contact} />
      <Heading as="h1">{form.title}</Heading>
      <p className="mt-3 max-w-xl text-ink/70">{form.intro}</p>
      <div className="mt-8 grid gap-8 md:grid-cols-[3fr_2fr]">
        <BookingForm />
        <div>
          <a href={phoneLink} onClick={() => trackEvent("call_click")} className={rowStyle}><Phone aria-hidden />{business.phone}</a>
          <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className={rowStyle}><MessageCircle aria-hidden />{business.whatsapp}</a>
          <a href={`mailto:${business.email}`} className={`${rowStyle} break-all`}><Mail aria-hidden className="shrink-0" />{business.email}</a>
          <p className={rowStyle}><MapPin aria-hidden className="shrink-0" />{business.address}</p>
          <iframe title="Map to SKL Tours & Travels" loading="lazy" className="mt-4 h-72 w-full rounded-2xl" src={`https://www.google.com/maps?q=${mapQuery}&output=embed`} />
          <a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer" className={`${rowStyle} font-semibold text-accent underline`}>{contact.openMap}</a>
        </div>
      </div>
    </div>
  );
}
