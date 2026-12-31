'use client';

// Strzałka do góry na każdej stronie. Pojawia się po przewinięciu, a po naciśnięciu szybko wraca na początek.
// Ten sam komponent pilnuje też, kiedy nagłówek ma dostać tło.
import { useEffect, useRef, useState, type MouseEvent } from 'react';

const CZAS = 320; // ile trwa powrót na górę, w milisekundach, niezależnie od długości strony

function naGore() {
  const start = window.scrollY;
  const skocz = (top: number) => window.scrollTo({ top, behavior: 'instant' });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    skocz(0);
    return;
  }
  // Kółko myszki albo palec na ekranie przerywa powrót, żeby strona nie walczyła z użytkownikiem.
  const stop = new AbortController();
  for (const z of ['wheel', 'touchstart'] as const) {
    window.addEventListener(z, () => stop.abort(), { passive: true, signal: stop.signal });
  }
  const od = performance.now();
  const krok = (teraz: number) => {
    if (stop.signal.aborted) return;
    const p = Math.min(1, Math.max(0, (teraz - od) / CZAS));
    skocz(Math.round(start * (1 - p) ** 3));
    if (p < 1) requestAnimationFrame(krok);
    else stop.abort();
  };
  requestAnimationFrame(krok);
}

export function DoGory({ etykieta }: { etykieta: string }) {
  const znak = useRef<HTMLSpanElement>(null);
  const prog = useRef<HTMLSpanElement>(null);
  const [widac, setWidac] = useState(false);

  // Drugi, krótki znacznik: po pierwszym ruchu strony przezroczysty nagłówek dostaje czarne tło.
  useEffect(() => {
    const el = prog.current;
    if (!el) return;
    const obserwator = new IntersectionObserver(([w]) => document.documentElement.classList.toggle('ruszone', !w.isIntersecting));
    obserwator.observe(el);
    return () => obserwator.disconnect();
  }, []);

  // Znacznik leży na górze strony. Gdy wyjdzie poza ekran, pokazujemy strzałkę (bez liczenia przy każdym przewinięciu).
  useEffect(() => {
    const el = znak.current;
    if (!el) return;
    const obserwator = new IntersectionObserver(([w]) => {
      setWidac(!w.isIntersecting);
      document.documentElement.classList.toggle('przewiniete', !w.isIntersecting); // pływający przycisk „Zostaw numer”
    });
    obserwator.observe(el);
    return () => obserwator.disconnect();
  }, []);

  function klik(e: MouseEvent) {
    naGore();
    // Naciśnięcie z klawiatury: strzałka zaraz zniknie, więc zaznaczenie przechodzi na logo u góry.
    if (e.detail === 0) document.querySelector<HTMLElement>('.logo')?.focus({ preventScroll: true });
  }

  return (
    <>
      <span ref={znak} className="do-gory-znak" aria-hidden="true" />
      <span ref={prog} className="naglowek-znak" aria-hidden="true" />
      <button
        type="button"
        className={widac ? 'do-gory widac' : 'do-gory'}
        aria-label={etykieta}
        title={etykieta}
        onClick={klik}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 20V5M5 11.5L12 4.5L19 11.5" />
        </svg>
      </button>
    </>
  );
}
