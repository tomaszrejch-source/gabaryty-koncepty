'use client';

// Zdjęcia w tle startu: zmiana co 7 sekund. Przy ograniczonym ruchu (ustawienie systemu) zdjęcia stoją w miejscu.
// Przeglądarka pobiera tylko zdjęcie pierwsze, aktywne i następne. Pozostałe czekają na swoją kolej.
import { useEffect, useState } from 'react';

type Zdjecie = { src: string; srcSet: string; width: number; height: number; alt: string };

export function Pokaz({
  zdjecia,
  etykieta,
}: {
  zdjecia: Zdjecie[];
  etykieta: string;
}) {
  const [aktywne, setAktywne] = useState(0);
  const ile = zdjecia.length;
  const nastepne = ile > 0 ? (aktywne + 1) % ile : 0;

  useEffect(() => {
    if (ile < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setAktywne((i) => (i + 1) % ile), 7000);
    return () => window.clearInterval(id);
  }, [ile]);

  return (
    <>
      <div className="pokaz" aria-hidden="true">
        {zdjecia.map((z, i) => {
          const pobieraj = i === 0 || i === aktywne || i === nastepne;
          return (
            <img
              key={z.src}
              src={pobieraj ? z.src : undefined}
              srcSet={pobieraj ? z.srcSet : undefined}
              sizes="100vw"
              width={z.width}
              height={z.height}
              alt={z.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'auto'}
              decoding="async"
              className={i === aktywne ? 'aktywny' : undefined}
            />
          );
        })}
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
