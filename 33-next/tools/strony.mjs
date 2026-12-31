// Tworzy pliki app/(pl)/…/page.tsx i app/(en)/…/page.tsx z listy PLIKI w lib/strony.ts.
// Uruchom po dodaniu strony: node --experimental-strip-types tools/strony.mjs
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { jestUsluga, PLIKI } from '../lib/strony.ts';

// Każda strona importuje tylko swój komponent, dzięki temu przeglądarka nie pobiera kodu pozostałych zakładek.
const KOMPONENTY = {
  home: 'Start',
  firma: 'Firma',
  jak: 'JakPracujemy',
  pytania: 'Pytania',
  flota: 'Flota',
  uslugi: 'Uslugi',
  zezwolenia: 'Zezwolenia',
  galeria: 'GaleriaStrona',
  wycena: 'Wycena',
  kontakt: 'Kontakt',
};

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
    const ladunek = jestUsluga(klucz);
    const start = klucz === 'home';
    const komponent = ladunek ? 'StronaLadunku' : KOMPONENTY[klucz];
    writeFileSync(
      new URL('page.tsx', folder),
      `import { ${komponent}${start ? ', StartPokaz' : ''} } from '${w}components/strony/${komponent}';
import { Uklad } from '${w}components/Uklad';
import { metaDla } from '${w}lib/meta.ts';
import { TRESC${ladunek ? ', USLUGI' : ''} } from '${w}lib/tresc.ts';

export const metadata = metaDla('${j}', '${klucz}');

export default function Strona() {
  const t = TRESC.${j};
${ladunek ? `  const u = USLUGI.${j}.find((x) => x.klucz === '${klucz}')!;\n` : ''}  return (
    <Uklad t={t} klucz="${klucz}"${start ? ' start={<StartPokaz t={t} />}' : ''}>
      <${komponent} t={t}${ladunek ? ' u={u}' : ''} />
    </Uklad>
  );
}
`,
    );
  }
}
console.log('stron:', Object.keys(PLIKI).length * 2);
