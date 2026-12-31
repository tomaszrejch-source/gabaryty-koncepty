'use client';

// Okienko „Zadzwonimy do Ciebie”. Otwierają je wszystkie przyciski „Zostaw numer” (linki do #numer), więc nikt nie traci miejsca,
// w którym czyta. Gdy pole na numer widać już na ekranie, przycisk tylko je zaznacza.
// Bez JavaScriptu te same linki prowadzą do formularza na stronie.
import { useEffect, useRef, type MouseEvent as KlikReact, type ReactNode } from 'react';
import { X } from 'lucide-react';

function widocznePole(): HTMLInputElement | undefined {
  const gora = document.querySelector('.naglowek')?.getBoundingClientRect().bottom ?? 0;
  return [...document.querySelectorAll<HTMLInputElement>('main input[type=tel], .cta input[type=tel]')].find((x) => {
    const r = x.getBoundingClientRect();
    return r.height > 0 && r.top >= gora && r.bottom <= window.innerHeight;
  });
}

function zaznacz(pole: HTMLInputElement) {
  pole.focus({ preventScroll: true });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  pole.animate([{ boxShadow: '0 0 0 0 rgba(246, 166, 35, 0.9)' }, { boxShadow: '0 0 0 16px rgba(246, 166, 35, 0)' }], { duration: 550, iterations: 2 });
}

export function OknoNumeru({ zamknij, children }: { zamknij: string; children: ReactNode }) {
  const okno = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function klik(e: MouseEvent) {
      if (!(e.target as Element).closest?.('a[href="#numer"]') || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      const pole = widocznePole();
      if (pole) {
        zaznacz(pole);
        return;
      }
      okno.current?.showModal();
      okno.current?.querySelector<HTMLElement>('input[type=tel], .dzieki')?.focus();
    }
    document.addEventListener('click', klik);

    // Pływający przycisk znika, gdy na ekranie jest już pole na numer albo taki sam biały przycisk, żeby ich nie zasłaniał.
    const naEkranie = new Set<Element>();
    const obserwator = new IntersectionObserver((zmiany) => {
      for (const x of zmiany) {
        if (x.isIntersecting) naEkranie.add(x.target);
        else naEkranie.delete(x.target);
      }
      document.documentElement.classList.toggle('numer-widac', naEkranie.size > 0);
    });
    document.querySelectorAll('.cta-form, .karta-formularza, main .p--pelny').forEach((x) => obserwator.observe(x));
    // Na telefonie pływające przyciski i strzałka chowają się, gdy widać sporą część karty z polem na numer.
    const duze = new Set<Element>();
    const karty = new IntersectionObserver(
      (zmiany) => {
        for (const x of zmiany) {
          if (x.intersectionRatio >= 0.4) duze.add(x.target);
          else duze.delete(x.target);
        }
        document.documentElement.classList.toggle('pole-widac', duze.size > 0);
      },
      { threshold: [0.4] },
    );
    document.querySelectorAll('.cta-form, .karta-formularza:not(.wycena-karta)').forEach((x) => karty.observe(x));
    // Karta wyceny jest wyższa niż ekran telefonu, więc liczy się to, czy zajmuje środek ekranu.
    const srodek = new IntersectionObserver(
      (zmiany) => {
        for (const x of zmiany) {
          if (x.isIntersecting) duze.add(x.target);
          else duze.delete(x.target);
        }
        document.documentElement.classList.toggle('pole-widac', duze.size > 0);
      },
      { rootMargin: '-30% 0px -30% 0px' },
    );
    document.querySelectorAll('.wycena-karta').forEach((x) => srodek.observe(x));

    return () => {
      document.removeEventListener('click', klik);
      obserwator.disconnect();
      karty.disconnect();
      srodek.disconnect();
    };
  }, []);

  // Dotknięcie przyciemnionego tła trafia w sam <dialog>.
  function tlo(e: KlikReact) {
    if (e.target === okno.current) okno.current?.close();
  }

  return (
    <dialog ref={okno} className="okno" aria-labelledby="h-okno" onClick={tlo}>
      <div className="okno-in numer-karta">
        <button type="button" className="okno-zamknij" aria-label={zamknij} onClick={() => okno.current?.close()}>
          <X className="ikona" aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
