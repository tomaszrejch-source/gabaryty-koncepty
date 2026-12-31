// Korzeń dokumentu, osobny dla PL i EN (lang). Czcionka jest wpisana w stronę, więc nie czeka na osobny plik CSS.
import type { ReactNode } from 'react';
import { BAZA } from '../lib/konfig';
import type { Jezyk } from '../lib/strony.ts';

const LACINA = 'U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201E,U+2022,U+2026,U+20AC,U+2122,U+2192,U+2212';
const POLSKIE = 'U+0104-0107,U+0118-0119,U+0141-0144,U+015A-015B,U+0179-017C';

// DM Sans w jednym pliku o płynnej grubości (400–700), osobno łacina i polskie litery.
const CZCIONKI = [
  ['lacina', LACINA],
  ['polskie', POLSKIE],
]
  .map(
    ([czesc, zakres]) =>
      `@font-face{font-family:'DM Sans';font-style:normal;font-display:swap;font-weight:400 700;src:url(${BAZA}fonts/dm-sans-pl/dm-sans-${czesc}.woff2) format('woff2');unicode-range:${zakres}}`,
  )
  .join('');

// Miękkie przejście między zakładkami. Zgoda jest już tutaj, bo przeglądarka sprawdza ją, zanim wczyta plik CSS.
const PRZEJSCIE = '@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}';
// Chrome wczytuje kolejną zakładkę zawczasu, gdy ktoś najedzie na link albo go dotknie, więc otwiera się od razu.
const ZAWCZASU = JSON.stringify({ prerender: [{ where: { href_matches: './*.html' }, eagerness: 'moderate' }] });

export function Korzen({ jezyk, children }: { jezyk: Jezyk; children: ReactNode }) {
  return (
    <html lang={jezyk}>
      <head>
        <link rel="preload" as="font" type="font/woff2" href={`${BAZA}fonts/dm-sans-pl/dm-sans-lacina.woff2`} crossOrigin="anonymous" />
        <style dangerouslySetInnerHTML={{ __html: CZCIONKI + PRZEJSCIE }} />
        <link rel="icon" href="ikona.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#020617" />
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: ZAWCZASU }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
