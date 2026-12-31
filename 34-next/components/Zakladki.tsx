'use client';

// Zakładki w białej karcie z lewej strony i treść z prawej: widać jedną treść naraz.
// Na telefonie karta zmienia się w rząd przycisków nad treścią. Strzałki na klawiaturze przechodzą między zakładkami.
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export function Zakladki({ etykieta, nazwy, children }: { etykieta: string; nazwy: { id: string; nazwa: string }[]; children: ReactNode[] }) {
  const [aktywna, setAktywna] = useState(0);
  const przyciski = useRef<(HTMLButtonElement | null)[]>([]);

  function klawisz(e: KeyboardEvent) {
    const ile = nazwy.length;
    let i = -1;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') i = (aktywna + 1) % ile;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') i = (aktywna - 1 + ile) % ile;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = ile - 1;
    if (i < 0) return;
    e.preventDefault();
    setAktywna(i);
    przyciski.current[i]?.focus();
  }

  function wybierz(i: number) {
    setAktywna(i);
    // Na telefonie wybrana zakładka przesuwa się na widok w swoim rzędzie; strona zostaje na miejscu.
    const p = przyciski.current[i];
    const rzad = p?.parentElement;
    if (p && rzad && rzad.scrollWidth > rzad.clientWidth) rzad.scrollTo({ left: p.offsetLeft - (rzad.clientWidth - p.offsetWidth) / 2, behavior: 'instant' });
  }

  return (
    <div className="zakladki">
      <div className="zakladki-karta" role="tablist" aria-label={etykieta} onKeyDown={klawisz}>
        {nazwy.map((n, i) => (
          <button
            key={n.id}
            ref={(el) => {
              przyciski.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`zakladka-${n.id}`}
            aria-selected={i === aktywna}
            aria-controls={`pole-${n.id}`}
            tabIndex={i === aktywna ? 0 : -1}
            onClick={() => wybierz(i)}
          >
            {n.nazwa}
          </button>
        ))}
      </div>
      <div className="zakladki-pola">
        {nazwy.map((n, i) => (
          <div key={n.id} role="tabpanel" id={`pole-${n.id}`} aria-labelledby={`zakladka-${n.id}`} tabIndex={0} hidden={i !== aktywna}>
            {children[i]}
          </div>
        ))}
      </div>
    </div>
  );
}
