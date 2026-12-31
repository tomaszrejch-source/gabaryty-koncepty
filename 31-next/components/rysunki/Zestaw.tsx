// Zestaw z ładunkiem w podanych wymiarach, w prawdziwej skali (20 jednostek = 1 m), z wiaduktem na 4,5 m.
// Używa go konfigurator (na żywo) i podstrony ładunków (gotowy przykład).
import type { CSSProperties } from 'react';
import type { Dobor, Ladunek } from '../../lib/dobor.ts';
import type { Jezyk } from '../../lib/strony.ts';
import { liczba } from '../../lib/liczby.ts';
import { Ciagnik, Kola, ZIEMIA } from './Pojazd';
import { DACH, NISKA, Podwozie, PRZOD, TYL, Zabudowa, ZWYKLA } from './Naczepy';
import { RysunekLadunku, type Ksztalt } from './Ladunki';

const M = 20; // jednostek na metr
const KADR = 420; // szerokość kadru przy skali f = 1
const WIADUKT = 4.5; // metrów nad jezdnią
const PROPORCJE = 2.45; // szerokość do wysokości rysunku

function osie(ile: number, ostatnia: number, co: number): number[] {
  return Array.from({ length: ile }, (_, i) => ostatnia - co * (ile - 1 - i));
}

type Czesci = { tyl: number; ladunek: number; pokladY: number; pod: React.ReactNode; nad: React.ReactNode; ciezki: boolean; kogut: boolean; niski: boolean };

function zestawDla(l: Ladunek, d: Dobor, w: number): Czesci {
  const zwykly = { ciezki: false, kogut: false, niski: false };

  if (d.rodzina === 'firanka' || d.rodzina === 'mega' || d.rodzina === 'firanka-poszerzana') {
    const niska = d.rodzina !== 'firanka';
    const podloga = niska ? NISKA : ZWYKLA;
    // Bok jest odsunięty, żeby było widać ładunek. Zebrana plandeka zajmuje wolne miejsce z tyłu.
    const zebrana = Math.max(PRZOD + 5 + w + 5, TYL - 56);
    const wolne = zebrana - PRZOD - w;
    return {
      ...zwykly,
      niski: niska,
      kogut: d.rodzina === 'firanka-poszerzana',
      tyl: TYL,
      ladunek: PRZOD + wolne / 2,
      pokladY: podloga.poklad,
      pod: (
        <>
          <Podwozie {...podloga} />
          <rect className="n-wnetrze" x={PRZOD} y={DACH} width={TYL - PRZOD} height={podloga.poklad - DACH} />
          <path className="n-slupek" d={`M${PRZOD + 88} ${DACH}V${podloga.poklad}M${PRZOD + 176} ${DACH}V${podloga.poklad}`} />
        </>
      ),
      nad: <Zabudowa poklad={podloga.poklad} od={Math.min(zebrana, TYL - 6)} fald={7} />,
    };
  }

  if (d.rodzina === 'platforma') {
    return {
      ...zwykly,
      tyl: Math.max(TYL, 74 + w),
      ladunek: Math.max(74, PRZOD + (TYL - PRZOD - w) / 2),
      pokladY: 66.6,
      pod: <Podwozie {...ZWYKLA} />,
      nad: <path className="n-rama" d="M66 38H69.4V66.6H338V70.6H66Z" />,
    };
  }

  // Zestawy z niskim pokładem: łabędzia szyja nad ciągnikiem, potem pokład na wysokości z tabeli.
  const z = d.zestaw;
  const ciezki = !z || z.ton >= 45;
  const x0 = ciezki ? 166 : 150;
  const y = ZIEMIA - (z ? z.poklad[0] : 0.9) * M;
  const szyja = `M72 61H${x0 - 13}Q${x0 - 11} 61 ${x0 - 9.6} 62.6L${x0} ${y}`;

  if (z && (d.rodzina === 'tiefbett' || d.rodzina === 'kesselbrucke')) {
    const kessel = d.rodzina === 'kesselbrucke';
    const xB = x0 + Math.max(w, 120) + 8;
    const ile = kessel ? 4 : Math.min(z.osie, 5);
    const yT = kessel ? 65 : 68.6; // tylna część nad kołami, wyższa niż pokład
    const xE = xB + 18 + ile * 21;
    const belka = kessel ? y - 3 : y; // w Kesselbrücke belki obejmują zbiornik z boków
    const d1 = szyja.replace(`L${x0} ${y}`, `L${x0} ${belka}`);
    return {
      ciezki,
      kogut: true,
      niski: false,
      tyl: xE + 2,
      ladunek: x0 + 4 + (xB - x0 - 8 - w) / 2,
      pokladY: y,
      pod: <Kola xs={osie(ile, xE - 11, 21)} r={9} />,
      nad: (
        <>
          <path
            className="n-rama"
            d={`${d1}H${xB}L${xB + 7} ${yT + 0.8}Q${xB + 7.8} ${yT} ${xB + 9.4} ${yT}H${xE}Q${xE + 2} ${yT} ${xE + 2} ${yT + 2}V${yT + 6}H${xB + 13}L${xB + 5.6} ${belka + 6.8}Q${xB + 4.6} ${belka + 7.8} ${xB + 3} ${belka + 7.8}H${x0 - 3}Q${x0 - 4.8} ${belka + 7.8} ${x0 - 5.8} ${belka + 6.2}L${x0 - 16.6} 67.6H72Z`}
          />
          {kessel && <path className="n-wysuw" d={`M${x0 + 4} ${belka + 3.9}H${xB - 2}`} />}
          <path className="n-swiatlo" d={`M${xE - 1.6} ${yT + 6}H${xE + 2}V${yT + 9.6}H${xE - 1.6}Z`} />
        </>
      ),
    };
  }

  const ile = z ? z.osie : 8;
  const xE = x0 + Math.max(w, z ? 172 : 230, 24 * (ile - 1) + 44) + 12;
  const spod = y + 4.8;
  const rama = `${szyja}H${xE}Q${xE + 2} ${y} ${xE + 2} ${y + 2}V${spod}H${x0 + 46}L${x0 + 42} ${y + 7.6}H${x0 - 3}Q${x0 - 5} ${y + 7.6} ${x0 - 6.2} ${y + 6.2}L${x0 - 16.6} 67.6H72Z`;
  const kola = osie(ile, xE - 14, 24);
  if (!z) {
    // Zestaw dobierany osobno: sam zarys, bo o naczepie decyduje wycena.
    return {
      ciezki: true,
      kogut: true,
      niski: false,
      tyl: xE + 2,
      ladunek: x0 + 6 + (xE - x0 - 12 - w) / 2,
      pokladY: y,
      pod: kola.map((x) => <circle key={x} className="n-zarys" cx={x} cy={ZIEMIA - 8} r={8} />),
      nad: <path className="n-zarys" d={rama} />,
    };
  }
  return {
    ciezki,
    kogut: true,
    niski: false,
    tyl: xE + (d.rodzina === 'niskopodwozie' ? 12 : 2),
    ladunek: x0 + 6 + (xE - x0 - 12 - w) / 2,
    pokladY: y,
    pod: (
      <>
        <path className="n-noga" d={`M${x0 + 10} ${y + 5}V87M${x0 + 5.5} 87.4H${x0 + 14.5}`} />
        <Kola xs={kola} r={8} />
      </>
    ),
    nad: (
      <>
        <path className="n-rama" d={rama} />
        {d.rodzina === 'niskopodwozie' && (
          <path className="n-najazd" d={`M${xE - 1} ${y + 3}L${xE + 7} ${y - 27}H${xE + 11}L${xE + 6} ${y + 5}Z`} />
        )}
        {d.rodzina === 'vario' && <path className="n-wysuw n-kreski" d={`M${x0 + 10} ${y + 2.4}H${xE - 6}`} />}
        <path className="n-swiatlo" d={`M${xE - 1.6} ${spod}H${xE + 2}V${spod + 3.6}H${xE - 1.6}Z`} />
      </>
    ),
  };
}

export function RysunekZestawu({
  l,
  d,
  ksztalt,
  jezyk,
  opis,
  napisDl = l.dl,
}: {
  l: Ladunek;
  d: Dobor;
  ksztalt: Ksztalt;
  jezyk: Jezyk;
  opis: string;
  napisDl?: number; // długość do podpisu, gdy rysunek jest w trakcie płynnej zmiany
}) {
  const w = Math.min(Math.max(l.dl, 0.6), 80) * M;
  const h = Math.min(Math.max(l.wys, 0.3), 9) * M;
  const c = zestawDla(l, d, w);
  const x1 = c.ladunek;
  const x2 = c.ladunek + w;
  const gora = c.pokladY - h; // najwyższy punkt ładunku
  const wysoko = (ZIEMIA - gora) / M; // wysokość samego ładunku nad jezdnią na rysunku
  const zamkniety = d.rodzina === 'firanka' || d.rodzina === 'mega' || d.rodzina === 'firanka-poszerzana';
  const szczyt = zamkniety ? DACH : gora;
  const kolizja = d.wysokosc > WIADUKT || wysoko > WIADUKT + 0.01;

  // Kadr: cały zestaw z wymiarami, zawsze w tych samych proporcjach, żeby strona nie skakała.
  // f to skala kadru: rosną z nią napisy, linie i marginesy, więc na ekranie mają zawsze ten sam rozmiar.
  const prawy = Math.max(c.tyl, x2);
  const wiaduktY = ZIEMIA - WIADUKT * M;
  const wgSzerokosci = (prawy + 6) / (KADR - 72);
  const wgWysokosci = (ZIEMIA - Math.min(wiaduktY, szczyt)) / (KADR / PROPORCJE - 34 - 26);
  const f = Math.max(wgSzerokosci, wgWysokosci);
  const W = KADR * f;
  const H = W / PROPORCJE;
  const X = -6 - (W - (prawy + 6 + 72 * f)) / 2;
  const Y = ZIEMIA + 34 * f - H;
  const yDl = ZIEMIA + 13 * f;
  const xWys = prawy + 16 * f;
  const strzalka = 5 * f;

  return (
    <svg
      className={kolizja ? 'zestaw zestaw--wysoki' : 'zestaw'}
      viewBox={`${r(X)} ${r(Y)} ${r(W)} ${r(H)}`}
      role="img"
      aria-label={opis}
      style={{ '--f': r(f) } as CSSProperties}
    >
      {/* wiadukt */}
      <g className="z-wiadukt">
        <rect x={r(X)} y={r(wiaduktY - 17 * f)} width={r(W)} height={r(17 * f)} />
        <path d={`M${r(X)} ${r(wiaduktY - 4.6 * f)}H${r(X + W)}`} />
      </g>
      <path className="z-droga" d={`M${r(X)} ${ZIEMIA + 0.8 * f}H${r(X + W)}`} />

      {c.pod}
      {zamkniety ? (
        <>
          <RysunekLadunku ksztalt={ksztalt} x={r(x1)} y={c.pokladY} w={r(w)} h={r(h)} />
          <Ciagnik kogut={c.kogut} niski={c.niski} />
        </>
      ) : (
        <>
          <Ciagnik kogut={c.kogut} ciezki={c.ciezki} />
          <RysunekLadunku ksztalt={ksztalt} x={r(x1)} y={c.pokladY} w={r(w)} h={r(h)} />
        </>
      )}
      {c.nad}

      {/* znak z wysokością wiaduktu */}
      <g className="z-znak" transform={`translate(${r(X + 25 * f)} ${r(wiaduktY - 8.5 * f)}) scale(${r(f)})`}>
        <circle r="15" />
        <text y="4.2" textAnchor="middle">
          {liczba(WIADUKT, jezyk)}
          <tspan>m</tspan>
        </text>
      </g>

      {/* wymiar: długość ładunku pod jezdnią */}
      <g className="z-wymiar">
        <path d={`M${r(x1)} ${r(yDl - 5 * f)}V${r(yDl + 5 * f)}M${r(x2)} ${r(yDl - 5 * f)}V${r(yDl + 5 * f)}M${r(x1)} ${r(yDl)}H${r(x2)}`} />
        <path d={strzalki(x1, yDl, x2, yDl, strzalka)} />
        <text x={r((x1 + x2) / 2)} y={r(yDl + 15 * f)} textAnchor="middle">
          {liczba(napisDl, jezyk)} m
        </text>
      </g>
      {/* wymiar: wysokość całego zestawu nad jezdnią */}
      <g className="z-wymiar">
        <path d={`M${r(xWys - 5 * f)} ${r(szczyt)}H${r(xWys + 5 * f)}M${r(xWys - 5 * f)} ${ZIEMIA}H${r(xWys + 5 * f)}M${r(xWys)} ${r(szczyt)}V${ZIEMIA}`} />
        <path d={strzalki(xWys, szczyt, xWys, ZIEMIA, strzalka)} />
        <text x={r(xWys + 8 * f)} y={r((szczyt + ZIEMIA) / 2 + 5 * f)}>
          {liczba(d.wysokosc, jezyk)} m
        </text>
      </g>
    </svg>
  );
}

function r(n: number): number {
  return Math.round(n * 100) / 100;
}

// Groty na końcach linii wymiarowej (poziomej albo pionowej).
function strzalki(xa: number, ya: number, xb: number, yb: number, s: number): string {
  if (ya === yb) {
    return `M${r(xa + s)} ${r(ya - s * 0.6)}L${r(xa)} ${r(ya)}L${r(xa + s)} ${r(ya + s * 0.6)}M${r(xb - s)} ${r(yb - s * 0.6)}L${r(xb)} ${r(yb)}L${r(xb - s)} ${r(yb + s * 0.6)}`;
  }
  return `M${r(xa - s * 0.6)} ${r(ya + s)}L${r(xa)} ${r(ya)}L${r(xa + s * 0.6)} ${r(ya + s)}M${r(xb - s * 0.6)} ${r(yb - s)}L${r(xb)} ${r(yb)}L${r(xb + s * 0.6)} ${r(yb - s)}`;
}
