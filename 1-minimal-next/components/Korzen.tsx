// Korzeń dokumentu, wspólny dla PL i EN. Archivo jest przycięte do używanych grubości i szerokości (fonts/archivo-30).
// Czcionki i style formularza są wpisane w stronę,
// więc przeglądarka nie czeka na trzy osobne pliki CSS. Czcionek nie pobieramy z wyprzedzeniem, żeby nie spowalniały głównego zdjęcia.
import { readFileSync } from 'node:fs';
import type { ReactNode } from 'react';
import { BAZA } from '../lib/konfig';

const LACINA = 'U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201E,U+2022,U+2026,U+20AC,U+2122,U+2212';
const POLSKIE = 'U+0104-0107,U+0118-0119,U+0141-0144,U+015A-015B,U+0179-017C';

function czcionka(nazwa: string, folder: string, plik: string, reszta: string): string {
  return [
    ['lacina', LACINA],
    ['polskie', POLSKIE],
  ]
    .map(
      ([czesc, zakres]) =>
        `@font-face{font-family:'${nazwa}';font-style:normal;font-display:swap;${reszta}src:url(${BAZA}fonts/${folder}/${plik}-${czesc}.woff2) format('woff2-variations');unicode-range:${zakres}}`,
    )
    .join('');
}

const CZCIONKI =
  czcionka('Archivo', 'archivo-30', 'archivo', 'font-weight:700 800;font-stretch:66% 125%;') +
  czcionka('Instrument Sans', 'instrument-sans-pl', 'instrument-sans', 'font-weight:400 700;');
const FORMULARZ = readFileSync('../wspolne/wycena.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, ' ');

// Chrome wczytuje kolejną zakładkę zawczasu, gdy ktoś najedzie na link albo go dotknie, więc otwiera się od razu.
const ZAWCZASU = JSON.stringify({ prerender: [{ where: { href_matches: './*.html' }, eagerness: 'moderate' }] });

export function Korzen({ jezyk, children }: { jezyk: 'pl' | 'en'; children: ReactNode }) {
  return (
    <html lang={jezyk}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: CZCIONKI + FORMULARZ }} />
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: ZAWCZASU }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
