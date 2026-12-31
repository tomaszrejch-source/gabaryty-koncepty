// Wysyłka formularzy i sprawdzanie telefonu: te same zasady co na stronie 30.
// Zapytania odbiera wycena.php na transportgabarytowy.pl i przesyła na biuro@.

export const ADRES = 'https://www.transportgabarytowy.pl/wycena.php';
export const MAIL = 'biuro@transportgabarytowy.pl';
export const TEL = '+48781654698';
export const TEL_NAPIS = '781 654 698';
// Bez kodu pocztowego: na obecnej stronie firmy jest 05-825, a to kod Grodziska Mazowieckiego, nie Krakowa.
export const SIEDZIBA = 'ul. Zawiła 65, Kraków';
export const MAPA = 'https://www.google.com/maps/search/?api=1&query=Zawi%C5%82a%2065%2C%20Krak%C3%B3w';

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
    return en ? 'Enter your phone number so we can call you back.' : 'Podaj numer telefonu, żebyśmy mogli oddzwonić.';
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
  if (st.ok) return { tekst: en ? 'The number looks good' : 'Numer w porządku', ok: true };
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
    '?subject=' + encodeURIComponent((en ? 'Quote: ' : 'Wycena: ') + (o.opis || o.telefon)) +
    '&body=' + encodeURIComponent(linie.join('\n'))
  );
}

// no-cors: przeglądarka nie pokazuje odpowiedzi serwera, więc błąd widać tylko przy braku połączenia.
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
