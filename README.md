# Losanjos Studios — links

Link-in-bio da Losanjos Studios, de Wallace dos Anjos: <https://wallaceanjos.github.io/about/>

A primeira dobra (375×667) é o perfil do **The System**, o app que transforma a sua rotina num jogo ([`src/Poster.tsx`](src/Poster.tsx)):

- uma abertura em toda carga (`src/Intro.tsx`): blocos violeta viram "THE SYSTEM", o contador do Sistema chega a 100 e o pôster abre do centro; um toque pula, e quem pede menos movimento não a vê;
- a manchete em Anton sobre o violeta, digitando "MELHORE SEUS HÁBITOS" e "AJUSTE SUA ROTINA" com o cursor piscando, e, à direita, o celular do vídeo promocional, em CSS 3D girando de leve, com o app rodando (`img/the-system-takes.mp4`, as gravações de quests, treino, nutrição, estudos, finanças e fé, sem som e em loop);
- embaixo da capa, como um perfil: o ícone do app grande sobre a divisão, o nome, "Grátis · Android e iPhone", a frase e os selos do Google Play e da App Store (um sobre o outro no celular).

Abaixo da dobra:

- **Advento**, o MMORPG cristão em desenvolvimento: "Seja um colaborador" (a vaquinha) e o GDD;
- as redes e o contato, numa fileira de ícones.

Os links ficam em [`src/links.ts`](src/links.ts). As imagens e o vídeo ficam em `public/img/`.
A página de download que vai na bio do Instagram, nos stories e na DM (`/about/the-system/`) é só essa primeira dobra, com a mesma abertura: [`the-system/index.html`](the-system/index.html) + [`src/the-system.tsx`](src/the-system.tsx).

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # tsc --noEmit
npm run build    # dist/ (base /about/)
```

O deploy é automático: todo push no `master` publica no GitHub Pages (`.github/workflows/pages.yml`).
