import { WHATSAPP_NUMBER } from "@/config";
import type { MenuItem } from "@/data/menu";
import type { CartItem, CheckoutInfo } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function orderUrlForItem(item: MenuItem): string {
  const message = `Olá! Gostaria de fazer um pedido:\n1x ${item.name} — ${formatPrice(item.price)}`;
  return buildWhatsappUrl(message);
}

export function generalOrderUrl(): string {
  return buildWhatsappUrl("Olá! Gostaria de fazer um pedido no Cibele Sushi.");
}

export function contactUrl(): string {
  return buildWhatsappUrl("Olá! Vim pelo site da Cibele Sushi e tenho uma dúvida.");
}

export function cartOrderUrl(items: CartItem[], checkoutInfo: CheckoutInfo): string {
  const lines = items.map(
    (item) => `${item.quantity}x ${item.name} — ${formatPrice(item.price * item.quantity)}`
  );
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const message = [
    "Olá! Gostaria de fazer o seguinte pedido:",
    "",
    ...lines,
    "",
    `Total: ${formatPrice(total)}`,
    "",
    `Nome: ${checkoutInfo.nome}`,
    `Bloco: ${checkoutInfo.bloco}`,
    `Apartamento: ${checkoutInfo.apartamento}`,
    `Forma de pagamento: ${checkoutInfo.pagamento}`,
  ].join("\n");

  return buildWhatsappUrl(message);
}
