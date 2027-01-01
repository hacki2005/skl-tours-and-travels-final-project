declare global { interface Window { plausible?: (event: string) => void } }

/** Works once a Plausible script is added to index.html; does nothing before that. */
export function trackEvent(eventName: "trip_view" | "booking_submit" | "call_click") {
  window.plausible?.(eventName);
}
