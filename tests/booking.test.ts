import { describe, expect, it } from "vitest";
import { createBookingMessage, getWhatsAppLink } from "../src/services/whatsapp";
import { isValidMobile, isValidName } from "../src/utils/validation";

describe("booking", () => {
  it("builds the message and skips empty fields", () => {
    const text = createBookingMessage({ name: " Kumar\u0007 ", mobile: "9876543210", trip: "Ooty Tour", date: "2027-01-15", travellers: 3, pickup: "", notes: "" });
    expect(text).toContain("Name: Kumar\n");
    expect(text).toContain("Travel date: 15-01-2027");
    expect(text).not.toContain("Pickup");
  });
  it("encodes the link", () => expect(getWhatsAppLink("a b&c")).toBe("https://wa.me/918870218705?text=a%20b%26c"));
  it("validates", () => {
    expect(isValidMobile("9876543210")).toBe(true);
    expect(isValidMobile("1234567890")).toBe(false);
    expect(isValidName("A")).toBe(false);
  });
});
