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
  const isFirstImage = item.id === "philadelphia";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-3xl">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <img
          src={item.image}
          alt={item.name}
          width={1254}
          height={1254}
          loading={isFirstImage ? "eager" : "lazy"}
          fetchPriority={isFirstImage ? "high" : "auto"}
          className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        {item.popular ? (
          <Badge className="absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] sm:left-4 sm:top-4 sm:px-3 sm:py-1 sm:text-xs">
            Популярное
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <div>
          <h3 className="text-sm font-bold leading-tight tracking-tight sm:text-lg">{item.name}</h3>
          <p className="mt-1 text-[10px] font-medium text-muted-foreground sm:text-xs">
            {item.weight}
          </p>
        </div>
        <p className="mt-2 line-clamp-2 flex-1 text-[11px] leading-snug text-muted-foreground sm:text-sm sm:leading-relaxed">
          {item.description}
        </p>

        <div className="mt-3 flex flex-col gap-2 sm:mt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-base font-extrabold tracking-tight sm:text-xl">
            {formatPrice(item.price)}
          </span>
          {quantity === 0 ? (
            <Button
              type="button"
              size="sm"
              className="h-9 w-full rounded-full px-2 text-[11px] sm:h-10 sm:w-auto sm:px-4 sm:text-xs"
              onClick={onAdd}
            >
              <Plus />
              Добавить
            </Button>
          ) : (
            <div className="flex w-full items-center justify-between gap-1 rounded-full bg-secondary p-1 sm:w-auto">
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
              <span className="min-w-5 text-center text-sm font-bold" aria-live="polite">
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
