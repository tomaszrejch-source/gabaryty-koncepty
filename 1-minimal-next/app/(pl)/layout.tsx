import type { ReactNode } from 'react';
import '../../styles/strona.css';
import '../../styles/strona-tresc.css';
import '../../styles/strona-wycena.css';
import '../../styles/strona-klikanie.css';
import { BAZA } from '../../lib/konfig';

// Korzeń wersji polskiej (lang="pl"). Wersja angielska ma osobny korzeń w app/(en)/layout.tsx.
export default function KorzenPl({ children }: { children: ReactNode }) {
  return (
    <html lang="pl">
      <head>
        <link rel="stylesheet" href={`${BAZA}fonts/archivo-pl/fonts.css`} />
        <link rel="stylesheet" href={`${BAZA}fonts/instrument-sans-pl/fonts.css`} />
        <link rel="stylesheet" href={`${BAZA}wspolne/wycena.css`} />
      </head>
      <body>{children}</body>
    </html>
  );
}
