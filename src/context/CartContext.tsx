"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { MenuItem } from "@/data/menu";
import { PAYMENT_METHODS } from "@/config";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export type CheckoutInfo = {
  nome: string;
  bloco: string;
  apartamento: string;
  pagamento: string;
};

const emptyCheckoutInfo: CheckoutInfo = {
  nome: "",
  bloco: "",
  apartamento: "",
  pagamento: PAYMENT_METHODS[0],
};

type CartStep = "cart" | "checkout";

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (item: MenuItem) => void;
  removeItem: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clear: () => void;
  isOpen: boolean;
  step: CartStep;
  open: () => void;
  close: () => void;
  goToCheckout: () => void;
  backToCart: () => void;
  checkoutInfo: CheckoutInfo;
  setCheckoutInfo: (info: CheckoutInfo) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const CART_STORAGE_KEY = "cibele-sushi:cart";
const CHECKOUT_STORAGE_KEY = "cibele-sushi:checkout-info";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<CartStep>("cart");
  const [checkoutInfo, setCheckoutInfoState] = useState<CheckoutInfo>(emptyCheckoutInfo);
  const [hydrated, setHydrated] = useState(false);

  // Carrega o carrinho salvo do localStorage uma única vez, ao montar no cliente
  // (não pode ser lido durante a renderização porque o servidor não tem localStorage).
  useEffect(() => {
    try {
      const rawCart = localStorage.getItem(CART_STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (rawCart) setItems(JSON.parse(rawCart));

      const rawCheckout = localStorage.getItem(CHECKOUT_STORAGE_KEY);
      if (rawCheckout) setCheckoutInfoState({ ...emptyCheckoutInfo, ...JSON.parse(rawCheckout) });
    } catch {
      // localStorage indisponível (modo privado, etc.) — segue com o carrinho vazio.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignora falha de escrita no localStorage
    }
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CHECKOUT_STORAGE_KEY, JSON.stringify(checkoutInfo));
    } catch {
      // ignora falha de escrita no localStorage
    }
  }, [checkoutInfo, hydrated]);

  const addItem = useCallback((item: MenuItem) => {
    setItems((current) => {
      const existing = current.find((entry) => entry.id === item.id);
      if (existing) {
        return current.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...current, { id: item.id, name: item.name, price: item.price, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((entry) => entry.id !== id));
  }, []);

  const setQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((current) => current.filter((entry) => entry.id !== id));
      return;
    }
    setItems((current) => current.map((entry) => (entry.id === id ? { ...entry, quantity } : entry)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems: items.reduce((sum, entry) => sum + entry.quantity, 0),
      totalPrice: items.reduce((sum, entry) => sum + entry.quantity * entry.price, 0),
      addItem,
      removeItem,
      setQuantity,
      clear,
      isOpen,
      step,
      open: () => {
        setStep("cart");
        setIsOpen(true);
      },
      close: () => setIsOpen(false),
      goToCheckout: () => setStep("checkout"),
      backToCart: () => setStep("cart"),
      checkoutInfo,
      setCheckoutInfo: setCheckoutInfoState,
    }),
    [items, isOpen, step, checkoutInfo, addItem, removeItem, setQuantity, clear]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart precisa ser usado dentro de um CartProvider");
  return ctx;
}
