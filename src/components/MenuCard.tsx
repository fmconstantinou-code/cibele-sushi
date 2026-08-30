"use client";

import type { MenuItem } from "@/data/menu";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { FishIcon, MinusIcon, PlusIcon } from "@/components/icons";

export default function MenuCard({ item }: { item: MenuItem }) {
  const cart = useCart();
  const inCart = cart.items.find((entry) => entry.id === item.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line/70 bg-surface transition-colors hover:border-accent/50">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
        {item.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted/70">
            <FishIcon className="h-8 w-8" />
            <span className="text-xs tracking-wide">Foto em breve</span>
          </div>
        )}

        {item.placeholder && (
          <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-[11px] uppercase tracking-wide text-muted">
            Em breve
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="font-display text-xl text-paper">{item.name}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <span className="font-display text-lg text-paper">{formatPrice(item.price)}</span>

          {item.placeholder ? (
            <span className="cursor-not-allowed rounded-full border border-line px-5 py-2 text-sm text-muted">
              Em breve
            </span>
          ) : inCart ? (
            <div className="flex items-center gap-3 rounded-full border border-accent/60 px-2 py-1.5">
              <button
                type="button"
                aria-label={`Diminuir quantidade de ${item.name}`}
                onClick={() => cart.setQuantity(item.id, inCart.quantity - 1)}
                className="flex h-6 w-6 items-center justify-center text-paper hover:text-accent"
              >
                <MinusIcon className="h-3.5 w-3.5" />
              </button>
              <span className="w-3 text-center text-sm text-paper">{inCart.quantity}</span>
              <button
                type="button"
                aria-label={`Aumentar quantidade de ${item.name}`}
                onClick={() => cart.addItem(item)}
                className="flex h-6 w-6 items-center justify-center text-paper hover:text-accent"
              >
                <PlusIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => cart.addItem(item)}
              className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-paper transition-colors hover:bg-accent-2"
            >
              Adicionar
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
