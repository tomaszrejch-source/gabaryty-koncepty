// Treść obu wersji językowych w jednym miejscu. Słowniki są w tresc-pl.ts i tresc-en.ts.
import type { Jezyk } from './strony';
import type { Tresc } from './typy';
import { PL } from './tresc-pl';
import { EN } from './tresc-en';

export const TRESC: Record<Jezyk, Tresc> = {
  pl: PL,
  en: EN,
};
