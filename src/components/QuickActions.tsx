import { MessageCircle, Phone } from "lucide-react";
import { content } from "../lib/content";
import { trackEvent } from "../services/analytics";
import { phoneLink, getWhatsAppLink } from "../services/whatsapp";
import Button from "./Button";

/** Phone: Call and WhatsApp bar. Desktop: floating WhatsApp button. */
export default function QuickActions() {
  const { call, whatsapp } = content.contact;
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-3 border-t border-ink/10 bg-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:hidden">
        <a href={phoneLink} onClick={() => trackEvent("call_click")} className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink/30 font-display font-semibold"><Phone aria-hidden size={18} />{call}</a>
        <Button href={getWhatsAppLink()} variant="whatsapp"><MessageCircle aria-hidden size={18} />{whatsapp}</Button>
      </div>
      <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" aria-label={whatsapp} className="fixed right-5 bottom-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-ink shadow-lg transition hover:scale-110 max-md:hidden">
        <MessageCircle aria-hidden />
      </a>
    </>
  );
}
