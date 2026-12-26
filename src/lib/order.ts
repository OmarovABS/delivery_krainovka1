export interface OrderLine {
  name: string;
  quantity: number;
  price: number;
}

export const whatsappPhone = "89898851080";

export function normalizeWhatsAppPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");

  if (digits.length === 11 && digits.startsWith("8")) {
    return `7${digits.slice(1)}`;
  }

  return digits;
}

export function formatOrderMessage(lines: OrderLine[]): string {
  const selectedLines = lines.filter((line) => line.quantity > 0);

  if (selectedLines.length === 0) {
    return "Здравствуйте! Хочу оформить заказ.";
  }

  const itemLines = selectedLines.map(
    (line) => `${line.quantity} × ${line.name} — ${line.price * line.quantity} ₽`,
  );
  const total = selectedLines.reduce(
    (sum, line) => sum + line.price * line.quantity,
    0,
  );

  return [
    "Здравствуйте! Хочу оформить заказ:",
    "",
    ...itemLines,
    "",
    `Итого: ${total} ₽`,
  ].join("\n");
}

export function buildWhatsAppOrderUrl(
  lines: OrderLine[],
  phone = whatsappPhone,
): string {
  const normalizedPhone = normalizeWhatsAppPhone(phone);
  const message = formatOrderMessage(lines);

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}
