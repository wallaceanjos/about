import { useEffect, useState, type CSSProperties } from 'react';

const WORD = 'THE SYSTEM';
const DURATION_MS = 2500;
const COUNT_MS = 1600;

const CORNERS = [
  ['THE SYSTEM', 'LOSANJOS STUDIOS'],
  ['RANK E → S', '6 PILARES'],
  ['SUA ROTINA', 'VIRA UM JOGO.'],
] as const;

// Cada letra guarda a sua ordem (sem contar o espaço) para escalonar os blocos.
const LETTERS = [...WORD].map((char, position) => ({
  char,
  position,
  order: [...WORD.slice(0, position)].filter((c) => c !== ' ').length,
}));

// A abertura roda em toda carga da página, menos para quem pediu menos movimento.
export function shouldPlayIntro() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * A abertura: um bloco violeta por letra vira "THE SYSTEM", o contador do Sistema chega a 100
 * e o pôster abre do centro por baixo. Toque, rolagem ou tecla pulam direto para o pôster.
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = 'hidden';

    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min((now - start) / COUNT_MS, 1);
      setCount(Math.round(100 * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    const timer = window.setTimeout(onDone, DURATION_MS);
    const skipEvents = ['pointerdown', 'wheel', 'keydown'] as const;
    skipEvents.forEach((name) => window.addEventListener(name, onDone));

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      skipEvents.forEach((name) => window.removeEventListener(name, onDone));
      root.style.overflow = previousOverflow;
    };
  }, [onDone]);

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-hud">
        {CORNERS.map(([title, detail]) => (
          <p key={title}>
            <span>{title}</span>
            <span>{detail}</span>
          </p>
        ))}
        <p>
          <span>Carregando o sistema</span>
          <span>{String(count).padStart(3, '0')} / 100</span>
        </p>
      </div>
      <p className="intro-word">
        {LETTERS.map(({ char, position, order }) =>
          char === ' ' ? (
            <span key={position} className="intro-gap" />
          ) : (
            <span key={position} className="intro-letter" style={{ '--i': order } as CSSProperties}>
              {char}
            </span>
          ),
        )}
      </p>
    </div>
  );
}
