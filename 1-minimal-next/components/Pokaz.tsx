'use client';

// Zdjęcia w tle startu: zmiana co 7 sekund. Przy ograniczonym ruchu (ustawienie systemu) zdjęcia stoją w miejscu.
import { useEffect, useState } from 'react';

export function Pokaz({
  zdjecia,
  etykieta,
}: {
  zdjecia: { src: string; alt: string }[];
  etykieta: string;
}) {
  const [aktywne, setAktywne] = useState(0);
  const ile = zdjecia.length;

  useEffect(() => {
    if (ile < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setAktywne((i) => (i + 1) % ile), 7000);
    return () => window.clearInterval(id);
  }, [ile]);

  return (
    <>
      <div className="pokaz" aria-hidden="true">
        {zdjecia.map((z, i) => (
          <img
            key={z.src}
            src={z.src}
            alt={z.alt}
            loading={i === 0 ? 'eager' : 'lazy'}
            className={i === aktywne ? 'aktywny' : undefined}
          />
        ))}
      </div>
      <div className="kropki" role="group" aria-label={etykieta}>
        {zdjecia.map((z, i) => (
          <button
            key={z.src}
            type="button"
            className={i === aktywne ? 'on' : undefined}
            aria-label={`${i + 1} / ${ile}`}
            aria-pressed={i === aktywne}
            onClick={() => setAktywne(i)}
          />
        ))}
      </div>
    </>
  );
}
