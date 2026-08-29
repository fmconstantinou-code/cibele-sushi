import { WHATSAPP_NUMBER } from "@/config";
import type { MenuItem } from "@/data/menu";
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
