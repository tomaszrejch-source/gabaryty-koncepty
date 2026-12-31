import type { ReactNode } from 'react';
import '../../styles/strona.css';
import '../../styles/strona-tresc.css';
import '../../styles/strona-wycena.css';
import '../../styles/strona-klikanie.css';
import { BAZA } from '../../lib/konfig';

// Korzeń wersji angielskiej (lang="en"). Wersja polska ma osobny korzeń w app/(pl)/layout.tsx.
export default function KorzenEn({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href={`${BAZA}fonts/archivo-pl/fonts.css`} />
        <link rel="stylesheet" href={`${BAZA}fonts/instrument-sans-pl/fonts.css`} />
        <link rel="stylesheet" href={`${BAZA}wspolne/wycena.css`} />
      </head>
      <body>{children}</body>
    </html>
  );
}
