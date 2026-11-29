import { StrictMode, useCallback, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Intro, shouldPlayIntro } from './Intro';
import { Poster } from './Poster';
import './index.css';

// A página de download dos stories e da DM: só a primeira dobra do about, com a mesma abertura.
function TheSystemPage() {
  const [intro, setIntro] = useState(shouldPlayIntro);
  const endIntro = useCallback(() => setIntro(false), []);

  return (
    <main>
      {intro && <Intro onDone={endIntro} />}
      <Poster intro={intro} />
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TheSystemPage />
  </StrictMode>,
);
