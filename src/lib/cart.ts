import type { MenuItem } from "./menu";
import type { OrderLine } from "./order";

export interface CartLine extends OrderLine {
  id: string;
}

export function addToCart(cart: CartLine[], item: MenuItem): CartLine[] {
  const existing = cart.find((line) => line.id === item.id);

  if (existing) {
    return cart.map((line) =>
      line.id === item.id ? { ...line, quantity: line.quantity + 1 } : line,
    );
  }

  return [
    ...cart,
    { id: item.id, name: item.name, price: item.price, quantity: 1 },
  ];
}

export function changeCartQuantity(
  cart: CartLine[],
  itemId: string,
  change: number,
): CartLine[] {
  return cart
    .map((line) =>
      line.id === itemId
        ? { ...line, quantity: Math.max(0, line.quantity + change) }
        : line,
    )
    .filter((line) => line.quantity > 0);
}

export function getCartTotal(cart: CartLine[]): number {
  return cart.reduce((sum, line) => sum + line.price * line.quantity, 0);
}

export function getCartCount(cart: CartLine[]): number {
  return cart.reduce((sum, line) => sum + line.quantity, 0);
}
