// Ikony naczep w zakładce Tabor: przekrój od tyłu, więc szerokość i wysokość są w tych samych proporcjach,
// co w karcie. Bez skali i bez zdjęć. Ikona jest ozdobna (aria-hidden), bo nazwa i wymiary są obok.
import type { ReactElement } from 'react';
import type { TypNaczepy } from '../lib/typy';

const PODLOGA = 64; // linia podłoża
const PROMIEN = 6; // promień koła
const RAMA_Y = 46; // górna krawędź ramy przy naczepach z burtami

function Kola({ xs }: { xs: number[] }) {
  return (
    <>
      {xs.map((x) => (
        <g key={x}>
          <circle className="kolo" cx={x} cy={PODLOGA - PROMIEN} r={PROMIEN} />
          <circle className="piasta" cx={x} cy={PODLOGA - PROMIEN} r={1.8} />
        </g>
      ))}
    </>
  );
}

// Naczepa z burtami (firanka, mega): rama, a nad nią skrzynia o podanej szerokości i wysokości.
function Skrzynia({ szer, wys }: { szer: number; wys: number }) {
  const x0 = 60 - szer / 2;
  return (
    <>
      <rect className="rama" x={x0 - 5} y={RAMA_Y} width={szer + 10} height={4} rx={1.5} />
      <rect className="skrzynia" x={x0} y={RAMA_Y - wys} width={szer} height={wys} rx={2} />
      <Kola xs={[x0 + 6, x0 + szer - 6]} />
    </>
  );
}

// Platforma: sama rama bez burt.
function Platforma() {
  return (
    <>
      <rect className="rama" x={38} y={RAMA_Y} width={44} height={4} rx={1.5} />
      <Kola xs={[50, 70]} />
    </>
  );
}

// Zestaw modułowy: niska rama, na niej ładunek, a pod spodem więcej kół.
function Modulowy({ szer, ladSzer, ladWys, xs }: { szer: number; ladSzer: number; ladWys: number; xs: number[] }) {
  const gora = RAMA_Y + 2;
  return (
    <>
      <rect className="rama" x={60 - szer / 2} y={gora} width={szer} height={4} rx={1.5} />
      <rect className="ladunek" x={60 - ladSzer / 2} y={gora - ladWys} width={ladSzer} height={ladWys} rx={2} />
      <Kola xs={xs} />
    </>
  );
}

function Ksztalt({ typ }: { typ: TypNaczepy }): ReactElement {
  switch (typ) {
    case 'firanka':
      return <Skrzynia szer={32} wys={35} />;
    case 'mega':
      return <Skrzynia szer={32} wys={39} />;
    case 'firanka-poszerzana':
      return <Skrzynia szer={39} wys={39} />;
    case 'platforma':
      return <Platforma />;
    case 'modulowy-120':
      return <Modulowy szer={52} ladSzer={30} ladWys={12} xs={[40, 80]} />;
    case 'modulowy-300':
      return <Modulowy szer={46} ladSzer={34} ladWys={18} xs={[34, 46, 74, 86]} />;
  }
}

export function Ikona({ typ }: { typ: TypNaczepy }) {
  return (
    <svg className="ikona" viewBox="0 0 120 72" aria-hidden="true" focusable="false">
      <path className="ziemia" d={`M6 ${PODLOGA} H114`} />
      <Ksztalt typ={typ} />
    </svg>
  );
}
