"use client";

import { useCart } from "@/context/CartContext";
import { CartIcon } from "@/components/icons";

export default function CartButton({ className }: { className?: string }) {
  const cart = useCart();

  return (
    <button
      type="button"
      onClick={cart.open}
      aria-label={`Abrir carrinho${cart.totalItems > 0 ? ` (${cart.totalItems} itens)` : ""}`}
      className={`relative flex h-10 w-10 items-center justify-center text-paper ${className ?? ""}`}
    >
      <CartIcon className="h-6 w-6" />
      {cart.totalItems > 0 && (
        <span className="absolute right-0.5 top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-medium text-paper">
          {cart.totalItems}
        </span>
      )}
    </button>
  );
}
