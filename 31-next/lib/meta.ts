// Tytuł i opis każdej strony dla wyszukiwarki i podglądu linku.
import type { Metadata } from 'next';
import { jestUsluga, PLIKI, type Jezyk, type Klucz } from './strony.ts';
import { TRESC, USLUGI, type Tresc } from './tresc.ts';

const ADRES = 'https://31.frachty.com/';

function opisStrony(t: Tresc, klucz: Klucz): { title: string; description: string } {
  const pod = (tytul: string, opis: string) => ({ title: `${tytul} | ${t.nazwa}`, description: opis });
  if (jestUsluga(klucz)) {
    const u = USLUGI[t.lang].find((x) => x.klucz === klucz);
    if (!u) throw new Error(`Brak tekstów dla ${klucz}`);
    return pod(u.h1, `${u.opis} ${u.lead}`);
  }
  switch (klucz) {
    case 'home':
      return { title: t.meta.tytul, description: t.meta.opis };
    case 'przewozimy':
      return pod(t.przewozimyStrona.tytul, t.przewozimyStrona.lead);
    case 'naczepy':
      return pod(t.zakladki.naczepy, t.naczepyStrona.lead);
    case 'zezwolenia':
      return pod(t.zakladki.zezwolenia, t.zezwoleniaStrona.lead);
    case 'jak':
      return pod(t.jakStrona.tytul, t.jakStrona.lead);
    case 'pytania':
      return pod(t.pytaniaStrona.tytul, t.pytaniaStrona.lead);
    case 'wycena':
      return pod(t.wycenaStrona.tytul, `${t.wycenaStrona.lead} ${t.wycena.drobne}`);
    case 'kontakt':
      return pod(t.zakladki.kontakt, t.kontaktStrona.lead);
    default:
      throw new Error(`Brak opisu strony ${klucz}`);
  }
}

export function metaDla(jezyk: Jezyk, klucz: Klucz): Metadata {
  const m = opisStrony(TRESC[jezyk], klucz);
  return {
    ...m,
    // Strona próbna: wyszukiwarki mają ją pominąć, żeby nie konkurowała z transportgabarytowy.pl.
    robots: { index: false, follow: false },
    openGraph: { ...m, type: 'website', locale: jezyk === 'pl' ? 'pl_PL' : 'en_GB', url: ADRES + PLIKI[klucz][jezyk], images: [`${ADRES}og.jpg`] },
  };
}
