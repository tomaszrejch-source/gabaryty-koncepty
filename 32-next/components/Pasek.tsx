'use client';

// Pasek podzakładek na telefonie przesuwa się palcem. Po wejściu na stronę ustawia się tak, żeby bieżącą pozycję było widać.
import { useEffect, useRef, type ReactNode } from 'react';

export function Pasek({ etykieta, children }: { etykieta: string; children: ReactNode }) {
  const lista = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const ul = lista.current;
    const a = ul?.querySelector<HTMLElement>('[aria-current]');
    if (!ul || !a) return;
    // Przesuwamy samą listę, nie stronę: scrollIntoView ruszyłby też całe okno.
    ul.scrollLeft = a.offsetLeft - (ul.clientWidth - a.offsetWidth) / 2;
  }, []);
  return (
    <nav className="podzakladki" aria-label={etykieta}>
      <ul ref={lista} className="w">
        {children}
      </ul>
    </nav>
  );
}
