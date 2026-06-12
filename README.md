# Orkciu — E-commerce Rash Guard

Loja virtual de uma página de produto (Rash Guard Manga Longa Orkciu), construída com
Next.js 14 (App Router), TypeScript, Tailwind CSS e Zustand. Pronta para deploy na Vercel.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — estilo clean, tipografia Inter (via `next/font`)
- **Zustand** — estado global do carrinho
- **ViaCEP** — auto-preenchimento de endereço
- **Mercado Pago Checkout Pro** — pagamento via PIX e cartão de crédito
- **Postgres + Prisma** — persistência de clientes e pedidos

## Como rodar localmente

```bash
npm install
cp .env.example .env       # preencha as variáveis (veja abaixo)
docker compose up -d       # sobe um Postgres local em localhost:5432
npx prisma migrate dev     # aplica o schema no banco
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Banco de dados (clientes e pedidos)

Cada vez que um cliente inicia o checkout, gravamos um `Cliente` (por CPF) e um
`Pedido` (status inicial `PENDENTE`, com snapshot dos itens, endereço e o id da
preference do Mercado Pago). O **webhook** em
[app/api/webhooks/mercadopago/route.ts](app/api/webhooks/mercadopago/route.ts)
recebe as notificações de pagamento do Mercado Pago e atualiza o `status` do
pedido (`APROVADO`/`RECUSADO`/`CANCELADO`) — essa é a fonte confiável do status,
não o redirect para `/checkout/sucesso`.

- Schema: [prisma/schema.prisma](prisma/schema.prisma)
- Cliente do Prisma (singleton): [lib/prisma.ts](lib/prisma.ts)
- Para inspecionar os dados: `npx prisma studio`
- Em produção, troque `DATABASE_URL` por um Postgres gerenciado (Neon, Supabase,
  Vercel Postgres) — o schema e as migrations continuam os mesmos.
- Para o webhook funcionar, configure a `notification_url` no Mercado Pago
  apontando para `${NEXT_PUBLIC_SITE_URL}/api/webhooks/mercadopago` (em produção,
  isso já é feito automaticamente pela rota de checkout — veja [lib/mercadopago.ts](lib/mercadopago.ts)).
  Em desenvolvimento local, é necessário expor o servidor publicamente (ex.: `ngrok`)
  para o Mercado Pago conseguir notificar.

## Variáveis de ambiente

Veja [.env.example](.env.example). As principais são:

| Variável | Descrição |
| --- | --- |
| `DATABASE_URL` | String de conexão do Postgres usada pelo Prisma. Em dev local, aponta para o container do `docker-compose.yml`. |
| `MERCADOPAGO_ACCESS_TOKEN` | Access Token **privado** do Mercado Pago, usado no servidor (`app/api/checkout` e no webhook) para criar a preferência de pagamento e consultar pagamentos. Nunca exponha no client. |
| `NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY` | Public Key do Mercado Pago (pode ser exposta no client). |
| `NEXT_PUBLIC_SITE_URL` | URL pública do site, usada para montar as `back_urls` (sucesso/falha/pendente) e a `notification_url` do webhook enviadas ao Mercado Pago. Em produção, use a URL final do deploy. |

Crie suas credenciais em: https://www.mercadopago.com.br/developers/panel/app

## Estrutura de pastas

```
app/                   Rotas (App Router)
  page.tsx             Home
  produto/             Página do produto
  checkout/            Checkout + páginas de retorno do Mercado Pago
  api/checkout/        Rota de servidor que cria a preferência e grava o pedido
  api/webhooks/        Webhook de notificações de pagamento do Mercado Pago
components/            Componentes de UI reutilizáveis (inclui components/ui/Botao)
lib/                   Dados do produto, formatação, ViaCEP, máscaras, Prisma, Mercado Pago
prisma/                Schema e migrations do banco (Cliente, Pedido)
store/                 Store do carrinho (Zustand)
types/                 Tipos compartilhados (Produto, Carrinho, Checkout)
public/images/         Imagens do produto (placeholders em SVG — substitua pelas fotos reais)
```

## Substituindo as imagens

As imagens em `public/images/` (`hero-produto.svg`, `produto-frente.svg`,
`produto-costas.svg`, `produto-detalhe.svg`) são placeholders. Basta substituir os
arquivos por fotos reais (`.jpg`/`.png`/`.webp`) e atualizar os caminhos em
[lib/product.ts](lib/product.ts) e [components/Hero.tsx](components/Hero.tsx).

## Deploy na Vercel

1. Crie um Postgres gerenciado (Neon, Supabase ou Vercel Postgres) e copie a `DATABASE_URL`.
2. Suba o projeto para um repositório Git.
3. Importe o repositório na Vercel.
4. Configure as variáveis de ambiente do `.env.example` no painel do projeto
   (incluindo a `DATABASE_URL` de produção).
5. Defina `NEXT_PUBLIC_SITE_URL` com a URL final de produção (ex.: `https://orkciu.vercel.app`).
6. Rode `npx prisma migrate deploy` apontando para o banco de produção (ou
   adicione esse comando ao passo de build) para aplicar as migrations.
