// Ładunki do rysunku zestawu. Każdy ma naturalny rozmiar w skali 20 jednostek = 1 m (lewy górny róg w 0,0),
// a rysunek zestawu rozciąga go do podanych wymiarów. Przód maszyny jest z lewej, jak kabina ciężarówki.
import type { ReactElement } from 'react';
import { Jacht } from './Naczepy';

export type Ksztalt =
  | 'skrzynia'
  | 'koparka'
  | 'ciagnik'
  | 'kombajn'
  | 'dom'
  | 'zbiornik'
  | 'wieza'
  | 'jacht'
  | 'transformator'
  | 'harwester';

function Kolo({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <>
      <circle className="p-opona" cx={x} cy={y} r={r} />
      <circle className="p-felga" cx={x} cy={y} r={r * 0.54} />
      <circle className="p-piasta" cx={x} cy={y} r={r * 0.18} />
    </>
  );
}

const RYSUNKI: Record<Exclude<Ksztalt, 'skrzynia'>, { w: number; h: number; r: () => ReactElement }> = {
  koparka: {
    w: 172,
    h: 62,
    r: () => (
      <>
        <rect className="l-gasienica" x="87" y="46" width="78" height="16" rx="8" />
        <rect className="l-wozek" x="92" y="50" width="68" height="8" rx="4" />
        <circle className="l-kolko" cx="96.6" cy="54" r="4.6" />
        <circle className="l-kolko" cx="155.4" cy="54" r="4.6" />
        <path className="l-lyzka" d="M12 46.6L27 44.4Q34 52 29 62H15.6L10.4 56.6Z" />
        <path className="l-zolte" d="M0.6 12.4L9 9.8L27.4 46L20.6 50.4Z" />
        <path className="l-zolte" d="M109 41.6L95 35L61.6 12.4Q57.6 9.8 53.4 10.4L7.6 17.6Q2 18 1 13.6Q0.4 10 4.4 8.8L53.6 1.6Q60.6 0.6 66.4 4.4L106 30Z" />
        <path className="l-silownik" d="M99 40.4L64 17" />
        <path className="l-ciemne" d="M111 42.6H141V46.6H111Z" />
        <path className="l-zolte" d="M104 43.2V36.6H124V24.6Q124 23 125.6 23H162Q171 23 171 31.6V36.6Q171 43.2 164.4 43.2Z" />
        <path className="l-kreska" d="M156 23.6V43M132 28.6H149M132 32.6H149" />
        <path className="l-zolte" d="M102 43.2V24L107.4 9.2Q108.2 7 110.6 7H126Q128 7 128 9V43.2Z" />
        <path className="l-szyba" d="M105.6 34.6V24.6L110 12Q110.4 10.6 112 10.6H123Q124.4 10.6 124.4 12V34.6Z" />
      </>
    ),
  },
  ciagnik: {
    w: 120,
    h: 58,
    r: () => (
      <>
        <path className="l-rura" d="M47 16V1.4" />
        <path className="l-ciemne" d="M0 32H9V44H0Q-1 44 -1 43V33Q-1 32 0 32ZM100 36H119V42H100Z" />
        <path className="l-zolte" d="M6 42V22.4Q6 17 11.4 16.4L62 12V42Z" />
        <path className="l-zolte" d="M57 25L62.6 3Q63.4 0 66.6 0H93Q96.4 0 96.4 3.4V24H103Q108.6 24 108.6 29.6V38H57Z" />
        <path className="l-szyba" d="M63 21.6L67 5.6Q67.4 4 69 4H90.6Q92 4 92 5.4V21.6Z" />
        <path className="l-kreska" d="M13 23.4H44M13 28.6H44M79 4V21.6" />
        <Kolo x={21} y={44.6} r={13.4} />
        <Kolo x={86} y={37.6} r={20.4} />
      </>
    ),
  },
  kombajn: {
    w: 170,
    h: 76,
    r: () => (
      <>
        <path className="l-ramie" d="M70 14L160 4.6" />
        <path className="l-ciemne" d="M156 1.6L168.6 0.6L169.4 11.4L158 9.4Z" />
        <path className="l-ciemne" d="M1 66L27 44L40 50L18 75.4H4Q0 71 1 66Z" />
        <path className="l-zolte" d="M72 20L79 7H137L144 20Z" />
        <path className="l-zolte" d="M34 58V42H62V22Q62 18 66 18H150Q158 18 158 26V50L169 56V66L150 60H120L108 62H40Q34 62 34 58Z" />
        <path className="l-pas-kadluba" d="M70 34H150V38H70Z" />
        <path className="l-kreska" d="M94 42V58M118 42V58M94 42H142M94 48H142M94 54H142M80 20.4H140" />
        <path className="l-zolte" d="M22 44L27 12.4Q27.8 8 32.2 8H60Q63 8 63 11V46H22Z" />
        <path className="l-szyba" d="M26.8 38.6L30.6 14.4Q31 12 33.4 12H57.4Q59 12 59 13.6V38.6Z" />
        <path className="l-kreska" d="M46 12V38.6" />
        <Kolo x={54} y={56.4} r={19.6} />
        <Kolo x={139} y={63} r={13} />
      </>
    ),
  },
  dom: {
    w: 240,
    h: 68,
    r: () => (
      <>
        <path className="l-ciemne" d="M4 63H236V68H4Z" />
        <path className="l-jasne" d="M5 20H235V64H5Z" />
        <path className="l-deski" d="M5 27.4H235M5 34.6H235M5 41.8H235M5 49H235M5 56.2H235" />
        <path className="l-nadbudowka" d="M0 22L16 1.4Q17 0 18.8 0H221.2Q223 0 224 1.4L240 22Z" />
        <path className="l-kreska" d="M10 11H230M16 5.4H224M4 16.6H236" />
        <path className="l-rama" d="M26 28H60V50H26ZM74 27H92V64H74ZM112 28H158V50H112ZM178 28H212V50H178Z" />
        <path className="l-szyba" d="M29 31H41.6V47H29ZM44.4 31H57V47H44.4ZM77 30H89V44H77ZM115 31H133.4V47H115ZM136.6 31H155V47H136.6ZM181 31H193.6V47H181ZM196.4 31H209V47H196.4Z" />
      </>
    ),
  },
  zbiornik: {
    w: 280,
    h: 84,
    r: () => (
      <>
        <path className="l-zolte" d="M18 0H262Q280 9 280 42Q280 75 262 84H18Q0 75 0 42Q0 9 18 0Z" />
        <path className="l-polysk" d="M9 14Q12.6 3 18 0H262Q267.4 3 271 14Z" />
        <path className="l-cien" d="M1.4 58Q5 77 18 84H262Q275 77 278.6 58Q140 68 1.4 58Z" />
        <path className="l-kreska" d="M26 0V84M71.6 0V84M117.2 0V84M162.8 0V84M208.4 0V84M254 0V84" />
        <circle className="l-ciemne" cx="140" cy="34" r="10" />
        <circle className="l-szyba" cx="140" cy="34" r="6.4" />
      </>
    ),
  },
  wieza: {
    w: 400,
    h: 80,
    r: () => (
      <>
        <path className="l-jasne" d="M5 0L395 4V76L5 80Z" />
        <path className="l-cien" d="M5 56L395 54V76L5 80Z" />
        <path className="l-deski" d="M83 0.8V79.2M161 1.6V78.4M239 2.4V77.6M317 3.2V76.8" />
        <path className="l-pas-kadluba" d="M0 0H9V80H0ZM391 4H400V76H391Z" />
        <path className="l-kreska" d="M9 0V80M391 4V76" />
      </>
    ),
  },
  jacht: { w: 153, h: 59, r: () => <g transform="translate(-159.6 -14.4)"><Jacht /></g> },
  transformator: {
    w: 140,
    h: 72,
    r: () => (
      <>
        <path className="l-ciemne" d="M8 66H132V72H8Z" />
        <path className="l-ciemne" d="M42 4H46V14H42ZM68 4H72V14H68ZM94 4H98V14H94Z" />
        <path className="l-izolator" d="M39.4 7H48.6V10H39.4ZM39.4 12H48.6V15H39.4ZM65.4 7H74.6V10H65.4ZM65.4 12H74.6V15H65.4ZM91.4 7H100.6V10H91.4ZM91.4 12H100.6V15H91.4Z" />
        <rect className="l-nadbudowka" x="106" y="2" width="30" height="12" rx="6" />
        <path className="l-ciemne" d="M118 14H122V20H118Z" />
        <path className="l-zolte" d="M24 17H116V67H24Z" />
        <path className="l-kreska" d="M24 23H116M24 61H116M38 23V61M54 23V61M70 23V61M86 23V61M102 23V61" />
        <path className="l-nadbudowka" d="M2 26H6V60H2ZM8.4 26H12.4V60H8.4ZM14.8 26H18.8V60H14.8ZM121.2 26H125.2V60H121.2ZM127.6 26H131.6V60H127.6ZM134 26H138V60H134Z" />
        <path className="l-ciemne" d="M0 28H26V31H0ZM0 55H26V58H0ZM114 28H140V31H114ZM114 55H140V58H114Z" />
      </>
    ),
  },
  harwester: {
    w: 160,
    h: 76,
    r: () => (
      <>
        <path className="l-ramie" d="M73 34L82 5.4L140 3L152 22" />
        <path className="l-lyzka" d="M145 20H159V40H151L145 34Z" />
        <path className="l-ciemne" d="M12 44H150V54H12Z" />
        <path className="l-zolte" d="M78 46V26Q78 22 82 22H134Q142 22 142 30V46Z" />
        <path className="l-kreska" d="M96 28H128M96 33H128M96 38H128" />
        <path className="l-zolte" d="M14 46V32L23 6.4Q24.4 3 28 3H60Q64 3 64 7V46Z" />
        <path className="l-szyba" d="M19.6 32L27 10Q27.8 7.4 30.6 7.4H57.6Q59.6 7.4 59.6 9.4V32Z" />
        <path className="l-kreska" d="M42 7.4V32" />
        <Kolo x={32} y={57} r={19} />
        <Kolo x={101} y={60} r={16} />
        <Kolo x={135} y={60} r={16} />
      </>
    ),
  },
};

// Ładunek w prostokącie (x, y, w, h), gdzie y to wysokość pokładu, na którym stoi.
export function RysunekLadunku({ ksztalt, x, y, w, h }: { ksztalt: Ksztalt; x: number; y: number; w: number; h: number }) {
  if (ksztalt === 'skrzynia') {
    const ile = Math.max(1, Math.round(w / 44));
    let slupki = '';
    for (let i = 1; i < ile; i += 1) slupki += `M${x + (w * i) / ile} ${y - h}V${y}`;
    return (
      <>
        <rect className="l-zolte" x={x} y={y - h} width={w} height={h} rx={Math.min(3, h / 4)} />
        <path className="l-kreska" d={slupki} />
        <path className="l-pas-jasny" d={`M${x} ${y - h * 0.86}H${x + w}M${x} ${y - h * 0.14}H${x + w}`} />
      </>
    );
  }
  const k = RYSUNKI[ksztalt];
  return <g transform={`translate(${x} ${y - h}) scale(${w / k.w} ${h / k.h})`}>{k.r()}</g>;
}
