/**
 * Configuração central do site — Cibele Sushi.
 * Edite este arquivo para atualizar contato, textos e links sem tocar nos componentes.
 */

export const site = {
  name: "Cibele Sushi",
  shortName: "Cibele",
  tagline: "Sushi feito com cuidado, sabor e qualidade.",
  title: "Cibele Sushi | Restaurante Japonês",
  description: "Confira o cardápio da Cibele Sushi e faça seu pedido pelo WhatsApp.",
  url: "https://cibelesushi.vercel.app",
};

/**
 * Número de WhatsApp em formato internacional, somente dígitos (DDI + DDD + número).
 * Usado para montar os links wa.me — não espalhar o número em outros lugares do código.
 */
export const WHATSAPP_NUMBER = "5511937564984";
export const WHATSAPP_DISPLAY = "(11) 93756-4984";

/**
 * PLACEHOLDER — substitua pelo @ real do Instagram assim que definido.
 */
export const INSTAGRAM_HANDLE = "cibelesushi";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;
export const isInstagramPlaceholder = true;

/**
 * PLACEHOLDER — endereço e horário ainda não foram informados.
 * "delivery note" é real (consta no material de divulgação): entrega feita no condomínio.
 */
export const location = {
  deliveryNote: "Entrega no condomínio",
  address: null as string | null, // ex.: "Rua Exemplo, 123 — Bloco A"
  addressPlaceholder: "Endereço a definir",
  hours: null as string | null, // ex.: "Ter a Dom, 18h às 22h"
  hoursPlaceholder: "Horário a definir",
  mapsEmbedUrl: null as string | null, // preparado para receber o embed do Google Maps futuramente
};

export const about = {
  heading: "Sobre a Cibele",
  // Texto provisório — substitua quando tiver a história real do negócio.
  text: "Na Cibele Sushi, cada peça é preparada com atenção aos detalhes, ingredientes selecionados e muito cuidado para proporcionar uma experiência especial em cada pedido.",
};

export const highlights = [
  { icon: "fish", label: "Ingredientes frescos e de qualidade" },
  { icon: "heart", label: "Feito na hora com muito carinho" },
  { icon: "chopsticks", label: "Sabor que conquista a cada pedido" },
];

export const nav = [
  { label: "Início", href: "#inicio" },
  { label: "Cardápio", href: "#cardapio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

/**
 * Formas de pagamento oferecidas ao finalizar o pedido no carrinho.
 * O pagamento em si acontece na entrega — o site só informa a preferência no pedido do WhatsApp.
 */
export const PAYMENT_METHODS = ["Pix", "Cartão (na entrega)", "Dinheiro"];
