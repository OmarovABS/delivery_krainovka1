import { createFileRoute } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { useState } from "react";

import { CartSheet } from "@/components/menu/cart-sheet";
import { MenuCard } from "@/components/menu/menu-card";
import { Button } from "@/components/ui/button";
import {
  addToCart,
  changeCartQuantity,
  getCartCount,
  getCartTotal,
  type CartLine,
} from "@/lib/cart";
import {
  formatPrice,
  menuCategories,
  menuItems,
  type MenuCategoryId,
  type MenuItem,
} from "@/lib/menu";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "[название] — электронное меню" },
      {
        name: "description",
        content:
          "Электронное меню роллов, пиццы, сетов и напитков. Выберите блюда и отправьте заказ в WhatsApp.",
      },
      { property: "og:title", content: "[название] — электронное меню" },
      {
        property: "og:description",
        content: "Выберите любимые блюда и закажите доставку через WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("rolls");

  const cartCount = getCartCount(cart);
  const cartTotal = getCartTotal(cart);

  function handleAdd(item: MenuItem) {
    setCart((current) => addToCart(current, item));
  }

  function handleChangeQuantity(itemId: string, change: number) {
    setCart((current) => changeCartQuantity(current, itemId, change));
  }

  function getQuantity(itemId: string): number {
    return cart.find((line) => line.id === itemId)?.quantity ?? 0;
  }

  return (
    <div id="top" className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
          <a
            href="#top"
            className="font-display text-sm font-bold uppercase tracking-tight sm:text-base"
            aria-label="[название] — на главную"
          >
            [название]
          </a>

          <Button
            type="button"
            variant="outline"
            className="h-10 rounded-full px-4"
            onClick={() => setCartOpen(true)}
            aria-label={`Открыть корзину, товаров: ${cartCount}`}
          >
            <ShoppingBag />
            <span className="hidden sm:inline">Корзина</span>
            <span className="flex min-w-6 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-xs font-bold text-primary-foreground">
              {cartCount}
            </span>
          </Button>
        </div>
      </header>

      <main id="menu" className="mx-auto max-w-7xl px-3 py-5 sm:px-8 sm:py-8">
        <div className="mb-5">
          <h1 className="text-2xl font-extrabold tracking-[-0.035em] sm:text-4xl">Меню</h1>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
            Роллы, пицца, сеты и напитки
          </p>
        </div>

        <div className="grid grid-cols-[88px_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[190px_minmax(0,1fr)]">
          <nav aria-label="Категории меню" className="sticky top-20 flex flex-col gap-2">
            {menuCategories.map((category) => (
              <a
                key={category.id}
                href={`#${category.id}`}
                onClick={() => setActiveCategory(category.id)}
                aria-current={activeCategory === category.id ? "page" : undefined}
                className={cn(
                  "rounded-xl border px-2 py-2.5 text-center text-xs font-semibold transition-colors sm:rounded-2xl sm:px-4 sm:py-3 sm:text-left sm:text-sm",
                  activeCategory === category.id
                    ? "border-foreground bg-foreground text-background"
                    : "bg-card text-muted-foreground hover:border-primary hover:text-primary",
                )}
              >
                {category.label}
              </a>
            ))}
          </nav>

          <div className="min-w-0">
            {menuCategories.map((category) => {
              const items = menuItems.filter((item) => item.category === category.id);

              return (
                <section
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-20 pb-8 last:pb-0 sm:pb-12"
                  aria-labelledby={`${category.id}-title`}
                >
                  <div className="mb-3 sm:mb-5">
                    <h2
                      id={`${category.id}-title`}
                      className="text-lg font-extrabold tracking-tight sm:text-2xl"
                    >
                      {category.label}
                    </h2>
                    <p className="mt-1 hidden text-sm text-muted-foreground sm:block">
                      {category.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                    {items.map((item) => (
                      <MenuCard
                        key={item.id}
                        item={item}
                        quantity={getQuantity(item.id)}
                        onAdd={() => handleAdd(item)}
                        onChangeQuantity={(change) => handleChangeQuantity(item.id, change)}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </main>

      <footer className="mt-8 border-t">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-5 text-xs text-muted-foreground sm:px-8">
          <span className="font-display text-[10px] font-bold uppercase text-foreground sm:text-xs">
            [название]
          </span>
          <span>Заказ через WhatsApp</span>
        </div>
      </footer>

      {cartCount > 0 ? (
        <div className="fixed inset-x-4 bottom-4 z-40 md:hidden">
          <button
            type="button"
            className="flex h-14 w-full items-center justify-between rounded-full bg-foreground px-5 text-background shadow-xl"
            onClick={() => setCartOpen(true)}
            aria-label={`Открыть корзину, ${cartCount} товаров на ${formatPrice(cartTotal)}`}
          >
            <span className="inline-flex items-center gap-2 font-bold">
              <ShoppingBag className="size-5" />
              Корзина
            </span>
            <span className="text-sm font-semibold">
              {cartCount} • {formatPrice(cartTotal)}
            </span>
          </button>
        </div>
      ) : null}

      <CartSheet
        open={cartOpen}
        cart={cart}
        onOpenChange={setCartOpen}
        onChangeQuantity={handleChangeQuantity}
      />
    </div>
  );
}
