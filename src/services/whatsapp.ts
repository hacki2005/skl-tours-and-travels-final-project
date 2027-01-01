import { content } from "../lib/content";
import type { Booking } from "../types/booking";
import { formatDate } from "../utils/format";
import { cleanText } from "../utils/validation";

function getWhatsAppNumber() {
  const number = import.meta.env.VITE_WHATSAPP_NUMBER || content.business.whatsapp;
  return `91${number.replace(/\D/g, "").slice(-10)}`;
}

export function getWhatsAppLink(message: string = content.greeting) {
  return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}
export const phoneLink = `tel:+91${content.business.phone.replace(/\D/g, "")}`;

export function createBookingMessage(booking: Booking) {
  return [
    content.greeting,
    `Trip: ${cleanText(booking.trip)}`,
    `Name: ${cleanText(booking.name)}`,
    `Mobile: ${cleanText(booking.mobile)}`,
    `Travel date: ${formatDate(booking.date)}`,
    `Travellers: ${booking.travellers}`,
    cleanText(booking.pickup) && `Pickup: ${cleanText(booking.pickup)}`,
    cleanText(booking.notes) && `Notes: ${cleanText(booking.notes)}`,
  ].filter(Boolean).join("\n");
}
