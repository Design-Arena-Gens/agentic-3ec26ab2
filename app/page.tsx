"use client";

import { useMemo, useState } from 'react';

const PROMPT =
  'photograph of a Luxury watch angled slightly on a marble table beside a crystal glass of whiskey, polished metal and amber reflections, premium product editorial style with warm cinematic lighting, captured on a medium format camera with a 100mm macro lens, set in an upscale lounge interior';

function buildUnsplashUrl(seed: number): string {
  const base = 'https://source.unsplash.com/1600x900/';
  const query = encodeURIComponent(
    'luxury watch, whiskey, marble table, crystal glass, lounge, warm cinematic lighting, macro product photography'
  );
  return `${base}?${query}&sig=${seed}`;
}

export default function Page() {
  const [seed, setSeed] = useState<number>(() => Math.floor(Math.random() * 1_000_000));
  const imgUrl = useMemo(() => buildUnsplashUrl(seed), [seed]);

  function regenerate() {
    setSeed((s) => (s + 1) % 1_000_000);
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Luxury Watch Editorial</h1>
        <p className="subtitle">Warm cinematic product scene</p>
      </header>

      <section className="stage">
        <div className="imageFrame">
          {/* Use plain img to avoid remote host config */}
          <img src={imgUrl} alt={PROMPT} className="image" crossOrigin="anonymous" />
          <div className="overlayWarm" />
          <div className="overlayVignette" />
          <div className="overlayGrain" />
        </div>
      </section>

      <section className="controls">
        <button className="btn" onClick={regenerate}>
          Regenerate
        </button>
        <a className="btn secondary" href={imgUrl} download>
          Download
        </a>
      </section>

      <section className="prompt">
        <h2>Scene description</h2>
        <p>{PROMPT}</p>
      </section>

      <footer className="footer">
        <span>Images sourced dynamically from Unsplash</span>
      </footer>
    </main>
  );
}
