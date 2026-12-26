import { Minus, Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice, type MenuItem } from "@/lib/menu";

interface MenuCardProps {
  item: MenuItem;
  quantity: number;
  onAdd: () => void;
  onChangeQuantity: (change: number) => void;
}

export function MenuCard({ item, quantity, onAdd, onChangeQuantity }: MenuCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={item.image}
          alt={item.name}
          width={1254}
          height={1254}
          loading="lazy"
          className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        {item.popular ? (
          <Badge className="absolute left-4 top-4 rounded-full px-3 py-1">Популярное</Badge>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h4 className="text-lg font-bold leading-tight tracking-tight">{item.name}</h4>
          <span className="shrink-0 text-xs font-medium text-muted-foreground">{item.weight}</span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-xl font-extrabold tracking-tight">{formatPrice(item.price)}</span>
          {quantity === 0 ? (
            <Button type="button" size="sm" className="h-10 rounded-full px-4" onClick={onAdd}>
              <Plus />
              Добавить
            </Button>
          ) : (
            <div className="flex h-10 items-center gap-1 rounded-full bg-secondary p-1">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="rounded-full"
                aria-label={`Уменьшить количество: ${item.name}`}
                onClick={() => onChangeQuantity(-1)}
              >
                <Minus />
              </Button>
              <span className="min-w-6 text-center text-sm font-bold" aria-live="polite">
                {quantity}
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="rounded-full"
                aria-label={`Увеличить количество: ${item.name}`}
                onClick={() => onChangeQuantity(1)}
              >
                <Plus />
              </Button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
