// Tytuł i opis każdej strony dla wyszukiwarki i podglądu linku.
import type { Metadata } from 'next';
import { jestSekcja, PLIKI, type Jezyk, type Klucz } from './strony.ts';
import { TRESC, USLUGI, type Tresc } from './tresc.ts';

const ADRES = 'https://32.frachty.com/';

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
  if (klucz === 'home') return { title: t.meta.tytul, description: t.meta.opis };
  if (klucz === 'kontakt') return pod(t.zakladki.kontakt, t.kontaktStrona.tytul + '.', t.kontaktStrona.lead);
  if (klucz === 'wycena') return pod(t.wycenaStrona.tytul, t.wycenaStrona.haslo, t.wycena.drobne);
  if (klucz === 'jak') return pod(t.jakStrona.tytul, t.jakStrona.lead, t.jakStrona.kroki[0].opis);
  if (klucz === 'pytania') return pod(t.pytaniaStrona.tytul, t.pytaniaStrona.lead, t.pytaniaStrona.grupy[0].lista[0].o);
  if (jestSekcja(klucz)) {
    const s = t.sekcje[klucz];
    return pod(s.tytul, s.haslo, ...s.akapity);
  }
  if (klucz in t.naczepy) {
    const n = t.naczepy[klucz as keyof Tresc['naczepy']];
    return pod(n.tytul, n.haslo, n.akapit);
  }
  if (klucz in t.serwis) {
    const s = t.serwis[klucz as keyof Tresc['serwis']];
    return pod(s.tytul, s.haslo, ...s.akapity);
  }
  const u = USLUGI[t.lang].find((x) => x.klucz === klucz);
  if (!u) throw new Error(`Brak tekstów dla ${klucz}`);
  return pod(u.h1, u.opis, u.lead);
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
