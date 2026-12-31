'use client';

// Zdjęcia w tle na starcie: zmiana co 7 sekund, paski na dole pokazują, ile zostało. Przy ograniczonym ruchu stoją w miejscu.
// Przeglądarka pobiera tylko zdjęcie bieżące i następne, więc pierwsze nie czeka na pozostałe.
import { useEffect, useState } from 'react';

export type ZdjecieTla = { src: string; srcSet: string; width: number; height: number; alt: string; punkt: string };

const CZAS = 7000;

export function Pokaz({ zdjecia, etykieta }: { zdjecia: ZdjecieTla[]; etykieta: string }) {
  const [aktywne, setAktywne] = useState(0);
  const [gotowe, setGotowe] = useState(false); // dopiero po wczytaniu strony pobieramy drugie zdjęcie
  const ile = zdjecia.length;
  const nastepne = (aktywne + 1) % ile;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = () => setGotowe(true);
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  useEffect(() => {
    if (!gotowe) return;
    const id = window.setTimeout(() => setAktywne((i) => (i + 1) % ile), CZAS);
    return () => window.clearTimeout(id);
  }, [gotowe, aktywne, ile]);

  return (
    <>
      <div className="pokaz">
        {zdjecia.map((z, i) => {
          const pobieraj = i === 0 || i === aktywne || (gotowe && i === nastepne);
          return (
            <img
              key={z.src}
              src={pobieraj ? z.src : undefined}
              srcSet={pobieraj ? z.srcSet : undefined}
              sizes="(max-width: 760px) 480px, 100vw"
              width={z.width}
              height={z.height}
              alt={i === aktywne ? z.alt : ''}
              style={{ objectPosition: z.punkt }}
              loading={i === 0 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : 'low'}
              decoding={i === 0 ? 'sync' : 'async'}
              className={i === aktywne ? 'aktywne' : undefined}
            />
          );
        })}
      </div>
      <div className="paski" role="group" aria-label={etykieta}>
        {zdjecia.map((z, i) => (
          <button
            key={z.src}
            type="button"
            className={i === aktywne ? (gotowe ? 'teraz biegnie' : 'teraz') : undefined}
            aria-label={`${etykieta} ${i + 1} / ${ile}`}
            aria-pressed={i === aktywne}
            onClick={() => setAktywne(i)}
          >
            <span />
          </button>
        ))}
      </div>
    </>
  );
}
