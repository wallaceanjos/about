import { useCallback, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BookOpen, Github, HandHeart, Instagram, Linkedin, Mail, MessageCircle, Palette } from 'lucide-react';
import { Intro, shouldPlayIntro } from './Intro';
import { ADVENTO, SOCIALS, STUDIO, type MenuLink, type Social } from './links';
import { Poster, asset } from './Poster';

const MENU_ICON = { heart: HandHeart, book: BookOpen } as const;
const SOCIAL_ICON = { instagram: Instagram, linkedin: Linkedin, github: Github, behance: Palette, mail: Mail, whatsapp: MessageCircle } as const;

// Aparece ao entrar na tela, uma vez só. Com "reduzir movimento", já aparece pronto.
function Reveal({ index = 0, children }: { index?: number; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.08 * index, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const TONE = {
  violet: 'bg-violet text-white hover:bg-violet-soft',
  gold: 'bg-gold text-black hover:bg-gold-soft',
  dark: 'bg-white/[0.08] text-ink hover:bg-white/[0.14]',
} as const;

// Uma opção do "menu" do card, como na tela de título de um jogo. Sem href fica desativada (ex.: iOS em revisão).
function MenuButton({ link, tone }: { link: MenuLink; tone: keyof typeof TONE }) {
  const Icon = MENU_ICON[link.icon];
  const base = 'press flex min-h-12 items-center justify-center gap-2 px-4 text-[15px] font-semibold';

  if (!link.href) {
    return (
      <div className={`${base} cursor-not-allowed flex-col gap-0 bg-white/[0.04] text-mute`} aria-disabled="true">
        <span className="flex items-center gap-2">
          <Icon className="size-[18px] shrink-0" aria-hidden="true" />
          {link.label}
        </span>
        <span className="text-[12px] font-medium leading-none">{link.note}</span>
      </div>
    );
  }

  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={`${base} ${TONE[tone]} cursor-pointer`}>
      <Icon className="size-[18px] shrink-0" aria-hidden="true" />
      {link.label}
    </a>
  );
}

function Advento() {
  const [support, gdd] = ADVENTO.links;
  return (
    <section
      aria-labelledby="advento"
      className="mx-auto grid w-full max-w-[1240px] items-center gap-8 px-[var(--m)] py-24 md:grid-cols-[7fr_5fr] md:gap-12 md:py-[14vh]"
    >
      <Reveal>
        <img
          src={asset('img/advento-detail.webp')}
          width={1040}
          height={650}
          loading="lazy"
          alt="O Discípulo com o cajado no caminho de pedra de Primórdia, a vila inicial do Advento"
          className="aspect-[16/10] h-auto w-full object-cover"
        />
      </Reveal>
      <Reveal index={1}>
        <h2 id="advento">
          <img src={asset('img/advento-logo.webp')} alt={ADVENTO.name} width={413} height={157} loading="lazy" className="h-auto w-56" />
        </h2>
        <p className="mb-6 mt-3 text-[18px] leading-normal">{ADVENTO.pitch}</p>
        <div className="grid grid-cols-[1fr_auto] gap-2 sm:max-w-[360px]">
          <MenuButton link={support} tone="gold" />
          <MenuButton link={gdd} tone="dark" />
        </div>
      </Reveal>
    </section>
  );
}

function SocialLink({ social }: { social: Social }) {
  const Icon = SOCIAL_ICON[social.icon];
  const external = social.href.startsWith('http');
  return (
    <a
      href={social.href}
      aria-label={social.label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="press flex size-12 cursor-pointer items-center justify-center bg-white/[0.06] text-mute hover:bg-white/[0.12] hover:text-ink"
    >
      <Icon className="size-5" aria-hidden="true" />
    </a>
  );
}

export default function App() {
  const [intro, setIntro] = useState(shouldPlayIntro);
  const endIntro = useCallback(() => setIntro(false), []);

  return (
    <>
      {intro && <Intro onDone={endIntro} />}
      <Poster intro={intro} />
      <main>
        <Advento />
      </main>
      <footer className="mx-auto flex w-full max-w-[1240px] flex-col gap-5 px-[var(--m)] pb-10 md:flex-row md:items-center md:justify-between">
        <Reveal>
          <nav aria-label="Redes sociais e contato" className="flex gap-2">
            {SOCIALS.map((social) => (
              <SocialLink key={social.label} social={social} />
            ))}
          </nav>
        </Reveal>
        <p className="text-[14px] text-mute">
          © {new Date().getFullYear()} {STUDIO.name} · {STUDIO.owner}
        </p>
      </footer>
    </>
  );
}
