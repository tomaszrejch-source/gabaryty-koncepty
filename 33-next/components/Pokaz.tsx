'use client';

// Zdjęcia na starcie: zmiana co 6 sekund, strzałki po bokach i kropki na dole. Przy ograniczonym ruchu stoją w miejscu.
// Przeglądarka pobiera tylko zdjęcie bieżące i sąsiednie, więc pierwsze nie czeka na pozostałe.
// Na telefonie wystarcza plik o szerokości 960 px (sizes 80vw): największy ważył dwa razy tyle i opóźniał pierwszy widok.
import { useEffect, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export type ZdjecieTla = { src: string; srcSet: string; width: number; height: number; alt: string; punkt: string };

const CZAS = 6000;

export function Pokaz({
  zdjecia,
  etykieta,
  poprzednie,
  nastepne,
  children,
}: {
  zdjecia: ZdjecieTla[];
  etykieta: string;
  poprzednie: string;
  nastepne: string;
  children: ReactNode; // napis na zdjęciu
}) {
  const [aktywne, setAktywne] = useState(0);
  const [gotowe, setGotowe] = useState(false); // dopiero po wczytaniu strony pobieramy kolejne zdjęcia
  const [reka, setReka] = useState(false); // ktoś sam wybrał zdjęcie: automat przestaje je zmieniać
  const ile = zdjecia.length;
  const w = (i: number) => (i + ile) % ile;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = () => setGotowe(true);
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  useEffect(() => {
    if (!gotowe || reka) return;
    const id = window.setTimeout(() => setAktywne((i) => w(i + 1)), CZAS);
    return () => window.clearTimeout(id);
  }, [gotowe, reka, aktywne, ile]); // eslint-disable-line react-hooks/exhaustive-deps

  function wybierz(i: number) {
    setReka(true);
    setGotowe(true);
    setAktywne(w(i));
  }

  return (
    <section className="pokaz" aria-roledescription="carousel" aria-label={etykieta}>
      <div className="pokaz-zdjecia">
        {zdjecia.map((z, i) => {
          const pobieraj = i === 0 || i === aktywne || (gotowe && (i === w(aktywne + 1) || i === w(aktywne - 1)));
          return (
            <img
              key={z.src}
              src={pobieraj ? z.src : undefined}
              srcSet={pobieraj ? z.srcSet : undefined}
              sizes="(max-width: 760px) 80vw, 100vw"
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
      <div className="pokaz-napis">{children}</div>
      <button type="button" className="pokaz-strzalka pokaz-strzalka--lewa" aria-label={poprzednie} onClick={() => wybierz(aktywne - 1)}>
        <ChevronLeft className="ikona" aria-hidden="true" />
      </button>
      <button type="button" className="pokaz-strzalka pokaz-strzalka--prawa" aria-label={nastepne} onClick={() => wybierz(aktywne + 1)}>
        <ChevronRight className="ikona" aria-hidden="true" />
      </button>
      <div className="kropki" role="group" aria-label={etykieta}>
        {zdjecia.map((z, i) => (
          <button key={z.src} type="button" aria-label={`${etykieta} ${i + 1} / ${ile}`} aria-pressed={i === aktywne} onClick={() => wybierz(i)}>
            <span />
          </button>
        ))}
      </div>
    </section>
  );
}
