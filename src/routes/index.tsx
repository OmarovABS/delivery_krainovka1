import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Bike,
  Check,
  Clock3,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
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
import { formatPrice, menuCategories, menuItems, type MenuItem } from "@/lib/menu";
import { buildWhatsAppOrderUrl } from "@/lib/order";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "[название] — роллы и пицца с доставкой" },
      {
        name: "description",
        content:
          "Электронное меню роллов, пиццы, сетов и напитков. Выберите блюда и отправьте заказ в WhatsApp.",
      },
      { property: "og:title", content: "[название] — роллы и пицца" },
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

const orderSteps = [
  {
    number: "01",
    title: "Выберите блюда",
    text: "Добавьте в корзину роллы, пиццу, сет или напитки.",
  },
  {
    number: "02",
    title: "Проверьте заказ",
    text: "Измените количество и посмотрите итоговую сумму.",
  },
  {
    number: "03",
    title: "Отправьте в WhatsApp",
    text: "Сообщение с заказом будет готово — останется только отправить.",
  },
];

function Index() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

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
      <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#top"
            className="font-display text-sm font-bold uppercase tracking-tight sm:text-base"
            aria-label="[название] — на главную"
          >
            [название]
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            <a className="transition-colors hover:text-primary" href="#menu">
              Меню
            </a>
            <a className="transition-colors hover:text-primary" href="#how-to-order">
              Как заказать
            </a>
            <a className="transition-colors hover:text-primary" href="#contacts">
              Контакты
            </a>
          </nav>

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

      <main>
        <section className="mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-28 lg:pt-20">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <Sparkles className="size-4" />
              Роллы • пицца • доставка
            </div>
            <h1 className="mt-6 max-w-3xl text-5xl font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Роллы и пицца.
              <span className="block text-primary">Просто заказать.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Выберите любимые блюда, соберите корзину и отправьте готовый заказ в WhatsApp — без
              звонков и лишних шагов.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 rounded-full px-6">
                <a href="#menu">
                  Смотреть меню
                  <ArrowDown />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-6">
                <a href="#how-to-order">
                  Как заказать
                  <ArrowRight />
                </a>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Check className="size-4 text-primary" />
                Готовим после заказа
              </span>
              <span className="inline-flex items-center gap-2">
                <MessageCircle className="size-4 text-primary" />
                Заказ через WhatsApp
              </span>
              <span className="inline-flex items-center gap-2">
                <Bike className="size-4 text-primary" />
                Удобная доставка
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="overflow-hidden rounded-[2rem] bg-secondary">
              <img
                src="/images/hero-feast.webp"
                alt="Ассорти роллов и пицца на светлом столе"
                width={1254}
                height={1254}
                fetchPriority="high"
                className="aspect-square size-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-5 rounded-2xl border bg-card p-4 shadow-xl sm:left-8">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-secondary">
                  <Clock3 className="size-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-bold">Свежий заказ</p>
                  <p className="text-xs text-muted-foreground">Детали уточним в WhatsApp</p>
                </div>
              </div>
            </div>
            <div className="absolute right-5 top-5 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-lg sm:right-8 sm:top-8">
              от 129 ₽
            </div>
          </div>
        </section>

        <section id="menu" className="scroll-mt-20 border-t bg-card/40">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                Ваш следующий ужин
              </p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl">Меню</h2>
              <p className="mt-4 text-muted-foreground">
                Знакомые любимые вкусы и сеты на любую компанию. Добавляйте блюда в корзину одним
                нажатием.
              </p>
            </div>

            <nav aria-label="Категории меню" className="mt-8 flex gap-2 overflow-x-auto pb-2">
              {menuCategories.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="shrink-0 rounded-full border bg-background px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
                >
                  {category.label}
                </a>
              ))}
            </nav>

            {menuCategories.map((category) => {
              const items = menuItems.filter((item) => item.category === category.id);

              return (
                <section
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-28 pt-14"
                  aria-labelledby={`${category.id}-title`}
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h3
                        id={`${category.id}-title`}
                        className="text-2xl font-extrabold tracking-tight sm:text-3xl"
                      >
                        {category.label}
                      </h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                        {category.description}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">
                      {items.length} позиции
                    </span>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
        </section>

        <section id="how-to-order" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8">
          <div className="rounded-[2rem] bg-secondary px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                  Всего три шага
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                  Как заказать
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Никакой регистрации. Заказ попадёт в ваш WhatsApp, где можно уточнить детали
                доставки.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {orderSteps.map((step) => (
                <div key={step.number} className="border-t pt-6">
                  <span className="font-display text-sm font-bold text-primary">{step.number}</span>
                  <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contacts" className="scroll-mt-20 border-t">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                На связи в WhatsApp
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                Остались вопросы?
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                Напишите нам — уточним состав, наличие блюд и детали доставки.
              </p>
            </div>
            <Button asChild variant="outline" size="lg" className="h-12 w-fit rounded-full px-6">
              <a href={buildWhatsAppOrderUrl([])} target="_blank" rel="noreferrer">
                <MessageCircle />8 989 885-10-80
              </a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t bg-card/40">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span className="font-display text-xs font-bold uppercase text-foreground">
            [название]
          </span>
          <span>Роллы и пицца с заказом через WhatsApp</span>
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
