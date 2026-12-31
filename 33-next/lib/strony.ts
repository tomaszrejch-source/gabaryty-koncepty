// Mapa stron. Każdy klucz to jedna strona HTML; PLIKI podaje nazwę pliku w wersji PL i EN.
// Sześć zakładek głównych jak w menu: Firma, Flota, Usługi, Galeria, Wycena i Kontakt. Wszystkie pliki leżą w jednym folderze.

export type Jezyk = 'pl' | 'en';

export const ZAKLADKI = ['firma', 'flota', 'uslugi', 'galeria', 'wycena', 'kontakt'] as const;
export type Zakladka = (typeof ZAKLADKI)[number];

export const KLUCZE_USLUG = ['budowlane', 'rolnicze', 'zbiorniki', 'wiatraki', 'jachty', 'domy', 'fabryki', 'lesne'] as const;
export type KluczUslugi = (typeof KLUCZE_USLUG)[number];

// Podstrony zakładki Firma. „firma” to strona „O firmie”.
export const KLUCZE_FIRMY = ['firma', 'jak', 'pytania'] as const;
export type KluczFirmy = (typeof KLUCZE_FIRMY)[number];

// Pasek z rysunkami pod nagłówkiem: osiem ładunków i zezwolenia z pilotażem.
export const PASEK_USLUG = [...KLUCZE_USLUG, 'zezwolenia'] as const;
export type KluczPaska = (typeof PASEK_USLUG)[number];

export type Klucz = 'home' | Zakladka | KluczUslugi | 'jak' | 'pytania' | 'zezwolenia';

export const PLIKI: Record<Klucz, Record<Jezyk, string>> = {
  home: { pl: 'index.html', en: 'en.html' },
  firma: { pl: 'firma.html', en: 'company.html' },
  jak: { pl: 'jak-pracujemy.html', en: 'how-we-work.html' },
  pytania: { pl: 'pytania.html', en: 'faq.html' },
  flota: { pl: 'flota.html', en: 'fleet.html' },
  uslugi: { pl: 'uslugi.html', en: 'services.html' },
  budowlane: { pl: 'maszyny-budowlane.html', en: 'construction-machinery.html' },
  rolnicze: { pl: 'maszyny-rolnicze.html', en: 'agricultural-machinery.html' },
  zbiorniki: { pl: 'zbiorniki-i-silosy.html', en: 'tanks-and-silos.html' },
  wiatraki: { pl: 'elementy-wiatrakow.html', en: 'wind-turbine-parts.html' },
  jachty: { pl: 'jachty-i-lodzie.html', en: 'boats-and-yachts.html' },
  domy: { pl: 'domy-modulowe.html', en: 'modular-homes.html' },
  fabryki: { pl: 'relokacja-fabryk.html', en: 'factory-relocation.html' },
  lesne: { pl: 'maszyny-lesne.html', en: 'forestry-machinery.html' },
  zezwolenia: { pl: 'zezwolenia-i-pilotaz.html', en: 'permits-and-escort.html' },
  galeria: { pl: 'galeria.html', en: 'gallery.html' },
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
  if (jestUsluga(k) || k === 'zezwolenia') return 'uslugi';
  return k;
}
