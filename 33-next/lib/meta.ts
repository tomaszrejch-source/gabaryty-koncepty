// Tytuł i opis każdej strony dla wyszukiwarki i podglądu linku.
import type { Metadata } from 'next';
import { jestUsluga, PLIKI, type Jezyk, type Klucz } from './strony.ts';
import { TRESC, USLUGI, type Tresc } from './tresc.ts';

const ADRES = 'https://33.frachty.com/';

// Opis składa się z całych zdań i kończy przed 200 znakami.
function zdania(...czesci: string[]): string {
  let opis = '';
  for (const z of czesci.join(' ').split(/(?<=[.!?])\s+/)) {
    if (opis && opis.length + z.length + 1 > 200) break;
    opis = opis ? `${opis} ${z}` : z;
  }
  return opis;
}

function opisStrony(t: Tresc, klucz: Klucz): { title: string; description: string } {
  const pod = (tytul: string, ...opis: string[]) => ({ title: `${tytul} | ${t.nazwa}`, description: zdania(...opis) });
  if (jestUsluga(klucz)) {
    const u = USLUGI[t.lang].find((x) => x.klucz === klucz);
    if (!u) throw new Error(`Brak tekstów dla ${klucz}`);
    return pod(u.h1, u.opis, u.lead);
  }
  switch (klucz) {
    case 'home':
      return { title: t.meta.tytul, description: t.meta.opis };
    case 'firma':
      return pod(t.firmaStrona.tytul, t.firmaStrona.lead, ...t.firmaStrona.akapity);
    case 'jak':
      return pod(t.jakStrona.tytul, t.jakStrona.lead, t.jakStrona.kroki[0].opis);
    case 'pytania':
      return pod(t.pytaniaStrona.tytul, t.pytaniaStrona.lead, t.pytaniaStrona.grupy[0].lista[0].o);
    case 'flota':
      return pod(t.flotaStrona.tytul, t.flotaStrona.lead, t.flotaStrona.uwaga);
    case 'uslugi':
      return pod(t.uslugiStrona.tytul, t.uslugiStrona.lead);
    case 'zezwolenia':
      return pod(t.zezwoleniaStrona.tytul, t.zezwoleniaStrona.lead, ...t.zezwoleniaStrona.akapity);
    case 'galeria':
      return pod(t.galeriaStrona.tytul, t.galeriaStrona.lead);
    case 'wycena':
      return pod(t.wycenaStrona.tytul, t.wycenaStrona.lead, t.wycena.drobne);
    case 'kontakt':
      return pod(t.zakladki.kontakt, t.kontaktStrona.tytul + '.', t.kontaktStrona.lead);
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
