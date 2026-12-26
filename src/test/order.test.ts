import { describe, expect, it } from "vitest";

import {
  buildWhatsAppOrderUrl,
  formatOrderMessage,
  normalizeWhatsAppPhone,
} from "@/lib/order";

describe("WhatsApp ordering", () => {
  it("converts the Russian 8-prefix number to the WhatsApp format", () => {
    expect(normalizeWhatsAppPhone("8 (989) 885-10-80")).toBe("79898851080");
  });

  it("includes quantities, dishes and the total in the order message", () => {
    const message = formatOrderMessage([
      { name: "Филадельфия", quantity: 2, price: 349 },
      { name: "Пепперони", quantity: 1, price: 449 },
    ]);

    expect(message).toContain("2 × Филадельфия — 698 ₽");
    expect(message).toContain("1 × Пепперони — 449 ₽");
    expect(message).toContain("Итого: 1147 ₽");
  });

  it("builds a WhatsApp link with the encoded order", () => {
    const url = buildWhatsAppOrderUrl([
      { name: "Маргарита", quantity: 1, price: 399 },
    ]);

    expect(url.startsWith("https://wa.me/79898851080?text=")).toBe(true);
    expect(decodeURIComponent(url)).toContain("1 × Маргарита — 399 ₽");
  });
});
