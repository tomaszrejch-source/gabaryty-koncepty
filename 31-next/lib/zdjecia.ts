// Zdjęcia z img/ w wariantach WebP: adres największego wariantu, lista wariantów i wymiary oryginału.
// Lista wariantów pochodzi z lib/obrazy.ts (generuje ją tools/obrazy_webp.py).
import { BAZA } from './konfig';
import { OBRAZY } from './obrazy';

export function obraz(plik: string): { src: string; srcSet: string; width: number; height: number } {
  const o = OBRAZY[plik];
  if (!o) throw new Error(`Brak zdjęcia img/${plik} w lib/obrazy.ts. Uruchom tools/obrazy_webp.py.`);
  const najwiekszy = o.warianty[o.warianty.length - 1];
  return {
    src: `${BAZA}img/${plik}-${najwiekszy}.webp`,
    srcSet: o.warianty.map((s) => `${BAZA}img/${plik}-${s}.webp ${s}w`).join(', '),
    width: o.w,
    height: o.h,
  };
}
