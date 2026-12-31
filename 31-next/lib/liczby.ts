// Liczby po polsku z przecinkiem, po angielsku z kropką. Bez Intl, żeby serwer i przeglądarka dawały to samo.
import type { Jezyk } from './strony.ts';

export function liczba(n: number, jezyk: Jezyk): string {
  const s = String(Math.round(n * 100) / 100);
  return jezyk === 'pl' ? s.replace('.', ',') : s;
}

export function zakres([od, dod]: [number, number], jezyk: Jezyk): string {
  return od === dod ? liczba(od, jezyk) : `${liczba(od, jezyk)}–${liczba(dod, jezyk)}`;
}

// Wstawia wartości w miejsce {nazwa} w tekście.
export function wstaw(tekst: string, dane: Record<string, string | number>): string {
  return tekst.replace(/\{(\w+)\}/g, (_, k: string) => String(dane[k] ?? ''));
}
