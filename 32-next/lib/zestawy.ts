// Tabor z tabeli zestawów na transportgabarytowy.pl (lib/dane.ts w repozytorium tamtej strony).
// Bez zestawów modułowych: na stronie nr 30 zostały usunięte na prośbę firmy.
// ton – ładowność w tonach, szer – szerokość pokładu w metrach, poklad – wysokość pokładu w metrach.

export const RODZINY = [
  'firanka',
  'mega',
  'firanka-poszerzana',
  'platforma',
  'niskopodwozie',
  'vario',
  'tiefbett',
  'kesselbrucke',
] as const;
export type Rodzina = (typeof RODZINY)[number];

export type IdZestawu =
  | 'semi-2'
  | 'nisko-3'
  | 'nisko-4'
  | 'semi-4'
  | 'tief-4'
  | 'tief-r'
  | 'nisko-5'
  | 'vario-5'
  | 'nisko-6'
  | 'tief-w'
  | 'vario-6'
  | 'kessel';

export type Zestaw = {
  id: IdZestawu;
  rodzina: Rodzina;
  ton: number;
  szer: [number, number];
  poklad: [number, number];
  osie: number;
};

export const ZESTAWY: Zestaw[] = [
  { id: 'semi-2', rodzina: 'niskopodwozie', ton: 25, szer: [2.75, 3.4], poklad: [0.9, 0.9], osie: 2 },
  { id: 'nisko-3', rodzina: 'niskopodwozie', ton: 32, szer: [2.5, 2.5], poklad: [1.05, 1.25], osie: 3 },
  { id: 'nisko-4', rodzina: 'niskopodwozie', ton: 45, szer: [2.5, 3.0], poklad: [0.9, 0.9], osie: 4 },
  { id: 'semi-4', rodzina: 'niskopodwozie', ton: 48, szer: [2.5, 2.5], poklad: [1.35, 1.35], osie: 4 },
  { id: 'tief-4', rodzina: 'tiefbett', ton: 48, szer: [2.75, 3.75], poklad: [1.0, 1.0], osie: 4 },
  { id: 'tief-r', rodzina: 'tiefbett', ton: 48, szer: [2.85, 3.84], poklad: [0.9, 0.9], osie: 4 },
  { id: 'nisko-5', rodzina: 'niskopodwozie', ton: 60, szer: [2.5, 3.0], poklad: [0.9, 0.9], osie: 5 },
  { id: 'vario-5', rodzina: 'vario', ton: 60, szer: [2.75, 3.25], poklad: [1.0, 1.0], osie: 5 },
  { id: 'nisko-6', rodzina: 'niskopodwozie', ton: 70, szer: [3.0, 3.0], poklad: [0.94, 0.94], osie: 6 },
  { id: 'tief-w', rodzina: 'tiefbett', ton: 75, szer: [2.75, 3.4], poklad: [1.0, 1.0], osie: 6 },
  { id: 'vario-6', rodzina: 'vario', ton: 80, szer: [2.75, 3.2], poklad: [0.94, 0.94], osie: 6 },
  { id: 'kessel', rodzina: 'kesselbrucke', ton: 100, szer: [3.0, 4.8], poklad: [0.8, 1.4], osie: 8 },
];

export function zestaw(id: IdZestawu): Zestaw {
  const z = ZESTAWY.find((x) => x.id === id);
  if (!z) throw new Error(`Nie ma zestawu ${id}`);
  return z;
}

// Największe wartości, które firma podaje na swojej stronie.
export const MAKS = { ton: 300, szer: 6.5 };
