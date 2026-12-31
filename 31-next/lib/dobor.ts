// Konfigurator: z wymiarów i masy ładunku dobiera naczepę i podaje, czy w Polsce trzeba zezwolenia i pilota.
// Wynik jest wstępny. Ostateczny dobór robi firma przy wycenie.
//
// Progi zezwoleń: tabela kategorii I–V (GDDKiA, kategorie obowiązują od 13 marca 2021).
// Progi pilotów: rozporządzenie z 2023 r. w sprawie pilotowania pojazdów nienormatywnych (Dz.U. 2023 poz. 2487), § 2.
// Masa własna i długość zestawu (stałe w ZESTAW_DROGA) to nasze przybliżenia, nie dane firmy. Służą tylko do
// oszacowania kategorii, dlatego strona pokazuje je jako wynik wstępny.
import { MAKS, zestaw, type IdZestawu, type Rodzina, type Zestaw } from './zestawy.ts';

export type Ladunek = { dl: number; szer: number; wys: number; masa: number };

export type Zezwolenie = 'brak' | 'II' | 'III-IV' | 'IV' | 'V';

export type Dobor = {
  rodzina: Rodzina | null; // null: zestaw dobierany osobno
  zestaw: Zestaw | null; // konkretny zestaw z tabeli, gdy nie jest to zwykła naczepa
  poza: boolean; // więcej, niż firma podaje jako swoje maksimum
  wysokosc: number; // wysokość na drodze, z naczepą
  zezwolenie: Zezwolenie;
  pilot: 0 | 1 | 2;
};

// Zwykła naczepa: 13,6 m i ok. 24 t ładunku.
const ZWYKLA = { ton: 24, dl: 13.6 };
const POKLAD_PLATFORMY = 1.2;

// Przybliżenia do oszacowania kategorii: masa własna zestawu [t], najkrótszy zestaw [m],
// ile metrów dochodzi do długości ładunku (kabina, szyja, osie za ładunkiem).
const ZESTAW_DROGA: Record<IdZestawu, { tara: number; min: number; dodatek: number }> = {
  'semi-2': { tara: 16, min: 16.5, dodatek: 6.7 },
  'nisko-3': { tara: 17, min: 16.5, dodatek: 6.7 },
  'nisko-4': { tara: 22, min: 17.5, dodatek: 6.7 },
  'semi-4': { tara: 21, min: 16.5, dodatek: 3.5 },
  'nisko-5': { tara: 26, min: 19, dodatek: 7 },
  'nisko-6': { tara: 30, min: 21, dodatek: 7 },
  'vario-5': { tara: 27, min: 20, dodatek: 7 },
  'vario-6': { tara: 31, min: 21, dodatek: 7 },
  'tief-4': { tara: 24, min: 20, dodatek: 11.2 },
  'tief-r': { tara: 24, min: 20, dodatek: 11.2 },
  'tief-w': { tara: 32, min: 24, dodatek: 14 },
  kessel: { tara: 38, min: 26, dodatek: 13 },
};

type Droga = { dl: number; szer: number; wys: number; masa: number };

const r2 = (x: number) => Math.round(x * 100) / 100;

export function zezwolenieDla(d: Droga): Zezwolenie {
  const wNormie = d.dl <= 16.5 && d.szer <= 2.55 && d.wys <= 4 && d.masa <= 40;
  if (wNormie) return 'brak';
  if (d.wys <= 4.3 && d.masa <= 40 && d.szer <= 3.2 && d.dl <= 23) return 'II';
  if (d.wys <= 4.3 && d.masa <= 40 && d.szer <= 3.4 && d.dl <= 30) return 'III-IV';
  if (d.wys <= 4.3 && d.masa <= 60 && d.szer <= 3.4 && d.dl <= 30) return 'IV';
  return 'V';
}

export function pilotDla(d: Droga): 0 | 1 | 2 {
  if (d.dl > 30 || d.szer > 3.6 || d.wys > 4.7 || d.masa > 80) return 2;
  if (d.dl > 23 || d.szer > 3.2 || d.wys > 4.5 || d.masa > 60) return 1;
  return 0;
}

// Zwykłe naczepy: najpierw zamknięte, potem poszerzana, na końcu platforma (niska i trochę dłuższa).
function zwyklaNaczepa(l: Ladunek): Rodzina | null {
  if (l.masa > ZWYKLA.ton) return null;
  if (l.dl <= ZWYKLA.dl) {
    if (l.szer <= 2.48 && l.wys <= 2.7) return 'firanka';
    if (l.szer <= 2.48 && l.wys <= 3) return 'mega';
    if (l.szer <= 3 && l.wys <= 3) return 'firanka-poszerzana';
  }
  if (l.dl <= ZWYKLA.dl + 2 && l.szer <= 3 && l.wys <= 2.8) return 'platforma';
  return null;
}

function specjalnaNaczepa(l: Ladunek): IdZestawu | null {
  if (l.masa > 100 || l.szer > 5.7 || l.wys > 4.6 || l.dl > 30) return null;
  if (l.wys <= 3.1) {
    if (l.szer <= 3.5 && l.masa <= 70) {
      if (l.masa <= 32 && l.wys <= 2.95) return 'nisko-3';
      if (l.masa <= 45) return 'nisko-4';
      return l.masa <= 60 ? 'nisko-5' : 'nisko-6';
    }
    if (l.szer <= 4.1 && l.masa <= 80) return l.masa <= 60 ? 'vario-5' : 'vario-6';
  }
  if (l.wys <= 3.9 && l.szer <= 4.7) {
    if (l.masa <= 48) return l.wys > 3.3 ? 'tief-r' : 'tief-4';
    if (l.masa <= 75) return 'tief-w';
  }
  return 'kessel';
}

export function dobierz(l: Ladunek): Dobor {
  const poza = l.masa > MAKS.ton || l.szer > MAKS.szer;

  const zwykla = poza ? null : zwyklaNaczepa(l);
  if (zwykla) {
    const platforma = zwykla === 'platforma';
    const wysokosc = platforma ? r2(Math.max(POKLAD_PLATFORMY + l.wys, 3.9)) : 4;
    const droga: Droga = {
      dl: Math.max(16.5, l.dl + 2.9),
      szer: zwykla === 'firanka-poszerzana' ? r2(Math.max(2.55, l.szer + 0.1)) : Math.max(2.55, l.szer),
      wys: wysokosc,
      masa: l.masa + 15.5,
    };
    return {
      rodzina: zwykla,
      zestaw: null,
      poza,
      wysokosc: platforma ? r2(POKLAD_PLATFORMY + l.wys) : 4,
      zezwolenie: zezwolenieDla(droga),
      pilot: pilotDla(droga),
    };
  }

  const id = poza ? null : specjalnaNaczepa(l);
  if (!id) {
    return { rodzina: null, zestaw: null, poza, wysokosc: r2(0.9 + l.wys), zezwolenie: 'V', pilot: 2 };
  }
  const z = zestaw(id);
  const x = ZESTAW_DROGA[id];
  const droga: Droga = {
    dl: Math.max(x.min, l.dl + x.dodatek),
    szer: Math.max(l.szer, z.szer[0], 2.55),
    wys: r2(z.poklad[0] + l.wys),
    masa: l.masa + x.tara,
  };
  return {
    rodzina: z.rodzina,
    zestaw: z,
    poza,
    wysokosc: droga.wys,
    zezwolenie: zezwolenieDla(droga),
    pilot: pilotDla(droga),
  };
}
