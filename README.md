# Prime Esthetics Salvador — Landing Page Grupo VIP

Campanha **“Você ganhou 1 ml de Skinbooster PHD”**. Página única, estática, sem backend.
Stack: Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion.

## Antes de publicar

1. **Link do grupo VIP** — preencha `vipGroupUrl` em `src/config/campaign.ts`.
   Enquanto estiver vazio, o botão não leva a lugar nenhum.
2. **Endereço da página** (opcional) — preencha `siteUrl` no mesmo arquivo se usar domínio próprio.
   Na Vercel, sem esse campo, o endereço de produção do projeto é usado automaticamente.
3. **Rastreamento** (opcional) — preencha `metaPixelId` e/ou `ga4MeasurementId` em `analytics`.
   Os scripts só são carregados quando os IDs existem.

Todos os textos (títulos, botões, validade, condições) ficam em `src/config/campaign.ts`.

## Rastreamento do clique

Ao clicar em qualquer botão do grupo VIP (`src/lib/track.ts`):

| Destino | Evento | Parâmetros |
|---|---|---|
| Google Tag Manager (`dataLayer`) | `join_group` | `group_id`, `button_position` (`principal` ou `fixo`) |
| Meta Pixel | `Lead` (padrão) | `content_name`, `content_category` |
| Google Analytics 4 | `join_group` | `group_id`, `button_position` |

O visitante é redirecionado ao grupo logo após o envio (no máximo 350 ms de espera).

## Imagens

- `public/images/hero.jpg` — fotografia principal. **Hoje é um recorte da peça de Stories
  (região sem textos aplicados).** Ao receber a foto original sem textos, substitua este arquivo
  mantendo o nome e rode `npm run imagem-compartilhamento`.
- `public/brand/` — logos originais (apenas com margens transparentes removidas) e símbolo.
- `src/app/opengraph-image.jpg` — prévia de compartilhamento (WhatsApp/Instagram), gerada por
  `npm run imagem-compartilhamento`.
- `src/app/icon.png`, `apple-icon.png`, `favicon.ico` — gerados por `npm run imagens -- <pasta-dos-originais>`.

## Comandos

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
```

## Publicar na Vercel

1. Envie a pasta para um repositório no GitHub.
2. Na Vercel: **Add New → Project**, importe o repositório (framework detectado: Next.js).
3. Nenhuma variável de ambiente é necessária. Clique em **Deploy**.

Ou, pela linha de comando: `npx vercel --prod`.
