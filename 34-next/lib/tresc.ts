// Teksty w obu językach w jednym miejscu.
import type { Jezyk } from './strony.ts';
import { PL, type Tresc } from './pl.ts';
import { EN } from './en.ts';
import { USLUGI_PL, type Usluga } from './uslugi-pl.ts';
import { USLUGI_EN } from './uslugi-en.ts';
import { zTwardymi } from './spacje.ts';

export type { Tresc, Usluga };
export const TRESC: Record<Jezyk, Tresc> = { pl: zTwardymi(PL), en: zTwardymi(EN) };
export const USLUGI: Record<Jezyk, Usluga[]> = { pl: zTwardymi(USLUGI_PL), en: zTwardymi(USLUGI_EN) };
