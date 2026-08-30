"use client";

import { useState } from "react";
import { PAYMENT_METHODS, location } from "@/config";
import { useCart } from "@/context/CartContext";
import { cartOrderUrl } from "@/lib/whatsapp";
import { formatPrice } from "@/lib/format";
import { CloseIcon, MinusIcon, PlusIcon, TrashIcon } from "@/components/icons";

export default function CartDrawer() {
  const cart = useCart();
  const [submitAttempted, setSubmitAttempted] = useState(false);

  if (!cart.isOpen) return null;

  const { nome, bloco, apartamento, pagamento } = cart.checkoutInfo;
  const isValid = nome.trim() !== "" && bloco.trim() !== "" && apartamento.trim() !== "";

  function handleSubmit() {
    setSubmitAttempted(true);
    if (!isValid) return;
    const url = cartOrderUrl(cart.items, cart.checkoutInfo);
    window.open(url, "_blank", "noopener,noreferrer");
    cart.clear();
    cart.close();
  }

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <button
        type="button"
        aria-label="Fechar carrinho"
        onClick={cart.close}
        className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
      />

      <div className="relative flex h-full w-full max-w-md flex-col bg-surface shadow-2xl">
        <div className="flex items-center justify-between border-b border-line/70 px-5 py-4">
          <h2 className="font-display text-xl text-paper">
            {cart.step === "cart" ? "Seu carrinho" : "Finalizar pedido"}
          </h2>
          <button
            type="button"
            aria-label="Fechar carrinho"
            onClick={cart.close}
            className="flex h-9 w-9 items-center justify-center text-muted hover:text-paper"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {cart.step === "cart" ? (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.items.length === 0 ? (
                <p className="mt-10 text-center text-sm text-muted">
                  Seu carrinho está vazio. Adicione itens no cardápio para começar.
                </p>
              ) : (
                <ul className="flex flex-col gap-4">
                  {cart.items.map((item) => (
                    <li key={item.id} className="flex items-center gap-3 border-b border-line/50 pb-4">
                      <div className="flex-1">
                        <p className="text-paper">{item.name}</p>
                        <p className="text-sm text-muted">{formatPrice(item.price)} cada</p>
                      </div>

                      <div className="flex items-center gap-2 rounded-full border border-line px-2 py-1">
                        <button
                          type="button"
                          aria-label={`Diminuir quantidade de ${item.name}`}
                          onClick={() => cart.setQuantity(item.id, item.quantity - 1)}
                          className="flex h-6 w-6 items-center justify-center text-muted hover:text-paper"
                        >
                          <MinusIcon className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-4 text-center text-sm text-paper">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Aumentar quantidade de ${item.name}`}
                          onClick={() => cart.setQuantity(item.id, item.quantity + 1)}
                          className="flex h-6 w-6 items-center justify-center text-muted hover:text-paper"
                        >
                          <PlusIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-label={`Remover ${item.name} do carrinho`}
                        onClick={() => cart.removeItem(item.id)}
                        className="text-muted hover:text-accent"
                      >
                        <TrashIcon className="h-4.5 w-4.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.items.length > 0 && (
              <div className="border-t border-line/70 px-5 py-4">
                <div className="flex items-center justify-between text-paper">
                  <span className="text-sm text-muted">Total</span>
                  <span className="font-display text-xl">{formatPrice(cart.totalPrice)}</span>
                </div>
                <button
                  type="button"
                  onClick={cart.goToCheckout}
                  className="mt-4 w-full rounded-full bg-accent px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent-2"
                >
                  Finalizar pedido
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <p className="text-sm text-muted">{location.deliveryNote} — informe bloco e apartamento para a entrega.</p>

              <div className="mt-5 flex flex-col gap-4">
                <label className="flex flex-col gap-1.5 text-sm text-muted">
                  Nome
                  <input
                    type="text"
                    value={nome}
                    onChange={(e) => cart.setCheckoutInfo({ ...cart.checkoutInfo, nome: e.target.value })}
                    placeholder="Seu nome"
                    className="rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-paper placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                  {submitAttempted && nome.trim() === "" && (
                    <span className="text-xs text-accent">Informe seu nome.</span>
                  )}
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5 text-sm text-muted">
                    Bloco
                    <input
                      type="text"
                      value={bloco}
                      onChange={(e) => cart.setCheckoutInfo({ ...cart.checkoutInfo, bloco: e.target.value })}
                      placeholder="Ex: 3"
                      className="rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-paper placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                    {submitAttempted && bloco.trim() === "" && (
                      <span className="text-xs text-accent">Informe o bloco.</span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm text-muted">
                    Apartamento
                    <input
                      type="text"
                      value={apartamento}
                      onChange={(e) => cart.setCheckoutInfo({ ...cart.checkoutInfo, apartamento: e.target.value })}
                      placeholder="Ex: 202"
                      className="rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-paper placeholder:text-muted/60 focus:border-accent focus:outline-none"
                    />
                    {submitAttempted && apartamento.trim() === "" && (
                      <span className="text-xs text-accent">Informe o apartamento.</span>
                    )}
                  </label>
                </div>

                <label className="flex flex-col gap-1.5 text-sm text-muted">
                  Forma de pagamento
                  <select
                    value={pagamento}
                    onChange={(e) => cart.setCheckoutInfo({ ...cart.checkoutInfo, pagamento: e.target.value })}
                    className="rounded-lg border border-line bg-surface-2 px-3.5 py-2.5 text-paper focus:border-accent focus:outline-none"
                  >
                    {PAYMENT_METHODS.map((method) => (
                      <option key={method} value={method}>
                        {method}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="mt-6 rounded-xl border border-line/70 bg-surface-2 p-4">
                <p className="text-xs uppercase tracking-wide text-muted">Resumo</p>
                <ul className="mt-2 flex flex-col gap-1 text-sm text-muted">
                  {cart.items.map((item) => (
                    <li key={item.id} className="flex justify-between">
                      <span>
                        {item.quantity}x {item.name}
                      </span>
                      <span>{formatPrice(item.price * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-line/70 pt-3 text-paper">
                  <span>Total</span>
                  <span className="font-display text-lg">{formatPrice(cart.totalPrice)}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 border-t border-line/70 px-5 py-4">
              <button
                type="button"
                onClick={cart.backToCart}
                className="rounded-full border border-line px-5 py-3 text-sm text-muted hover:text-paper"
              >
                Voltar
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="flex-1 rounded-full bg-accent px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent-2"
              >
                Enviar pedido pelo WhatsApp
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
