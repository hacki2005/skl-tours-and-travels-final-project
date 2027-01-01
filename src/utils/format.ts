export function formatPrice(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

/** 2027-01-15 → 15-01-2027 */
export function formatDate(isoDate: string) {
  return isoDate.split("-").reverse().join("-");
}
