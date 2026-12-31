// Ikony naczep w zakładce Tabor: przekrój od tyłu, wszystkie w tej samej skali (1 m = 16 jednostek),
// więc szerokość i wysokość na ikonach są w tych samych proporcjach co w karcie. Bez zdjęć.
// Ikona jest ozdobna (aria-hidden), bo nazwa i wymiary są obok.
import type { ReactElement } from 'react';
import type { TypNaczepy } from '../lib/typy';

const G = 82; // linia podłoża (viewBox 160 × 96)
const KOLO = 7; // promień koła, ok. 0,45 m
const POKLAD = 64; // góra ramy, 18 jednostek nad podłożem (ok. 1,1 m)
const RAMA = 4; // grubość ramy
const SRODEK = 80; // środek ikony w poziomie

function Kola({ xs }: { xs: number[] }) {
  return (
    <>
      {xs.map((x) => (
        <g key={x}>
          <circle className="kolo" cx={x} cy={G - KOLO} r={KOLO} />
          <circle className="piasta" cx={x} cy={G - KOLO} r={2.4} />
        </g>
      ))}
    </>
  );
}

// Rama podwozia. Rysowana przed kołami, koła są więc pod nią, jak w prawdziwej naczepie.
function Rama({ szer }: { szer: number }) {
  return <rect className="rama" x={SRODEK - szer / 2} y={POKLAD} width={szer} height={RAMA} rx={2} />;
}

// Naczepa z burtami i plandeką (firanka, mega): skrzynia o szerokości i wysokości w skali.
function Skrzynia({ szer, wys, ramaSzer }: { szer: number; wys: number; ramaSzer: number }) {
  const os = ramaSzer / 2 - KOLO;
  return (
    <>
      <rect className="skrzynia" x={SRODEK - szer / 2} y={POKLAD - wys} width={szer} height={wys} rx={3} />
      <Rama szer={ramaSzer} />
      <Kola xs={[SRODEK - os, SRODEK + os]} />
    </>
  );
}

// Platforma 13,6 m: sama rama i koła, bez burt.
function Platforma() {
  const os = 20 - KOLO;
  return (
    <>
      <Rama szer={40} />
      <Kola xs={[SRODEK - os, SRODEK + os]} />
    </>
  );
}

// Zestaw modułowy: niska rama, cztery koła (po dwa na stronę, bliźniacze) i ładunek na ramie.
// Koła nie nachodzą na siebie: odstęp między nimi to dokładnie dwie średnice.
function Modulowy({ szer, ladSzer, ladWys }: { szer: number; ladSzer: number; ladWys: number }) {
  const zew = szer / 2 - KOLO;
  const wewn = szer / 2 - 3 * KOLO;
  return (
    <>
      <rect className="ladunek" x={SRODEK - ladSzer / 2} y={POKLAD - ladWys} width={ladSzer} height={ladWys} rx={2} />
      <Rama szer={szer} />
      <Kola xs={[SRODEK - zew, SRODEK - wewn, SRODEK + wewn, SRODEK + zew]} />
    </>
  );
}

function Ksztalt({ typ }: { typ: TypNaczepy }): ReactElement {
  switch (typ) {
    case 'firanka':
      return <Skrzynia szer={40} wys={43} ramaSzer={48} />;
    case 'mega':
      return <Skrzynia szer={40} wys={48} ramaSzer={48} />;
    case 'firanka-poszerzana':
      return <Skrzynia szer={48} wys={48} ramaSzer={56} />;
    case 'platforma':
      return <Platforma />;
    case 'modulowy-120':
      return <Modulowy szer={64} ladSzer={38} ladWys={22} />;
    case 'modulowy-300':
      return <Modulowy szer={56} ladSzer={45} ladWys={26} />;
  }
}

export function Ikona({ typ }: { typ: TypNaczepy }) {
  return (
    <svg className="ikona" viewBox="0 0 160 96" aria-hidden="true" focusable="false">
      <path className="ziemia" d={`M8 ${G} H152`} />
      <Ksztalt typ={typ} />
    </svg>
  );
}
