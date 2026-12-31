// Mapa stron. Każdy klucz to jedna strona HTML; PLIKI podaje nazwę pliku w wersji PL i EN.
// Wszystkie pliki leżą w jednym folderze, więc linki są krótkie: „naczepy.html”.

export type Jezyk = 'pl' | 'en';

// Zakładki w nagłówku i w menu na telefonie, w tej kolejności. Wycena jest osobnym, żółtym przyciskiem.
export const ZAKLADKI = ['przewozimy', 'naczepy', 'zezwolenia', 'jak', 'pytania', 'kontakt'] as const;
export type Zakladka = (typeof ZAKLADKI)[number];

export const KLUCZE_USLUG = [
  'budowlane',
  'rolnicze',
  'zbiorniki',
  'wiatraki',
  'jachty',
  'domy',
  'fabryki',
  'lesne',
] as const;
export type KluczUslugi = (typeof KLUCZE_USLUG)[number];

export type Klucz = 'home' | 'wycena' | Zakladka | KluczUslugi;

export const PLIKI: Record<Klucz, Record<Jezyk, string>> = {
  home: { pl: 'index.html', en: 'en.html' },
  przewozimy: { pl: 'co-przewozimy.html', en: 'what-we-move.html' },
  budowlane: { pl: 'maszyny-budowlane.html', en: 'construction-machinery.html' },
  rolnicze: { pl: 'maszyny-rolnicze.html', en: 'agricultural-machinery.html' },
  zbiorniki: { pl: 'zbiorniki-i-silosy.html', en: 'tanks-and-silos.html' },
  wiatraki: { pl: 'elementy-wiatrakow.html', en: 'wind-turbine-parts.html' },
  jachty: { pl: 'jachty-i-lodzie.html', en: 'boats-and-yachts.html' },
  domy: { pl: 'domy-modulowe.html', en: 'modular-homes.html' },
  fabryki: { pl: 'relokacja-fabryk.html', en: 'factory-relocation.html' },
  lesne: { pl: 'maszyny-lesne.html', en: 'forestry-machinery.html' },
  naczepy: { pl: 'naczepy.html', en: 'trailers.html' },
  zezwolenia: { pl: 'zezwolenia.html', en: 'permits.html' },
  jak: { pl: 'jak-pracujemy.html', en: 'how-we-work.html' },
  pytania: { pl: 'pytania.html', en: 'faq.html' },
  wycena: { pl: 'wycena.html', en: 'quote.html' },
  kontakt: { pl: 'kontakt.html', en: 'contact.html' },
};

export function jestUsluga(k: string): k is KluczUslugi {
  return (KLUCZE_USLUG as readonly string[]).includes(k);
}

// Która zakładka ma być zaznaczona. Podstrony ładunków zaznaczają „Co przewozimy”.
export function zakladkaDla(k: Klucz): Zakladka | null {
  if (jestUsluga(k)) return 'przewozimy';
  return (ZAKLADKI as readonly string[]).includes(k) ? (k as Zakladka) : null;
}
