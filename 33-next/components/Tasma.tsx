'use client';

// Pasek pod nagłówkiem: czerwona etykieta i fakty o firmie, które powoli przesuwają się w lewo.
// Ruch zatrzymuje przycisk, najechanie myszką albo ustawienie „ogranicz ruch” w systemie (wtedy pasek stoi i przesuwa się palcem).
import { useEffect, useState } from 'react';
import { ChevronRight, Pause, Play } from 'lucide-react';

export function Tasma({ etykieta, pozycje, zatrzymaj, wznow }: { etykieta: string; pozycje: string[]; zatrzymaj: string; wznow: string }) {
  const [stoi, setStoi] = useState(false);
  // Przy ograniczonym ruchu pasek stoi i da się go przewinąć; wtedy musi dać się też zaznaczyć klawiaturą.
  const [bezRuchu, setBezRuchu] = useState(false);
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    const ustaw = () => setBezRuchu(m.matches);
    ustaw();
    m.addEventListener('change', ustaw);
    return () => m.removeEventListener('change', ustaw);
  }, []);
  const lista = (ukryta: boolean) => (
    <ul aria-hidden={ukryta || undefined}>
      {pozycje.map((p) => (
        <li key={p}>
          <ChevronRight className="ikona" aria-hidden="true" />
          {p}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={stoi ? 'tasma tasma--stoi' : 'tasma'} role="group" aria-label={etykieta}>
      <b className="tasma-etykieta">{etykieta}</b>
      <div className="tasma-okno" tabIndex={bezRuchu ? 0 : undefined}>
        <div className="tasma-tor">
          {lista(false)}
          {/* druga kopia tylko po to, żeby ruch nie miał końca */}
          {lista(true)}
        </div>
      </div>
      <button type="button" className="tasma-stop" aria-label={stoi ? wznow : zatrzymaj} aria-pressed={stoi} onClick={() => setStoi((s) => !s)}>
        {stoi ? <Play className="ikona" aria-hidden="true" /> : <Pause className="ikona" aria-hidden="true" />}
      </button>
    </div>
  );
}
