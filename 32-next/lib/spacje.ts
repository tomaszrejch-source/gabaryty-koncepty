// Twarde spacje: jednoliterowe słowa (i, w, z, o, a, u) nie zostają na końcu wiersza, a liczba trzyma się jednostki.
const T = '\u00a0';

export function twarde(s: string): string {
  return s
    .replace(/(?<=^|[\s(„\u00a0])([aiouwzAIOUWZ]) (?=\S)/g, `$1${T}`)
    .replace(/(\d) (?=(?:m|t|km|ton|tonnes|metrów)(?![\p{L}\d]))/gu, `$1${T}`)
    .replace(/ × /g, `${T}×${T}`);
}

export function zTwardymi<X>(x: X): X {
  if (typeof x === 'string') return twarde(x) as X;
  if (Array.isArray(x)) return x.map(zTwardymi) as X;
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, zTwardymi(v)])) as X;
  return x;
}
