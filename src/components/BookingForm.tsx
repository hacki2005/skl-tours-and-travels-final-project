import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { CircleAlert } from "lucide-react";
import { content } from "../lib/content";
import { activeTrips } from "../hooks/useTrips";
import { trackEvent } from "../services/analytics";
import { createBookingMessage, getWhatsAppLink } from "../services/whatsapp";
import type { Booking } from "../types/booking";
import { getToday, isValidMobile, isValidName } from "../utils/validation";
import Button from "./Button";

export default function BookingForm() {
  const { labels, errors: messages, custom, submit, sent, blocked, open } = content.form;
  const options = [custom, ...activeTrips.map((trip) => trip.title), ...content.vehicles.filter((vehicle) => vehicle.active).map((vehicle) => vehicle.name)];
  const [searchParams] = useSearchParams();
  const selectedTrip = searchParams.get("trip") ?? "";
  const [result, setResult] = useState<{ url: string; opened: boolean }>();
  const [isSending, setSending] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<Booking>({
    defaultValues: { trip: options.includes(selectedTrip) ? selectedTrip : custom, travellers: 1, pickup: "", notes: "" },
  });

  const sendBooking = handleSubmit((booking) => {
    if (isSending) return;
    setSending(true);
    setTimeout(() => setSending(false), 2000);
    const url = getWhatsAppLink(createBookingMessage(booking));
    const newTab = window.open("", "_blank");
    if (newTab) {
      newTab.opener = null;
      newTab.location.href = url;
    }
    setResult({ url, opened: !!newTab });
    trackEvent("booking_submit");
  });

  function getErrorProps(field: keyof Booking) {
    return { "aria-invalid": !!errors[field], "aria-describedby": errors[field] ? `${field}-error` : undefined };
  }
  function showError(field: keyof typeof messages) {
    return errors[field] && (
      <span id={`${field}-error`} role="alert" className="mt-1 flex items-center gap-1 font-normal text-error"><CircleAlert aria-hidden size={16} />{messages[field]}</span>
    );
  }

  return (
    <form onSubmit={sendBooking} noValidate className="space-y-4 rounded-2xl bg-white p-4 font-semibold shadow-sm ring-1 ring-ink/10 md:p-8">
      <label className="block">{labels.name}
        <input className="field" autoComplete="name" {...getErrorProps("name")} {...register("name", { validate: isValidName })} />
        {showError("name")}
      </label>
      <label className="block">{labels.mobile}
        <input className="field" type="tel" inputMode="numeric" autoComplete="tel-national" {...getErrorProps("mobile")} {...register("mobile", { validate: isValidMobile })} />
        {showError("mobile")}
      </label>
      <label className="block">{labels.trip}
        <select className="field" {...register("trip")}>{options.map((option) => <option key={option}>{option}</option>)}</select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">{labels.date}
          <input className="field" type="date" min={getToday()} {...getErrorProps("date")} {...register("date", { required: true, validate: (date) => date >= getToday() })} />
          {showError("date")}
        </label>
        <label className="block">{labels.travellers}
          <input className="field" type="number" min={1} max={50} {...getErrorProps("travellers")} {...register("travellers", { required: true, valueAsNumber: true, min: 1, max: 50 })} />
          {showError("travellers")}
        </label>
      </div>
      <label className="block">{labels.pickup}
        <input className="field" {...getErrorProps("pickup")} {...register("pickup", { maxLength: 100 })} />
        {showError("pickup")}
      </label>
      <label className="block">{labels.notes}
        <textarea className="field" rows={3} {...getErrorProps("notes")} {...register("notes", { maxLength: 300 })} />
        {showError("notes")}
      </label>
      <Button type="submit" variant="whatsapp" className="w-full" disabled={isSending}>{submit}</Button>
      <div aria-live="polite">
        {result && (
          <div className="rounded-lg bg-primary/10 p-3">
            <p>{result.opened ? sent : blocked}</p>
            {!result.opened && <Button href={result.url} variant="whatsapp" className="mt-2">{open}</Button>}
          </div>
        )}
      </div>
    </form>
  );
}
