// Tworzy pliki app/(pl)/…/page.tsx i app/(en)/…/page.tsx z listy PLIKI w lib/strony.ts.
// Uruchom po dodaniu strony: node --experimental-strip-types tools/strony.mjs
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { jestSekcja, KLUCZE_NACZEP, KLUCZE_SERWISU, KLUCZE_USLUG, PLIKI } from '../lib/strony.ts';

// Każda strona importuje tylko swój komponent, dzięki temu przeglądarka nie pobiera kodu pozostałych zakładek.
// Zwraca nazwę komponentu i to, co dostaje oprócz tekstów.
function komponentDla(klucz) {
  if (klucz === 'home') return ['Start', ''];
  if (klucz === 'kontakt') return ['Kontakt', ''];
  if (klucz === 'wycena') return ['Wycena', ''];
  if (klucz === 'jak') return ['JakPracujemy', ''];
  if (klucz === 'pytania') return ['Pytania', ''];
  if (jestSekcja(klucz)) return ['Przeglad', ` sekcja="${klucz}"`];
  if (KLUCZE_NACZEP.includes(klucz)) return ['StronaNaczep', ` klucz="${klucz}"`];
  if (KLUCZE_SERWISU.includes(klucz)) return ['StronaSerwisu', ` klucz="${klucz}"`];
  if (KLUCZE_USLUG.includes(klucz)) return ['StronaLadunku', ' u={u}'];
  throw new Error(`Nie wiem, czym pokazać stronę ${klucz}`);
}

const app = new URL('../app/', import.meta.url);
for (const j of ['pl', 'en']) {
  const grupa = new URL(`(${j})/`, app);
  rmSync(grupa, { recursive: true, force: true });
  mkdirSync(grupa, { recursive: true });
  writeFileSync(
    new URL('layout.tsx', grupa),
    `import type { ReactNode } from 'react';
import { Korzen } from '../../components/Korzen';
import '../../styles/wszystko.css';

export default function KorzenStrony({ children }: { children: ReactNode }) {
  return <Korzen jezyk="${j}">{children}</Korzen>;
}
`,
  );
  for (const [klucz, plik] of Object.entries(PLIKI)) {
    const nazwa = plik[j].replace('.html', '');
    const folder = nazwa === 'index' ? grupa : new URL(`${nazwa}/`, grupa);
    mkdirSync(folder, { recursive: true });
    const w = nazwa === 'index' ? '../../' : '../../../';
    const [komponent, dodatki] = komponentDla(klucz);
    const ladunek = komponent === 'StronaLadunku';
    writeFileSync(
      new URL('page.tsx', folder),
      `import { ${komponent} } from '${w}components/strony/${komponent}';
import { Uklad } from '${w}components/Uklad';
import { metaDla } from '${w}lib/meta.ts';
import { TRESC${ladunek ? ', USLUGI' : ''} } from '${w}lib/tresc.ts';

export const metadata = metaDla('${j}', '${klucz}');

export default function Strona() {
  const t = TRESC.${j};
${ladunek ? `  const u = USLUGI.${j}.find((x) => x.klucz === '${klucz}')!;\n` : ''}  return (
    <Uklad t={t} klucz="${klucz}">
      <${komponent} t={t}${dodatki} />
    </Uklad>
  );
}
`,
    );
  }
}
console.log('stron:', Object.keys(PLIKI).length * 2);
