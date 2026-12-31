'use client';

// Części formularza z numerem: pole telefonu ze sprawdzaniem, podziękowanie i komunikat o błędzie.
import { useId, useLayoutEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import type { Tresc } from '../lib/tresc.ts';
import { wstaw } from '../lib/liczby.ts';
import { bladTekst, formatuj, licznik, mailto, sprawdzTelefon, TEL, TEL_NAPIS } from '../lib/kontakt.ts';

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
    ok: sprawdzTelefon(wartosc).ok,
    licznik: licznik(wartosc, en),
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

// dopisek: krótkie słowo przy etykiecie, np. „wymagany” w formularzu wyceny, gdzie reszta pól jest dobrowolna.
export function PoleTelefonu({ tel, etykieta, podp, dopisek }: { tel: Telefon; etykieta: string; podp: string; dopisek?: string }) {
  const id = useId();
  return (
    <div className="pole">
      <label htmlFor={id}>
        {etykieta}
        {dopisek && <i> {dopisek}</i>}
      </label>
      <div className="pole-numer">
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
          placeholder={podp}
          aria-invalid={tel.blad ? true : undefined}
          aria-describedby={tel.blad ? `${id}-blad` : undefined}
        />
        <span aria-hidden="true">{tel.ok ? <Check className="ikona" /> : tel.licznik}</span>
      </div>
      {tel.blad && (
        <p id={`${id}-blad`} className="pole-blad" role="alert">
          {tel.blad}
        </p>
      )}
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
export function Dzieki({ f, telefon, onJeszcze }: { f: SlownikFormularza; telefon: string; onJeszcze: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const naglowek = document.querySelector('.naglowek')?.getBoundingClientRect().height ?? 0;
    if (!el.closest('dialog') && (r.top < naglowek + 24 || r.bottom > window.innerHeight - 24)) {
      window.scrollBy({ top: r.top - Math.max(naglowek + 48, (window.innerHeight - r.height) / 2), behavior: 'instant' });
    }
    el.focus({ preventScroll: true });
  }, []);
  return (
    <div ref={ref} className="dzieki" role="status" tabIndex={-1}>
      <span className="dzieki-znak">
        <Check className="ikona" aria-hidden="true" />
      </span>
      <div>
        <b>{f.dziekujemy}</b>
        <p>{wstaw(f.oddzwonimy, { tel: telefon.replace(/ /g, '\u00a0') })}</p>
      </div>
      <button type="button" className="p p--kontur" onClick={onJeszcze}>
        {f.jeszcze}
      </button>
    </div>
  );
}

export function BladWysylki({ f, dane, en }: { f: SlownikFormularza; dane: Dane; en: boolean }) {
  return (
    <p className="blad" role="alert">
      {f.blad} <a href={mailto(dane)}>{f.bladMail}</a> {en ? 'or call' : 'albo zadzwoń'} <a href={`tel:${TEL}`}>{TEL_NAPIS}</a>.
    </p>
  );
}

// Z której strony przyszła prośba. Biuro widzi to na końcu uwag.
export function zrodlo(): string {
  return `Wysłano ze strony ${window.location.hostname || '33.frachty.com'}${window.location.pathname}`;
}
