// Logika formularza wyceny: ta sama zasada numeru telefonu i ten sam adres wysyłki co w wspolne/wycena.js
// (strona transportgabarytowy.pl, plik wycena.php).

export const ADRES = 'https://www.transportgabarytowy.pl/wycena.php';
export const MAIL = 'biuro@transportgabarytowy.pl';
export const TEL = '+48781654698';
// Siedziba z obecnej strony firmy (lib/dane.ts w repozytorium strony). Kod pocztowy do sprawdzenia.
export const SIEDZIBA = 'ul. Zawiła 65, 05-825 Kraków';

export type Sprawdzenie = {
  ok: boolean;
  powod?: 'pusty' | 'zaMalo' | 'zaDuzo' | 'zagraniczny';
  cyfry: number;
};

// Polski numer: 9 cyfr (można dopisać +48 / 0048 / 48). Zagraniczny: z „+” albo „00”, 8–15 cyfr.
export function sprawdzTelefon(v: string): Sprawdzenie {
  const s = String(v || '').trim();
  const cyfry = s.replace(/\D/g, '');
  if (!cyfry) return { ok: false, powod: 'pusty', cyfry: 0 };
  if (/^(\+|00)/.test(s)) {
    const bez = s.charAt(0) === '+' ? cyfry : cyfry.slice(2);
    if (bez.indexOf('48') === 0) return polski(bez.slice(2));
    return bez.length >= 8 && bez.length <= 15
      ? { ok: true, cyfry: bez.length }
      : { ok: false, powod: 'zagraniczny', cyfry: bez.length };
  }
  if (cyfry.length === 11 && cyfry.indexOf('48') === 0) return polski(cyfry.slice(2));
  return polski(cyfry);
}

function polski(c: string): Sprawdzenie {
  if (c.length === 9) return { ok: true, cyfry: 9 };
  return { ok: false, powod: c.length < 9 ? 'zaMalo' : 'zaDuzo', cyfry: c.length };
}

// Po wyjściu z pola: 9 cyfr zamienia na „600 100 200”.
export function formatuj(v: string): string {
  const s = String(v || '').trim();
  const c = s.replace(/\D/g, '');
  if (!/^(\+|00)/.test(s) && c.length === 9) return c.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
  return s;
}

export function bladTekst(st: Sprawdzenie, en: boolean): string {
  if (st.powod === 'pusty')
    return en ? 'Enter a phone number – we will call you back with a quote.' : 'Podaj numer telefonu – oddzwonimy z wyceną.';
  if (st.powod === 'zaMalo')
    return en
      ? `Too few digits: ${st.cyfry} of 9. Enter the whole number, e.g. 600 100 200.`
      : `Numer ma za mało cyfr: ${st.cyfry} z 9. Wpisz cały numer, np. 600 100 200.`;
  if (st.powod === 'zaDuzo')
    return en
      ? `Too many digits: ${st.cyfry} instead of 9. Check for a typo.`
      : `Numer ma za dużo cyfr: ${st.cyfry} zamiast 9. Sprawdź, czy nie ma literówki.`;
  return en
    ? 'Enter a foreign number with the country code, e.g. +49 30 1234567.'
    : 'Numer zagraniczny wpisz z kierunkowym, np. +49 30 1234567.';
}

// Podpowiedź pod polem, gdy nie ma błędu.
export function podpowiedz(v: string, en: boolean): { tekst: string; ok: boolean } {
  const st = sprawdzTelefon(v);
  if (st.ok) return { tekst: en ? '✓ Number looks good' : '✓ Numer w porządku', ok: true };
  const c = String(v).replace(/\D/g, '').length;
  if (c && !/^\s*(\+|00)/.test(v))
    return { tekst: en ? `${c} of 9 digits` : `${c} z 9 cyfr`, ok: false };
  return {
    tekst: en
      ? '9 digits, e.g. 600 100 200. Foreign number with the country code (+49 …).'
      : '9 cyfr, np. 600 100 200. Numer zagraniczny z kierunkowym (+49 …).',
    ok: false,
  };
}

// Link awaryjny: gdy wysyłka nie wyjdzie, zapytanie można wysłać mailem.
export function mailto(o: Record<string, string>, en: boolean): string {
  const linie = Object.keys(o)
    .filter((k) => o[k] && k !== 'www' && k !== 'zrodlo')
    .map((k) => `${k}: ${o[k]}`);
  return (
    'mailto:' + MAIL +
    '?subject=' + encodeURIComponent((en ? 'Quote: ' : 'Wycena: ') + (o.opis || o.rodzaj || o.telefon)) +
    '&body=' + encodeURIComponent(linie.join('\n'))
  );
}

// Wysyłka jak w wersji z wspolne/wycena.js: no-cors, więc odpowiedzi serwera nie widać.
export async function wyslij(o: Record<string, string>): Promise<boolean> {
  try {
    await fetch(ADRES, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(o),
    });
    return true;
  } catch {
    return false;
  }
}
