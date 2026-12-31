// Mapa stron. Każdy klucz to jedna strona HTML; PLIKI podaje nazwę pliku w wersji PL i EN.
// Cztery zakładki główne mają podzakładki (osobne strony), piąta to Wycena, szósta Kontakt. Wszystkie pliki leżą w jednym folderze.

export type Jezyk = 'pl' | 'en';

export const SEKCJE = ['transport', 'ladunki', 'serwis', 'firma'] as const;
export type Sekcja = (typeof SEKCJE)[number];
export const ZAKLADKI = [...SEKCJE, 'wycena', 'kontakt'] as const;
export type Zakladka = (typeof ZAKLADKI)[number];

export const KLUCZE_NACZEP = ['standardowe', 'niskopodwozia', 'vario', 'tiefbetty', 'kesselbrucke'] as const;
export type KluczNaczep = (typeof KLUCZE_NACZEP)[number];

export const KLUCZE_USLUG = ['budowlane', 'rolnicze', 'zbiorniki', 'wiatraki', 'jachty', 'domy', 'fabryki', 'lesne'] as const;
export type KluczUslugi = (typeof KLUCZE_USLUG)[number];

export const KLUCZE_SERWISU = ['doradztwo', 'zezwolenia', 'trasa', 'pilotaz', 'zaladunek'] as const;
export type KluczSerwisu = (typeof KLUCZE_SERWISU)[number];

export const KLUCZE_FIRMY = ['jak', 'pytania'] as const;
export type KluczFirmy = (typeof KLUCZE_FIRMY)[number];

export type Podstrona = KluczNaczep | KluczUslugi | KluczSerwisu | KluczFirmy;
export type Klucz = 'home' | Zakladka | Podstrona;

// Podzakładki każdej zakładki głównej, w kolejności na pasku.
export const PODSTRONY: Record<Sekcja, readonly Podstrona[]> = {
  transport: KLUCZE_NACZEP,
  ladunki: KLUCZE_USLUG,
  serwis: KLUCZE_SERWISU,
  firma: KLUCZE_FIRMY,
};

export const PLIKI: Record<Klucz, Record<Jezyk, string>> = {
  home: { pl: 'index.html', en: 'en.html' },
  transport: { pl: 'transport.html', en: 'heavy-transport.html' },
  standardowe: { pl: 'naczepy-standardowe.html', en: 'standard-trailers.html' },
  niskopodwozia: { pl: 'niskopodwozia.html', en: 'low-loaders.html' },
  vario: { pl: 'naczepy-vario.html', en: 'vario-trailers.html' },
  tiefbetty: { pl: 'tiefbetty.html', en: 'tiefbett-trailers.html' },
  kesselbrucke: { pl: 'kesselbrucke.html', en: 'kesselbruecke.html' },
  ladunki: { pl: 'ladunki.html', en: 'loads.html' },
  budowlane: { pl: 'maszyny-budowlane.html', en: 'construction-machinery.html' },
  rolnicze: { pl: 'maszyny-rolnicze.html', en: 'agricultural-machinery.html' },
  zbiorniki: { pl: 'zbiorniki-i-silosy.html', en: 'tanks-and-silos.html' },
  wiatraki: { pl: 'elementy-wiatrakow.html', en: 'wind-turbine-parts.html' },
  jachty: { pl: 'jachty-i-lodzie.html', en: 'boats-and-yachts.html' },
  domy: { pl: 'domy-modulowe.html', en: 'modular-homes.html' },
  fabryki: { pl: 'relokacja-fabryk.html', en: 'factory-relocation.html' },
  lesne: { pl: 'maszyny-lesne.html', en: 'forestry-machinery.html' },
  serwis: { pl: 'serwis.html', en: 'service.html' },
  doradztwo: { pl: 'doradztwo.html', en: 'consulting.html' },
  zezwolenia: { pl: 'zezwolenia.html', en: 'permits.html' },
  trasa: { pl: 'trasa.html', en: 'route.html' },
  pilotaz: { pl: 'pilotaz.html', en: 'escort.html' },
  zaladunek: { pl: 'zaladunek.html', en: 'loading.html' },
  firma: { pl: 'firma.html', en: 'company.html' },
  jak: { pl: 'jak-pracujemy.html', en: 'how-we-work.html' },
  pytania: { pl: 'pytania.html', en: 'faq.html' },
  wycena: { pl: 'wycena.html', en: 'quote.html' },
  kontakt: { pl: 'kontakt.html', en: 'contact.html' },
};

export function jestSekcja(k: string): k is Sekcja {
  return (SEKCJE as readonly string[]).includes(k);
}

// Zakładka główna, do której należy strona. Strona startowa nie należy do żadnej.
export function sekcjaDla(k: Klucz): Zakladka | null {
  if (k === 'home') return null;
  if (k === 'kontakt' || k === 'wycena' || jestSekcja(k)) return k;
  return SEKCJE.find((s) => (PODSTRONY[s] as readonly string[]).includes(k)) ?? null;
}
