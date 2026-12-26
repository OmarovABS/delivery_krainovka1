import { MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { getCartTotal, type CartLine } from "@/lib/cart";
import { formatPrice } from "@/lib/menu";
import { buildWhatsAppOrderUrl } from "@/lib/order";

interface CartSheetProps {
  open: boolean;
  cart: CartLine[];
  onOpenChange: (open: boolean) => void;
  onChangeQuantity: (itemId: string, change: number) => void;
}

export function CartSheet({ open, cart, onOpenChange, onChangeQuantity }: CartSheetProps) {
  const total = getCartTotal(cart);
  const orderUrl = buildWhatsAppOrderUrl(cart);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full max-w-md flex-col p-0" side="right">
        <SheetHeader className="border-b px-6 py-6 text-left">
          <SheetTitle className="text-2xl tracking-tight">Корзина</SheetTitle>
          <SheetDescription>Проверьте блюда перед отправкой заказа</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex size-20 items-center justify-center rounded-full bg-secondary">
                <ShoppingBag className="size-8 text-muted-foreground" />
              </div>
              <h3 className="mt-6 text-xl font-bold">Пока пусто</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Добавьте роллы, пиццу или напитки — они появятся здесь.
              </p>
              <SheetClose asChild>
                <Button variant="outline" className="mt-6 rounded-full">
                  Выбрать блюда
                </Button>
              </SheetClose>
            </div>
          ) : (
            <ul className="space-y-6">
              {cart.map((line) => (
                <li key={line.id} className="border-b pb-6 last:border-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-bold leading-tight">{line.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatPrice(line.price)} за порцию
                      </p>
                    </div>
                    <span className="shrink-0 font-bold">
                      {formatPrice(line.price * line.quantity)}
                    </span>
                  </div>
                  <div className="mt-4 flex w-fit items-center gap-2 rounded-full bg-secondary p-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      className="rounded-full"
                      aria-label={`Уменьшить количество: ${line.name}`}
                      onClick={() => onChangeQuantity(line.id, -1)}
                    >
                      <Minus />
                    </Button>
                    <span className="min-w-6 text-center text-sm font-bold">{line.quantity}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      className="rounded-full"
                      aria-label={`Увеличить количество: ${line.name}`}
                      onClick={() => onChangeQuantity(line.id, 1)}
                    >
                      <Plus />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 ? (
          <div className="border-t bg-card px-6 py-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-muted-foreground">Итого</span>
              <span className="text-2xl font-extrabold tracking-tight">{formatPrice(total)}</span>
            </div>
            <Button asChild className="h-12 w-full rounded-full text-base">
              <a href={orderUrl} target="_blank" rel="noreferrer">
                <MessageCircle />
                Заказать в WhatsApp
              </a>
            </Button>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
              Откроется WhatsApp с готовым списком блюд и суммой заказа
            </p>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
