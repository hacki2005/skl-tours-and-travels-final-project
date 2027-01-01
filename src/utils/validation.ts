/** Removes control characters and surrounding spaces. */
export function cleanText(text: string) {
  return text.replace(/\p{Cc}+/gu, " ").trim();
}

export function isValidMobile(mobile: string) {
  return /^[6-9]\d{9}$/.test(mobile.trim());
}

export function isValidName(name: string) {
  const length = cleanText(name).length;
  return length >= 2 && length <= 60;
}

export function getToday(now = new Date()) {
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}
