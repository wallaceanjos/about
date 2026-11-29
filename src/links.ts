// Tudo o que o link da bio mostra. Só projetos e links reais da Losanjos Studios.

export const STUDIO = {
  name: 'Losanjos Studios',
  owner: 'Wallace dos Anjos',
};

export type MenuLink = { label: string; href?: string; note?: string; icon: 'heart' | 'book' };

export type StoreBadge = { href: string; badge: string; alt: string; width: number; height: number };

export const THE_SYSTEM = {
  name: 'The System',
  meta: 'Grátis · Android e iPhone',
  pitch: 'Sua rotina vira um jogo: missões diárias, XP e rank de E a S.',
  stores: [
    {
      href: 'https://play.google.com/store/apps/details?id=com.thesystem.app',
      badge: 'img/badge-google-play.png',
      alt: 'Disponível no Google Play',
      width: 393,
      height: 114,
    },
    {
      href: 'https://apps.apple.com/br/app/the-system/id6819947961',
      badge: 'img/badge-app-store.png',
      alt: 'Baixar na App Store',
      width: 394,
      height: 114,
    },
  ] satisfies StoreBadge[],
};

export const ADVENTO = {
  name: 'Advento',
  pitch: 'MMORPG cristão em desenvolvimento',
  links: [
    { label: 'Seja um colaborador', href: 'https://www.vakinha.com.br/vaquinha/ajuda-para-criar-um-game-cristao-de-verdade', icon: 'heart' },
    { label: 'GDD', href: 'https://wallaceanjos.github.io/advento-journey/', icon: 'book' },
  ] satisfies MenuLink[],
};

export type Social = { label: string; href: string; icon: 'instagram' | 'linkedin' | 'github' | 'behance' | 'mail' | 'whatsapp' };

export const SOCIALS: Social[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/wallace2anjos/', icon: 'instagram' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/wallace-dos-anjos/', icon: 'linkedin' },
  { label: 'GitHub', href: 'https://github.com/wallaceanjos/', icon: 'github' },
  { label: 'Behance', href: 'https://www.behance.net/wallace2anjos', icon: 'behance' },
  { label: 'E-mail', href: 'mailto:wallace2anjos@gmail.com', icon: 'mail' },
  { label: 'WhatsApp', href: 'https://wa.me/5521998886888', icon: 'whatsapp' },
];
