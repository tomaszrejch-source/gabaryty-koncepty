'use client';

// Galeria na podstronie ładunku: duże zdjęcia przesuwane palcem albo strzałkami, pod nimi miniatury.
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export type ZdjecieGalerii = { src: string; srcSet: string; width: number; height: number; alt: string };

export function Galeria({ zdjecia, etykieta }: { zdjecia: ZdjecieGalerii[]; etykieta: string }) {
  const tor = useRef<HTMLDivElement>(null);
  const [nr, setNr] = useState(0);
  const [pobrane, setPobrane] = useState<number[]>([0]); // które duże zdjęcia już pobieramy; lista tylko rośnie
  const ile = zdjecia.length;

  // Sąsiednie zdjęcia pobieramy dopiero po wczytaniu strony, zawsze o krok przed oglądającym.
  useEffect(() => {
    const dalej = () => setPobrane((x) => [...new Set([...x, nr, (nr + 1) % ile, (nr + ile - 1) % ile])]);
    if (document.readyState === 'complete') dalej();
    else window.addEventListener('load', dalej, { once: true });
    return () => window.removeEventListener('load', dalej);
  }, [nr, ile]);

  function pokaz(i: number) {
    const el = tor.current;
    if (!el) return;
    const cel = (i + ile) % ile;
    el.scrollTo({ left: cel * el.clientWidth, behavior: Math.abs(cel - nr) > 1 ? 'instant' : 'smooth' });
    setNr(cel);
  }

  return (
    <div className="galeria">
      <div className="galeria-okno">
        <div
          ref={tor}
          className="galeria-tor"
          tabIndex={ile > 1 ? 0 : undefined}
          role={ile > 1 ? 'group' : undefined}
          aria-label={ile > 1 ? etykieta : undefined}
          onScroll={(e) => setNr(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        >
          {zdjecia.map((z, i) => (
            <img
              key={z.src}
              src={pobrane.includes(i) ? z.src : undefined}
              srcSet={pobrane.includes(i) ? z.srcSet : undefined}
              sizes="(max-width: 1023px) 100vw, 760px"
              width={z.width}
              height={z.height}
              alt={z.alt}
              decoding="async"
            />
          ))}
        </div>
        {ile > 1 && (
          <>
            <button type="button" className="galeria-w galeria-w--l" aria-label={`${etykieta} −1`} onClick={() => pokaz(nr - 1)}>
              <ChevronLeft className="ikona" aria-hidden="true" />
            </button>
            <button type="button" className="galeria-w galeria-w--p" aria-label={`${etykieta} +1`} onClick={() => pokaz(nr + 1)}>
              <ChevronRight className="ikona" aria-hidden="true" />
            </button>
            <span className="galeria-nr">
              {nr + 1} / {ile}
            </span>
          </>
        )}
      </div>
      {ile > 1 && (
        <div className="miniatury">
          {zdjecia.map((z, i) => (
            <button key={z.src} type="button" aria-label={`${etykieta} ${i + 1}: ${z.alt}`} aria-pressed={i === nr} onClick={() => pokaz(i)}>
              <img src={z.src.replace(/-\d+\.webp$/, '-240.webp')} width={z.width} height={z.height} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
