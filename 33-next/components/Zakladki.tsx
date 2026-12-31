'use client';

// Kolorowe zakładki na stronie startowej: cztery przyciski nad ciemnym polem, widać jedną treść naraz.
// Strzałki w lewo i w prawo przechodzą między zakładkami, tak jak w każdym zestawie kart.
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export function Zakladki({ etykieta, nazwy, children }: { etykieta: string; nazwy: { id: string; nazwa: string }[]; children: ReactNode[] }) {
  const [aktywna, setAktywna] = useState(0);
  const przyciski = useRef<(HTMLButtonElement | null)[]>([]);

  function klawisz(e: KeyboardEvent) {
    const krok = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!krok) return;
    e.preventDefault();
    const i = (aktywna + krok + nazwy.length) % nazwy.length;
    setAktywna(i);
    przyciski.current[i]?.focus();
  }

  return (
    <div className="karty">
      <div className="karty-pasek" role="tablist" aria-label={etykieta} onKeyDown={klawisz}>
        {nazwy.map((n, i) => (
          <button
            key={n.id}
            ref={(el) => {
              przyciski.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`karta-${n.id}`}
            className={`karta-guzik karta-guzik--${n.id}`}
            aria-selected={i === aktywna}
            aria-controls={`pole-${n.id}`}
            tabIndex={i === aktywna ? 0 : -1}
            onClick={() => setAktywna(i)}
          >
            {n.nazwa}
          </button>
        ))}
      </div>
      {nazwy.map((n, i) => (
        <div key={n.id} role="tabpanel" id={`pole-${n.id}`} aria-labelledby={`karta-${n.id}`} className="karty-pole" hidden={i !== aktywna}>
          <div className="w">{children[i]}</div>
        </div>
      ))}
    </div>
  );
}
