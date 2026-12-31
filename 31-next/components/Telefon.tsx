'use client';

// Wspólne części formularzy: pole telefonu ze sprawdzaniem, podziękowanie i komunikat o błędzie.
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Check } from 'lucide-react';
import type { Tresc } from '../lib/tresc.ts';
import { wstaw } from '../lib/liczby.ts';
import { bladTekst, formatuj, mailto, podpowiedz, sprawdzTelefon, TEL, TEL_NAPIS } from '../lib/wycena.ts';

export type Dane = Record<string, string>;
type SlownikFormularza = Tresc['form'];

// Błąd pokazuje się po wyjściu z pola albo przy wysyłce, nigdy w trakcie pierwszego wpisywania.
export function useTelefon(en: boolean) {
  const ref = useRef<HTMLInputElement>(null);
  const [wartosc, setWartosc] = useState('');
  const [blad, setBlad] = useState('');
  return {
    ref,
    wartosc,
    blad,
    podp: podpowiedz(wartosc, en),
    zmien(v: string) {
      setWartosc(v);
      if (blad) {
        const st = sprawdzTelefon(v);
        setBlad(st.ok ? '' : bladTekst(st, en));
      }
    },
    opusc() {
      const f = formatuj(wartosc);
      setWartosc(f);
      const st = sprawdzTelefon(f);
      setBlad(f && !st.ok ? bladTekst(st, en) : '');
    },
    waliduj(): boolean {
      const st = sprawdzTelefon(wartosc);
      setBlad(st.ok ? '' : bladTekst(st, en));
      if (!st.ok) ref.current?.focus();
      return st.ok;
    },
    reset() {
      setWartosc('');
      setBlad('');
    },
  };
}
export type Telefon = ReturnType<typeof useTelefon>;

export function PoleTelefonu({ tel, f }: { tel: Telefon; f: SlownikFormularza }) {
  const id = useId();
  return (
    <div className="pole">
      <label htmlFor={id}>{f.telefon}</label>
      <input
        id={id}
        ref={tel.ref}
        name="telefon"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        required
        value={tel.wartosc}
        onChange={(e) => tel.zmien(e.target.value)}
        onBlur={tel.opusc}
        placeholder={f.telefonPodp}
        aria-invalid={tel.blad ? true : undefined}
        aria-describedby={`${id}-info`}
      />
      <p id={`${id}-info`} className={tel.blad ? 'pole-info pole-info--blad' : tel.podp.ok ? 'pole-info pole-info--ok' : 'pole-info'} aria-live="polite">
        {tel.blad || tel.podp.tekst}
      </p>
    </div>
  );
}

// Pole niewidoczne dla ludzi. Gdy wypełni je robot, serwer pomija wiadomość.
export function Pulapka({ f }: { f: SlownikFormularza }) {
  return (
    <label className="pulapka" aria-hidden="true">
      {f.pulapka}
      <input name="www" tabIndex={-1} autoComplete="off" />
    </label>
  );
}

// Podziękowanie zastępuje formularz w tym samym miejscu. Gdy wypadłoby poza ekran, od razu przesuwamy je do kadru.
export function Dzieki({ f, telefon, onJeszcze, children }: { f: SlownikFormularza; telefon: string; onJeszcze: () => void; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = (el.closest('.wycena-karta, .cta-form, .karta-formularza') ?? el).getBoundingClientRect(); // cała biała karta
    const naglowek = document.querySelector('.naglowek')?.getBoundingClientRect().height ?? 0;
    if (r.top < naglowek + 8 || r.bottom > window.innerHeight) {
      window.scrollBy({ top: r.top - Math.max(naglowek + 24, (window.innerHeight - r.height) / 2), behavior: 'instant' });
    }
    el.focus({ preventScroll: true });
  }, []);
  return (
    <div ref={ref} className="dzieki" role="status" tabIndex={-1}>
      <span className="dzieki-znak">
        <Check className="ikona" aria-hidden="true" />
      </span>
      <b>{f.dziekujemy}</b>
      <p>{wstaw(f.oddzwonimy, { tel: telefon })}</p>
      {children}
      <button type="button" className="p p--kontur" onClick={onJeszcze}>
        {f.jeszcze}
      </button>
    </div>
  );
}

export function BladWysylki({ f, dane, en }: { f: SlownikFormularza; dane: Dane; en: boolean }) {
  return (
    <p className="blad" role="alert">
      {f.blad} <a href={mailto(dane, en)}>{f.bladMail}</a> {en ? 'or call' : 'albo zadzwoń'} <a href={`tel:${TEL}`}>{TEL_NAPIS}</a>.
    </p>
  );
}

// Skąd przyszło zapytanie. Biuro widzi to na końcu uwag.
export function zrodlo(): string {
  return `Wysłano ze strony ${window.location.hostname || '31.frachty.com'}`;
}
