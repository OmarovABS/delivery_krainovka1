import { describe, expect, it } from "vitest";

import {
  addToCart,
  changeCartQuantity,
  getCartCount,
  getCartTotal,
} from "@/lib/cart";
import { menuItems } from "@/lib/menu";

describe("Cart", () => {
  const philadelphia = menuItems.find((item) => item.id === "philadelphia");
  const pepperoni = menuItems.find((item) => item.id === "pepperoni");

  if (!philadelphia || !pepperoni) {
    throw new Error("Expected sample menu items are missing");
  }

  it("increases the quantity when the same dish is added again", () => {
    const cart = addToCart(addToCart([], philadelphia), philadelphia);

    expect(cart).toHaveLength(1);
    expect(cart[0]?.quantity).toBe(2);
    expect(getCartTotal(cart)).toBe(698);
  });

  it("removes a dish when its quantity reaches zero", () => {
    const cart = addToCart([], pepperoni);
    const updated = changeCartQuantity(cart, pepperoni.id, -1);

    expect(updated).toHaveLength(0);
    expect(getCartCount(updated)).toBe(0);
  });
});
