// Dane firmy, sprawdzanie numeru telefonu i wysyłka prośby o telefon: te same zasady co na stronie 30.
// Prośby odbiera wycena.php na transportgabarytowy.pl i przesyła na biuro@.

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
      ? `Too few digits: ${st.cyfry}. Enter the whole number with the country code, e.g. +44 7700 900123.`
      : `Numer ma za mało cyfr: ${st.cyfry} z 9. Wpisz cały numer, np. 600 100 200.`;
  if (st.powod === 'zaDuzo')
    return en
      ? 'Add the country code, e.g. +44 7700 900123.'
      : `Numer ma za dużo cyfr: ${st.cyfry} zamiast 9. Zagraniczny wpisz z kierunkowym, np. +49 30 1234567.`;
  return en
    ? 'Check the number. A foreign one needs the country code, e.g. +44 7700 900123.'
    : 'Numer zagraniczny wpisz z kierunkowym, np. +49 30 1234567.';
}

// „5 z 9” w polu podczas wpisywania polskiego numeru. Na stronie angielskiej licznik tylko by mylił.
export function licznik(v: string, en: boolean): string {
  const c = v.replace(/\D/g, '').length;
  return en || !c || c > 9 || /^\s*(\+|00)/.test(v) ? '' : `${c} z 9`;
}

// Link awaryjny: gdy wysyłka nie wyjdzie, prośbę można wysłać mailem.
const NAZWY: Record<string, string> = {
  telefon: 'Telefon: ',
  imie: 'Imię i nazwisko: ',
  firma: 'Firma: ',
  email: 'E-mail: ',
  zaladunek: 'Skąd: ',
  rozladunek: 'Dokąd: ',
  termin: 'Data załadunku: ',
  dlugosc: 'Długość (m): ',
  szerokosc: 'Szerokość (m): ',
  wysokosc: 'Wysokość (m): ',
  waga: 'Masa (t): ',
  uwagi: '',
};
export function mailto(o: Record<string, string>): string {
  const linie = Object.entries(NAZWY).flatMap(([pole, nazwa]) => (o[pole] ? [nazwa + o[pole]] : []));
  // Zapytanie o wycenę może nie mieć opisu ładunku. Wtedy temat mówi tylko, o co chodzi.
  const temat = o.opis || 'Zapytanie o wycenę';
  return `mailto:${MAIL}?subject=${encodeURIComponent(temat)}&body=${encodeURIComponent(linie.join('\n'))}`;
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
