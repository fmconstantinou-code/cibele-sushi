/**
 * Dados do cardápio — Cibele Sushi.
 *
 * Itens com `placeholder: true` são dados fictícios usados apenas para demonstrar
 * o layout das categorias. Eles aparecem no site marcados como "Em breve" e não
 * podem ser pedidos, para não confundir o cliente com informação comercial falsa.
 * Substitua pelos produtos reais quando estiverem definidos.
 *
 * Itens com `placeholder: false` são reais, extraídos do material de divulgação atual.
 */

export type MenuCategoryId = "sushis" | "combinados" | "especiais" | "bebidas";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategoryId;
  /** Caminho da imagem do produto. Deixe undefined para usar o placeholder visual. */
  image?: string;
  /** true = dado fictício de demonstração, ainda não disponível para pedido. */
  placeholder: boolean;
};

export type MenuCategory = {
  id: MenuCategoryId;
  emoji: string;
  label: string;
};

export const categories: MenuCategory[] = [
  { id: "sushis", emoji: "🍣", label: "Sushis" },
  { id: "combinados", emoji: "🍱", label: "Combinados" },
  { id: "especiais", emoji: "🍤", label: "Especiais" },
  { id: "bebidas", emoji: "🥤", label: "Bebidas" },
];

export const menu: MenuItem[] = [
  // ── Sushis — dados reais (material de divulgação atual) ──────────────────
  {
    id: "temaki",
    name: "Temaki",
    description: "Cone de alga nori com arroz temperado e salmão fresco, cru ou grelhado à sua escolha.",
    price: 32.0,
    category: "sushis",
    image: "/menu/temaki.jpg",
    placeholder: false,
  },
  {
    id: "poke-salmao",
    name: "Poke de Salmão",
    description: "Cubos de salmão marinado sobre arroz, finalizados com maionese e cebolinha, cru ou grelhado.",
    price: 38.0,
    category: "sushis",
    image: "/menu/poke-salmao.jpg",
    placeholder: false,
  },
  {
    id: "hot-roll",
    name: "Hot Roll",
    description: "12 peças empanadas e crocantes, com recheio cremoso e um toque agridoce.",
    price: 32.0,
    category: "sushis",
    image: "/menu/hot-roll.jpg",
    placeholder: false,
  },
  {
    id: "temaki-frito",
    name: "Temaki Frito",
    description: "Temaki empanado e frito, crocante por fora, coberto com molhos especiais.",
    price: 40.0,
    category: "sushis",
    image: "/menu/temaki-frito.jpg",
    placeholder: false,
  },

  // ── Combinados — demonstração ──────────────────────────────────────────
  {
    id: "demo-combinado",
    name: "Combinado Cibele",
    description: "Seleção de peças variadas. Item de demonstração — cardápio real em breve.",
    price: 89.9,
    category: "combinados",
    placeholder: true,
  },

  // ── Especiais — dados reais ─────────────────────────────────────────────
  {
    id: "onigiri",
    name: "Onigiri",
    description: "Bolinho de arroz recheado, envolto em alga nori.",
    price: 20.0,
    category: "especiais",
    // TODO: falta a foto real em public/menu/onigiri.jpg — ver instruções no README.
    placeholder: false,
  },

  // ── Bebidas — demonstração ──────────────────────────────────────────────
  {
    id: "demo-refrigerante",
    name: "Refrigerante Lata",
    description: "Item de demonstração — opções reais em breve.",
    price: 6.0,
    category: "bebidas",
    placeholder: true,
  },
  {
    id: "demo-agua",
    name: "Água Mineral",
    description: "Item de demonstração — opções reais em breve.",
    price: 4.0,
    category: "bebidas",
    placeholder: true,
  },
  {
    id: "demo-suco",
    name: "Suco Natural",
    description: "Item de demonstração — opções reais em breve.",
    price: 9.0,
    category: "bebidas",
    placeholder: true,
  },
];
