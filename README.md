# Cibele Sushi

Cardápio digital / landing page da Cibele Sushi. Next.js + TypeScript + Tailwind CSS, sem backend — o cliente monta o pedido num carrinho no próprio site e finaliza pelo WhatsApp.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## O que editar

Todo o conteúdo do site fica em dois arquivos, sem precisar mexer nos componentes:

- **`src/config.ts`** — nome, WhatsApp, Instagram, endereço, horário, textos.
- **`src/data/menu.ts`** — produtos do cardápio (nome, descrição, preço, categoria, imagem).
- **`src/data/gallery.ts`** — fotos da galeria.

### Cardápio

Cada item do cardápio tem `placeholder: true | false`.

- `placeholder: false` → produto real, aparece no site com botão **Adicionar** (vai para o carrinho).
- `placeholder: true` → produto de demonstração, aparece marcado como **Em breve** e não pode ser adicionado ao carrinho. Use para mostrar o layout de uma categoria até ter os produtos reais definidos.

Para adicionar uma foto a um produto, coloque o arquivo em `public/` e defina `image: "/nome-do-arquivo.jpg"` no item — sem imagem, o card mostra um placeholder visual "Foto em breve".

### Carrinho e pedido pelo WhatsApp

Ao clicar em **Adicionar**, o produto vai para um carrinho (ícone no topo do site, com contador). No carrinho o cliente ajusta quantidades e clica em **Finalizar pedido**, preenche nome, bloco, apartamento e forma de pagamento, e só então o WhatsApp abre com a mensagem completa (itens, total, dados de entrega e pagamento) pronta para enviar. Não há processamento de pagamento no site — é só uma informação incluída na mensagem, o pagamento em si acontece na entrega.

- Formas de pagamento: lista `PAYMENT_METHODS` em `src/config.ts`.
- Lógica do carrinho: `src/context/CartContext.tsx` (estado fica salvo no navegador do cliente via `localStorage`, sobrevive a recarregar a página).
- Texto da mensagem final: `cartOrderUrl` em `src/lib/whatsapp.ts`.

### WhatsApp

O número fica em `WHATSAPP_NUMBER` (formato internacional, só dígitos) em `src/config.ts`. Não há outro lugar no código com o número — troque só ali.

### Instagram / endereço / horário

`INSTAGRAM_HANDLE` e o bloco `location` em `src/config.ts` estão com placeholders claramente marcados. Atualize quando os dados reais estiverem definidos; o campo `location.mapsEmbedUrl` já está preparado para receber o link de embed do Google Maps.

## Build

```bash
npm run build
```

## Deploy

Projeto pronto para deploy na Vercel (subdomínio gratuito, sem compra de domínio):

1. Suba este repositório para o GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório.
3. Deploy automático — a Vercel detecta o Next.js sem configuração extra.
4. Ajuste o domínio do projeto na Vercel para `cibelesushi` (gera `cibelesushi.vercel.app`).
