// Składa stronę: dobiera treść po kluczu strony i otacza ją wspólną ramką (nagłówek, kontakt, stopka).
import type { Metadata } from 'next';
import type { Jezyk, Klucz } from '../lib/strony';
import { jestUsluga } from '../lib/strony';
import type { Tresc } from '../lib/typy';
import { TRESC } from '../lib/tresc';
import { USLUGI } from '../lib/uslugi';
import { Powloka } from './Powloka';
import { Glowna } from './Glowna';
import { IndeksUslug, StronaUslugi } from './Uslugi';
import { Kontakt, Pytania, Realizacje, Tabor, Wycena, Zezwolenia } from './Podstrony';

// Tytuł i opis strony w wyszukiwarce (metadata Next).
export function metaDla(jezyk: Jezyk, klucz: Klucz): Metadata {
  const t = TRESC[jezyk];
  if (klucz === 'home') return { title: t.tytulStrony, description: t.opisStrony };
  if (jestUsluga(klucz)) {
    const u = USLUGI[jezyk].find((x) => x.klucz === klucz);
    return { title: `${u?.nazwa ?? ''} | Transport Gabarytowy`, description: u?.lead ?? t.opisStrony };
  }
  return { title: `${t.zakladki[klucz]} | Transport Gabarytowy`, description: t.opisStrony };
}

export function Widok({ jezyk, klucz }: { jezyk: Jezyk; klucz: Klucz }) {
  const t = TRESC[jezyk];
  return (
    <Powloka t={t} klucz={klucz}>
      <Zawartosc t={t} klucz={klucz} />
    </Powloka>
  );
}

function Zawartosc({ t, klucz }: { t: Tresc; klucz: Klucz }) {
  if (klucz === 'home') return <Glowna t={t} />;
  if (klucz === 'uslugi') return <IndeksUslug t={t} />;
  if (jestUsluga(klucz)) {
    const u = USLUGI[t.lang].find((x) => x.klucz === klucz);
    return u ? <StronaUslugi t={t} u={u} /> : null;
  }
  if (klucz === 'realizacje') return <Realizacje t={t} />;
  if (klucz === 'tabor') return <Tabor t={t} />;
  if (klucz === 'zezwolenia') return <Zezwolenia t={t} />;
  if (klucz === 'pytania') return <Pytania t={t} />;
  if (klucz === 'kontakt') return <Kontakt t={t} />;
  return <Wycena t={t} />;
}
