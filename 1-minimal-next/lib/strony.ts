// Mapa stron. Każdy klucz to jedna strona HTML; PLIKI podaje nazwę pliku w wersji PL i EN.
// Wszystkie pliki leżą w jednym folderze (w artefakcie obok siebie), więc linki są krótkie: „uslugi.html”.

export type Jezyk = 'pl' | 'en';

// Zakładki w nagłówku, w tej kolejności.
export const ZAKLADKI = ['uslugi', 'realizacje', 'tabor', 'zezwolenia', 'pytania', 'wycena', 'kontakt'] as const;
export type Zakladka = (typeof ZAKLADKI)[number];

// Osiem podstron z rodzajami ładunków (usługi).
export const KLUCZE_USLUG = [
  'rolnicze',
  'lesne',
  'wiatraki',
  'zbiorniki',
  'jachty',
  'domy',
  'fabryki',
  'budowlane',
] as const;
export type KluczUslugi = (typeof KLUCZE_USLUG)[number];

export type Klucz = 'home' | Zakladka | KluczUslugi;

export const PLIKI: Record<Klucz, Record<Jezyk, string>> = {
  home: { pl: 'index.html', en: 'en.html' },
  uslugi: { pl: 'uslugi.html', en: 'services.html' },
  rolnicze: { pl: 'maszyny-rolnicze.html', en: 'agricultural-machinery.html' },
  lesne: { pl: 'maszyny-lesne.html', en: 'forestry-machinery.html' },
  wiatraki: { pl: 'elementy-wiatrakow.html', en: 'wind-turbine-parts.html' },
  zbiorniki: { pl: 'zbiorniki-i-silosy.html', en: 'tanks-and-silos.html' },
  jachty: { pl: 'jachty-i-lodzie.html', en: 'boats-and-yachts.html' },
  domy: { pl: 'domy-modulowe.html', en: 'modular-homes.html' },
  fabryki: { pl: 'relokacja-fabryk.html', en: 'factory-relocation.html' },
  budowlane: { pl: 'maszyny-budowlane.html', en: 'construction-machinery.html' },
  realizacje: { pl: 'realizacje.html', en: 'projects.html' },
  tabor: { pl: 'tabor.html', en: 'fleet.html' },
  zezwolenia: { pl: 'zezwolenia.html', en: 'permits.html' },
  pytania: { pl: 'pytania.html', en: 'faq.html' },
  wycena: { pl: 'wycena.html', en: 'quote.html' },
  kontakt: { pl: 'kontakt.html', en: 'contact.html' },
};

export function jestUsluga(k: string): k is KluczUslugi {
  return (KLUCZE_USLUG as readonly string[]).includes(k);
}

// Która zakładka w nagłówku ma być zaznaczona. Podstrony usług zaznaczają „Usługi”.
export function zakladkaDla(k: Klucz): Zakladka | null {
  if (k === 'home') return null;
  if (jestUsluga(k)) return 'uslugi';
  return k;
}
