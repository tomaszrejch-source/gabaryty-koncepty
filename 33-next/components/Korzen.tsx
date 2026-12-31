// Korzeń dokumentu, osobny dla PL i EN (lang). Czcionki są wpisane w stronę, więc nie czekają na osobny plik CSS.
import type { ReactNode } from 'react';
import { BAZA } from '../lib/konfig';
import type { Jezyk } from '../lib/strony.ts';

const LACINA = 'U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201E,U+2022,U+2026,U+20AC,U+2122,U+2192,U+2212';
const POLSKIE = 'U+0104-0107,U+0118-0119,U+0141-0144,U+015A-015B,U+0179-017C';

// Oswald: nagłówki, menu i etykiety. Schibsted Grotesk: zwykły tekst. Oba pliki mają płynną grubość.
function czcionka(nazwa: string, folder: string, plik: string, grubosci: string): string {
  return [
    ['lacina', LACINA],
    ['polskie', POLSKIE],
  ]
    .map(
      ([czesc, zakres]) =>
        `@font-face{font-family:'${nazwa}';font-style:normal;font-display:swap;font-weight:${grubosci};src:url(${BAZA}fonts/${folder}/${plik}-${czesc}.woff2) format('woff2');unicode-range:${zakres}}`,
    )
    .join('');
}

const CZCIONKI = czcionka('Oswald', 'oswald-pl', 'oswald', '400 600') + czcionka('Schibsted Grotesk', 'schibsted-pl', 'schibsted', '400 700');
// Oswald idzie z wyprzedzeniem: nim pisane są menu i nagłówki, czyli pierwszy ekran.
const PLIKI_CZCIONEK = ['oswald-pl/oswald-lacina'];

// Miękkie przejście między zakładkami. Zgoda jest już tutaj, bo przeglądarka sprawdza ją, zanim wczyta plik CSS.
const PRZEJSCIE = '@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}';
// Chrome wczytuje kolejną zakładkę zawczasu, gdy ktoś najedzie na link albo go dotknie, więc otwiera się od razu.
const ZAWCZASU = JSON.stringify({ prerender: [{ where: { href_matches: './*.html' }, eagerness: 'moderate' }] });

export function Korzen({ jezyk, children }: { jezyk: Jezyk; children: ReactNode }) {
  return (
    <html lang={jezyk}>
      <head>
        {PLIKI_CZCIONEK.map((p) => (
          <link key={p} rel="preload" as="font" type="font/woff2" href={`${BAZA}fonts/${p}.woff2`} crossOrigin="anonymous" />
        ))}
        <style dangerouslySetInnerHTML={{ __html: CZCIONKI + PRZEJSCIE }} />
        <link rel="icon" href="ikona.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#1d3a8a" />
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: ZAWCZASU }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
