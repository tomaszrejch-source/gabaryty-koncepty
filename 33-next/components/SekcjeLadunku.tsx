'use client';

// Pasek działów strony ładunku. Otwarta zakładka z rzędu usług „rozwija się” w ten pasek: nazwa ładunku, działy strony
// i przycisk wyceny. Pasek przykleja się pod nagłówkiem i pokazuje, który dział jest teraz na ekranie.
import { useEffect, useRef } from 'react';

export type Dzial = { id: string; nazwa: string };

export function SekcjeLadunku({
  etykieta,
  nazwa,
  dzialy,
  wycena,
}: {
  etykieta: string;
  nazwa: string;
  dzialy: Dzial[];
  wycena: { adres: string; napis: string };
}) {
  const pasek = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = pasek.current;
    const lista = nav?.querySelector('ul');
    if (!nav || !lista) return;
    const linki = new Map<string, HTMLAnchorElement>();
    lista.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => linki.set(a.hash.slice(1), a));
    const cele = [...linki.keys()].map((id) => document.getElementById(id)).filter((x): x is HTMLElement => x !== null);
    let teraz: string | undefined;
    let czeka = 0;

    const ustaw = () => {
      czeka = 0;
      // Bieżący dział to ostatni, którego góra minęła linię tuż pod paskiem. Na samej górze strony nie ma żadnego.
      const linia = nav.getBoundingClientRect().bottom + 28;
      let biezacy: string | undefined;
      for (const c of cele) if (c.getBoundingClientRect().top <= linia) biezacy = c.id;
      if (biezacy === teraz) return;
      teraz = biezacy;
      linki.forEach((a, id) => (id === biezacy ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
      const a = biezacy ? linki.get(biezacy) : undefined;
      // Na telefonie pasek przesuwa się palcem: bieżący dział ma być widoczny. Przesuwamy samą listę, nie stronę.
      // Na samej górze strony, gdzie żaden dział nie jest bieżący, lista wraca na początek.
      if (lista.scrollWidth > lista.clientWidth) lista.scrollTo({ left: a ? a.offsetLeft - (lista.clientWidth - a.offsetWidth) / 2 : 0, behavior: 'smooth' });
    };
    const ruch = () => {
      if (!czeka) czeka = requestAnimationFrame(ustaw);
    };
    ustaw();
    window.addEventListener('scroll', ruch, { passive: true });
    window.addEventListener('resize', ruch);
    return () => {
      window.removeEventListener('scroll', ruch);
      window.removeEventListener('resize', ruch);
      if (czeka) cancelAnimationFrame(czeka);
    };
  }, []);

  return (
    <nav ref={pasek} className="dzialy" aria-label={etykieta}>
      <div className="w dzialy-in">
        <b className="dzialy-nazwa">{nazwa}</b>
        <ul>
          {dzialy.map((d) => (
            <li key={d.id}>
              <a href={`#${d.id}`}>{d.nazwa}</a>
            </li>
          ))}
        </ul>
        <a className="p p--pelny" href={wycena.adres}>
          {wycena.napis}
        </a>
      </div>
    </nav>
  );
}
