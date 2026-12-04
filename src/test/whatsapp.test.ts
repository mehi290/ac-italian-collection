import { describe, expect, it } from "vitest";
import { buildEnquiryMessage, enquirySchema, isOpenNow, isValidPhone, waLink } from "@/lib/whatsapp";

describe("Opening hours (10 AM – 9 PM Dubai, UTC+4)", () => {
  it("is open at 10:00 and 20:59 Dubai time, closed at 21:00 and 09:59", () => {
    expect(isOpenNow(new Date("2026-12-04T06:00:00Z"))).toBe(true); // 10:00 Dubai
    expect(isOpenNow(new Date("2026-12-04T16:59:00Z"))).toBe(true); // 20:59 Dubai
    expect(isOpenNow(new Date("2026-12-04T17:00:00Z"))).toBe(false); // 21:00 Dubai
    expect(isOpenNow(new Date("2026-12-04T05:59:00Z"))).toBe(false); // 09:59 Dubai
  });
});

describe("WhatsApp links", () => {
  it("links to the boutique number and encodes the prefilled text", () => {
    expect(waLink()).toBe("https://wa.me/971501523385");
    expect(waLink("I'm interested in the Majlis Collection")).toBe(
      "https://wa.me/971501523385?text=I'm%20interested%20in%20the%20Majlis%20Collection",
    );
  });

  it("accepts UAE mobile numbers and rejects short ones", () => {
    expect(isValidPhone("+971", "50 152 3385")).toBe(true);
    expect(isValidPhone("+971", "0501523385")).toBe(true);
    expect(isValidPhone("+971", "12345")).toBe(false);
  });

  it("builds an enquiry message with every field", () => {
    const e = enquirySchema.parse({ name: "Mariam", code: "+971", phone: "0501234567", occasion: "wedding", message: "Cake stand" });
    const msg = buildEnquiryMessage(e, "Wedding");
    expect(msg).toContain("Name: Mariam");
    expect(msg).toContain("Phone: +971 501234567");
    expect(msg).toContain("Occasion: Wedding");
    expect(msg).toContain("Message: Cake stand");
  });

  it("rejects an enquiry with an invalid phone", () => {
    expect(enquirySchema.safeParse({ name: "Ali", code: "+971", phone: "12", occasion: "majlis" }).success).toBe(false);
  });
});
