import { describe, expect, it } from "vitest";
import { buildEnquiryMessage, enquirySchema, isValidPhone, waLink } from "@/lib/whatsapp";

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
