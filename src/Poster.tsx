import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { STUDIO, THE_SYSTEM } from './links';

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

// As gravações do app em uso (quests, treino, nutrição, estudos, finanças e fé), sem som e em loop.
// Com "reduzir movimento", fica parado no primeiro quadro.
function AppTakes() {
  const reduce = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (reduce) {
      el.pause();
      return;
    }
    el.muted = true;
    el.play().catch(() => {});
  }, [reduce]);

  return (
    <video
      ref={video}
      src={asset('img/the-system-takes.mp4')}
      poster={asset('img/the-system-takes-poster.webp')}
      width={540}
      height={1168}
      muted
      loop
      playsInline
      preload="auto"
      aria-label="O The System em uso: o quadro de missões, a ficha de treino, a nutrição, os estudos, as finanças e a fé"
    />
  );
}

const HEADLINES = ['Melhore seus hábitos', 'Ajuste sua rotina'];

/**
 * A manchete digita uma frase, espera, apaga e digita a próxima, com o cursor piscando.
 * Começa quando a abertura termina. Com "reduzir movimento", mostra a primeira frase parada.
 */
function Typewriter({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const text = HEADLINES[index];

  useEffect(() => {
    if (!active || reduce) return;
    let delay: number;
    let step: () => void;
    if (!deleting && typed < text.length) {
      delay = 80;
      step = () => setTyped(typed + 1);
    } else if (!deleting) {
      delay = 2400;
      step = () => setDeleting(true);
    } else if (typed > 0) {
      delay = 35;
      step = () => setTyped(typed - 1);
    } else {
      delay = 400;
      step = () => {
        setDeleting(false);
        setIndex((index + 1) % HEADLINES.length);
      };
    }
    const timer = window.setTimeout(step, delay);
    return () => window.clearTimeout(timer);
  }, [active, reduce, index, typed, deleting, text.length]);

  const shown = reduce ? text.length : typed;
  const editing = deleting ? typed > 0 : typed < text.length;

  return (
    <h1 className="poster-title font-display uppercase">
      <span className="sr-only">{HEADLINES.join('. ')}.</span>
      <span aria-hidden="true">
        {text.slice(0, shown)}
        {!reduce && <span className={active && editing ? 'poster-caret is-typing' : 'poster-caret'} />}
        <span className="poster-ghost">{text.slice(shown)}</span>
      </span>
    </h1>
  );
}

// A primeira dobra é um perfil: a capa violeta (a manchete digitando e o app rodando) é decoração;
// o que importa é o ícone do app sobre a divisão, o nome e os selos das lojas.
// Durante a abertura, o pôster espera escondido e abre do centro quando ela termina.
export function Poster({ intro }: { intro: boolean }) {
  return (
    <header className={intro ? 'poster is-intro' : 'poster'}>
      <div className="poster-cover">
        <p className="poster-brand">
          <img src={asset('img/losanjos-monogram.webp')} alt="" width={380} height={220} />
          {STUDIO.name}
        </p>
        <Typewriter active={!intro} />
        <div className="poster-phone">
          <div className="poster-phone-body">
            <div className="poster-phone-screen">
              <AppTakes />
            </div>
          </div>
        </div>
      </div>

      <div className="poster-profile">
        <span className="poster-icon">
          <span>
            <img src={asset('img/the-system-icon.webp')} alt="" width={720} height={720} />
          </span>
        </span>
        <h2 className="poster-name">{THE_SYSTEM.name}</h2>
        <p className="poster-meta">{THE_SYSTEM.meta}</p>
        <p className="poster-pitch">{THE_SYSTEM.pitch}</p>
        <nav className="poster-stores" aria-label={`Baixar o ${THE_SYSTEM.name}`}>
          {THE_SYSTEM.stores.map((store) => (
            <a key={store.href} href={store.href} target="_blank" rel="noopener noreferrer" className="press">
              <img src={asset(store.badge)} alt={store.alt} width={store.width} height={store.height} />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
