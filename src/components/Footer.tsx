import { Link } from "react-router-dom";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { content } from "../lib/content";
import { trackEvent } from "../services/analytics";
import { phoneLink, getWhatsAppLink } from "../services/whatsapp";

export default function Footer() {
  const { business, footer, navigation } = content;
  const rowStyle = "flex min-h-11 items-center gap-3";
  return (
    <footer className="mt-16 bg-deep py-12 text-white">
      <div className="wrap grid gap-8 md:grid-cols-3">
        <div>
          <img src={business.logo} alt={`${business.name} logo`} width={112} height={94} className="w-28 rounded-xl bg-white p-2" />
          <p className="mt-4 max-w-xs text-white/80">{footer.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-lg font-bold text-secondary">{footer.links}</h2>
          <div className="mt-2 grid grid-cols-2 md:grid-cols-1">
            {navigation.map(({ to, label }) => <Link key={to} to={to} className={rowStyle}>{label}</Link>)}
          </div>
        </nav>
        <div>
          <h2 className="text-lg font-bold text-secondary">{footer.touch}</h2>
          <p className={rowStyle}><MapPin aria-hidden size={18} className="shrink-0" />{business.address}</p>
          <a href={phoneLink} onClick={() => trackEvent("call_click")} className={rowStyle}><Phone aria-hidden size={18} />{business.phone}</a>
          <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${business.whatsapp}`} className={rowStyle}><MessageCircle aria-hidden size={18} />{business.whatsapp}</a>
          <a href={`mailto:${business.email}`} className={`${rowStyle} break-all`}><Mail aria-hidden size={18} className="shrink-0" />{business.email}</a>
          <p className={rowStyle}><Clock aria-hidden size={18} />{business.hours}</p>
        </div>
      </div>
      <p className="wrap mt-8 text-sm text-white/60">© {new Date().getFullYear()} {business.name}</p>
    </footer>
  );
}
