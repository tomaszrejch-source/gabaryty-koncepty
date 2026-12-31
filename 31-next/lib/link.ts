// Stan konfiguratora: wymiary, masa i kształt na rysunku. Wymiary przykładu z podstrony ładunku przechodzą do konfiguratora
// w adresie: index.html?dl=9.5&szer=3&wys=3.1&masa=22&co=koparka#konfigurator. Bez tych danych strona też działa.
import type { Ladunek } from './dobor.ts';
import type { Ksztalt } from '../components/rysunki/Ladunki';

export type Stan = Ladunek & { ksztalt: Ksztalt };

export const GRANICE = {
  dl: { min: 1, max: 30, krok: 0.1, skok: 0.5, najw: 80, jedn: 'm' },
  szer: { min: 0.5, max: 6.5, krok: 0.1, skok: 0.1, najw: 12, jedn: 'm' },
  wys: { min: 0.5, max: 5, krok: 0.1, skok: 0.1, najw: 9, jedn: 'm' },
  masa: { min: 0.5, max: 120, krok: 0.5, skok: 1, najw: 500, jedn: 't' },
} as const;
export type Pole = keyof typeof GRANICE;
export const POLA: Pole[] = ['dl', 'szer', 'wys', 'masa'];

const KSZTALTY: Ksztalt[] = ['skrzynia', 'koparka', 'ciagnik', 'kombajn', 'dom', 'zbiornik', 'wieza', 'jacht', 'transformator', 'harwester'];

export function wGranicach(pole: Pole, n: number): number {
  const g = GRANICE[pole];
  return Math.round(Math.min(g.najw, Math.max(g.min, n)) * 100) / 100;
}

// Liczba wpisana ręcznie, z przecinkiem albo kropką. Null, gdy to nie jest liczba.
export function czytaj(s: string): number | null {
  const t = s.trim().replace(/\s/g, '').replace(',', '.');
  if (!/^\d+(\.\d*)?$|^\.\d+$/.test(t)) return null;
  return Number(t);
}

export function doAdresu(s: Stan): string {
  return `?dl=${s.dl}&szer=${s.szer}&wys=${s.wys}&masa=${s.masa}&co=${s.ksztalt}`;
}

export function zAdresu(parametry: string): Stan | null {
  const p = new URLSearchParams(parametry);
  const n = POLA.map((k) => czytaj(p.get(k) ?? ''));
  if (n.some((x) => x === null)) return null;
  const [dl, szer, wys, masa] = n as number[];
  const co = p.get('co') as Ksztalt | null;
  return {
    dl: wGranicach('dl', dl),
    szer: wGranicach('szer', szer),
    wys: wGranicach('wys', wys),
    masa: wGranicach('masa', masa),
    ksztalt: co && KSZTALTY.includes(co) ? co : 'skrzynia',
  };
}
