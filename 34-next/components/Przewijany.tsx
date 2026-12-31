'use client';

// Rząd, który na telefonie przesuwa się palcem (pasek usług, podzakładki). Po wejściu na stronę ustawia się tak,
// żeby bieżącą pozycję było widać.
import { useEffect, useRef, type ReactNode } from 'react';

export function Przewijany({ className, children }: { className?: string; children: ReactNode }) {
  const lista = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const ul = lista.current;
    const a = ul?.querySelector<HTMLElement>('[aria-current]');
    if (!ul || !a) return;
    // Przesuwamy samą listę, nie stronę: scrollIntoView ruszyłby też całe okno.
    ul.scrollLeft = a.offsetLeft - (ul.clientWidth - a.offsetWidth) / 2;
  }, []);
  return (
    <ul ref={lista} className={className}>
      {children}
    </ul>
  );
}
