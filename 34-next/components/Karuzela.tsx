'use client';

// Rząd kafli, który przesuwa się w bok: palcem, kółkiem myszki albo strzałkami pod spodem.
// Strzałka gaśnie, gdy w jej stronę nie ma już nic do pokazania.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function Karuzela({ etykieta, poprzednie, nastepne, children }: { etykieta: string; poprzednie: string; nastepne: string; children: ReactNode[] }) {
  const tor = useRef<HTMLUListElement>(null);
  const [koniec, setKoniec] = useState({ lewy: true, prawy: false });

  useEffect(() => {
    const ul = tor.current;
    if (!ul) return;
    const sprawdz = () => setKoniec({ lewy: ul.scrollLeft < 4, prawy: ul.scrollLeft + ul.clientWidth > ul.scrollWidth - 4 });
    sprawdz();
    ul.addEventListener('scroll', sprawdz, { passive: true });
    window.addEventListener('resize', sprawdz);
    return () => {
      ul.removeEventListener('scroll', sprawdz);
      window.removeEventListener('resize', sprawdz);
    };
  }, []);

  // Jedno naciśnięcie przesuwa o tyle kafli, ile mieści się na ekranie (co najmniej o jeden).
  function przesun(kierunek: 1 | -1) {
    const ul = tor.current;
    const kafel = ul?.querySelector('li');
    if (!ul || !kafel) return;
    const krok = kafel.getBoundingClientRect().width + parseFloat(getComputedStyle(ul).columnGap || '0');
    const ile = Math.max(1, Math.floor(ul.clientWidth / krok));
    const plynnie = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    ul.scrollBy({ left: kierunek * ile * krok, behavior: plynnie ? 'smooth' : 'instant' });
  }

  return (
    <div className="karuzela">
      <ul ref={tor} className="karuzela-tor" aria-label={etykieta}>
        {children.map((dziecko, i) => (
          <li key={i}>{dziecko}</li>
        ))}
      </ul>
      <div className="w karuzela-strzalki">
        <button type="button" aria-label={poprzednie} disabled={koniec.lewy} onClick={() => przesun(-1)}>
          <ArrowLeft className="ikona" aria-hidden="true" />
        </button>
        <button type="button" aria-label={nastepne} disabled={koniec.prawy} onClick={() => przesun(1)}>
          <ArrowRight className="ikona" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
