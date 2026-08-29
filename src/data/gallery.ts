/**
 * Galeria de fotos — Cibele Sushi.
 * Adicione `src` (caminho da imagem em /public) a cada item para substituir o
 * placeholder visual assim que houver fotos reais dos produtos.
 */

export type GalleryItem = {
  id: string;
  alt: string;
  src?: string;
};

export const gallery: GalleryItem[] = [
  { id: "g1", alt: "Temaki Cibele Sushi" },
  { id: "g2", alt: "Poke de salmão Cibele Sushi" },
  { id: "g3", alt: "Hot Roll Cibele Sushi" },
  { id: "g4", alt: "Temaki frito Cibele Sushi" },
  { id: "g5", alt: "Preparo do sushi Cibele Sushi" },
  { id: "g6", alt: "Detalhe dos ingredientes Cibele Sushi" },
];
