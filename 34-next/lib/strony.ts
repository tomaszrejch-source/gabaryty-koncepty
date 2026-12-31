// Mapa stron. Każdy klucz to jedna strona HTML; PLIKI podaje nazwę pliku w wersji PL i EN.
// W menu jest Start i sześć zakładek: O firmie, Usługi, Flota, Zezwolenia, Wycena i Kontakt. Wszystkie pliki leżą w jednym folderze.

export type Jezyk = 'pl' | 'en';

export const ZAKLADKI = ['firma', 'uslugi', 'flota', 'zezwolenia', 'wycena', 'kontakt'] as const;
export type Zakladka = (typeof ZAKLADKI)[number];

export const KLUCZE_USLUG = ['budowlane', 'rolnicze', 'zbiorniki', 'wiatraki', 'jachty', 'domy', 'fabryki', 'lesne'] as const;
export type KluczUslugi = (typeof KLUCZE_USLUG)[number];

// Podstrony zakładki „O firmie”.
export const KLUCZE_FIRMY = ['firma', 'jak', 'pytania'] as const;
export type KluczFirmy = (typeof KLUCZE_FIRMY)[number];

export type Klucz = 'home' | Zakladka | KluczUslugi | 'jak' | 'pytania';

export const PLIKI: Record<Klucz, Record<Jezyk, string>> = {
  home: { pl: 'index.html', en: 'en.html' },
  firma: { pl: 'firma.html', en: 'company.html' },
  jak: { pl: 'jak-pracujemy.html', en: 'how-we-work.html' },
  pytania: { pl: 'pytania.html', en: 'faq.html' },
  uslugi: { pl: 'uslugi.html', en: 'services.html' },
  budowlane: { pl: 'maszyny-budowlane.html', en: 'construction-machinery.html' },
  rolnicze: { pl: 'maszyny-rolnicze.html', en: 'agricultural-machinery.html' },
  zbiorniki: { pl: 'zbiorniki-i-silosy.html', en: 'tanks-and-silos.html' },
  wiatraki: { pl: 'elementy-wiatrakow.html', en: 'wind-turbine-parts.html' },
  jachty: { pl: 'jachty-i-lodzie.html', en: 'boats-and-yachts.html' },
  domy: { pl: 'domy-modulowe.html', en: 'modular-homes.html' },
  fabryki: { pl: 'relokacja-fabryk.html', en: 'factory-relocation.html' },
  lesne: { pl: 'maszyny-lesne.html', en: 'forestry-machinery.html' },
  flota: { pl: 'flota.html', en: 'fleet.html' },
  zezwolenia: { pl: 'zezwolenia-i-pilotaz.html', en: 'permits-and-escort.html' },
  wycena: { pl: 'wycena.html', en: 'quote.html' },
  kontakt: { pl: 'kontakt.html', en: 'contact.html' },
};

export function jestUsluga(k: string): k is KluczUslugi {
  return (KLUCZE_USLUG as readonly string[]).includes(k);
}

// Zakładka główna, do której należy strona. Strona startowa nie należy do żadnej.
export function zakladkaDla(k: Klucz): Zakladka | null {
  if (k === 'home') return null;
  if (k === 'jak' || k === 'pytania') return 'firma';
  if (jestUsluga(k)) return 'uslugi';
  return k;
}

// Strony, które stoją obok siebie na pasku pod nagłówkiem strony: trzy strony o firmie albo usługi z ośmioma ładunkami.
export function rodzenstwo(k: Klucz): readonly Klucz[] {
  const z = zakladkaDla(k);
  if (z === 'firma') return KLUCZE_FIRMY;
  if (z === 'uslugi') return ['uslugi', ...KLUCZE_USLUG];
  return [];
}
