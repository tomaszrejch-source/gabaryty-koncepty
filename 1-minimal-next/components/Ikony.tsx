// Ikony naczep w zakładce Tabor: ciągnik z naczepą z boku, wszystkie w tej samej skali (20 jednostek = 1 m).
// Proporcje są prawdziwe: naczepa 13,6 m, wysokość zestawu 4 m, trzy osie z rozstawem 1,31 m.
// Bez zdjęć. Ikona jest ozdobna (aria-hidden), bo nazwa i wymiary są obok.
import type { ReactElement } from 'react';
import type { TypNaczepy } from '../lib/typy';
import { Ciagnik, Kola, Koparka, Niskopodwozie, ZIEMIA } from './Pojazd';

const PRZOD = 66; // przednia ściana naczepy
const TYL = 338; // tył naczepy, 13,6 m dalej
const DACH = 12; // 4 m nad jezdnią
const OSIE = [226, 252, 278]; // środkowa oś 7,7 m za sworzniem

// Zwykła naczepa ma podłogę ok. 1,2 m nad jezdnią. Mega ma niższą i mniejsze koła, więc w środku jest wyższa.
const ZWYKLA = { poklad: 68, r: 10 };
const NISKA = { poklad: 71.4, r: 8.6 };
type Podloga = typeof ZWYKLA;

function rzad(od: number, co: number, linia: (x: number) => string) {
  let d = '';
  for (let x = od + co; x < TYL - 5; x += co) d += linia(x);
  return d;
}

// Podwozie naczepy: belka, podniesiona podpora, osłona boczna, trzy osie, chlapacz i zderzak z lampą.
function Podwozie({ poklad, r }: Podloga) {
  const spod = poklad + 2.6;
  return (
    <>
      <path className="n-rama" d={`M76 ${spod}H334V${spod + 4.4}H146L136 ${spod + 1.6}H76Z`} />
      <path className="n-noga" d={`M151 ${spod + 3}V86M146.5 86.4H155.5`} />
      <path className="n-oslona" d="M166 80.4H208M166 85.4H208M172 77V87M202 77V87" />
      <Kola xs={OSIE} r={r} />
      <path className="n-noga" d={`M292.6 ${spod + 3}V87M323 ${spod + 3}V82`} />
      <rect className="n-rama" x="312" y="80.4" width="25" height="4" rx="1" />
      <rect className="n-swiatlo" x="333.4" y={spod + 0.8} width="4.6" height="3.8" rx="0.8" />
    </>
  );
}

// Zabudowa: rama, plandeka z fałdami i napinacze przy podłodze. „od” mówi, gdzie zaczyna się plandeka
// (dalej niż przednia ściana, gdy bok jest odsunięty), „fald” – co ile jednostek jest fałda.
function Zabudowa({
  poklad,
  od = PRZOD,
  fald = 17,
  napis,
}: {
  poklad: number;
  od?: number;
  fald?: number;
  napis?: string;
}) {
  return (
    <>
      <rect className="n-plandeka" x={od} y={DACH} width={TYL - od} height={poklad - DACH} />
      <path className="n-falda" d={rzad(od, fald, (x) => `M${x} ${DACH + 4}V${poklad - 6}`)} />
      <path className="n-napinacz" d={rzad(od, 8.5, (x) => `M${x} ${poklad - 4.6}V${poklad}`)} />
      {napis && (
        <text className="n-napis" x={(PRZOD + TYL) / 2} y={(DACH + poklad) / 2 + 6} textAnchor="middle">
          {napis}
        </text>
      )}
      <path
        className="n-rama"
        fillRule="evenodd"
        d={`M${PRZOD} ${DACH}H${TYL}V${poklad + 2.6}H${PRZOD}ZM${PRZOD + 3} ${DACH + 3.4}V${poklad}H${TYL - 3}V${DACH + 3.4}Z`}
      />
    </>
  );
}

// Kratownica stalowa na platformie: długi ładunek na podkładach, spięty pasami.
function Kratownica() {
  let zygzak = 'M86 62';
  for (let x = 86; x < 328; x += 22) zygzak += `L${x + 11} 42L${x + 22} 62`;
  return (
    <>
      <path className="l-linia-cienka" d={zygzak} />
      <path className="l-linia" d="M92 41H322M84 62.4H330" />
      <path className="l-ciemne" d="M108 63.6H116V67H108ZM203 63.6H211V67H203ZM298 63.6H306V67H298Z" />
      <path className="l-pas" d="M141 39.4V67M273 39.4V67" />
    </>
  );
}

// Ciągnik rolniczy przodem do kabiny; stoi na podłodze niskiej naczepy (y = 71,4).
function CiagnikRolniczy() {
  return (
    <>
      <path className="l-rura" d="M184 41V24" />
      <path className="l-zolte" d="M157 58V46Q157 41.4 161.6 40.8L196 37V60H163Q157 60 157 58Z" />
      <path className="l-zolte" d="M194 44L198.6 19.6Q199.2 16.6 202.2 16.6H226Q229 16.6 229 19.6V45H235Q239 45 239 49V57H194Z" />
      <path className="l-szyba" d="M199.8 40.4L203.2 21.4H224.4V40.4Z" />
      <path className="l-kreska" d="M162 47H185M162 51.4H185" />
      <circle className="p-opona" cx="169" cy="60.4" r="11" />
      <circle className="p-felga" cx="169" cy="60.4" r="5.8" />
      <circle className="p-piasta" cx="169" cy="60.4" r="2" />
      <circle className="p-opona" cx="219" cy="53.4" r="18" />
      <circle className="p-felga" cx="219" cy="53.4" r="9.6" />
      <circle className="p-piasta" cx="219" cy="53.4" r="3" />
    </>
  );
}

// Spycharka w zagłębieniu tiefbetta: wysoka i ciężka maszyna, lemieszem do kabiny (podłoga y = 82,6).
function Spycharka() {
  return (
    <>
      <path className="l-rura" d="M187 40V26" />
      {/* zrywak z tyłu */}
      <path className="l-ciemne" d="M232 59L244 56.4L247.4 60L246.4 79.6H243L241.4 65.4L232 67Z" />
      {/* silnik, kabina i zbiornik */}
      <path className="l-zolte" d="M174 65V43.4Q174 39.6 177.8 39.6H208V65Z" />
      <path className="l-zolte" d="M226 65V44.6H235Q239 44.6 239 48.6V65Z" />
      <path className="l-zolte" d="M202 65V42L206.4 20H228L231 42V65Z" />
      <path className="l-szyba" d="M206.4 42L210 24H225L227 42Z" />
      <rect className="l-ciemne" x="201.6" y="17" width="31.4" height="4" rx="1.4" />
      <path className="l-kreska" d="M179.6 40V64M184.4 47H198M184.4 51.6H198M184.4 56.2H198" />
      {/* gąsienice */}
      <rect className="l-gasienica" x="172" y="62.6" width="62" height="20" rx="10" />
      <rect className="l-wozek" x="178" y="67.4" width="50" height="10.4" rx="5.2" />
      <circle className="l-kolko" cx="182.4" cy="72.6" r="5.6" />
      <circle className="l-kolko" cx="223.6" cy="72.6" r="5.6" />
      {/* lemiesz na ramieniu */}
      <path className="l-ramie" d="M164 73.6H198" />
      <path className="l-silownik" d="M165 60L181 54" />
      <path className="l-zolte" d="M165.4 52L170 54.4Q162 67.6 167 82.6H159.6Q153.6 66.6 165.4 52Z" />
      <path className="l-ciemne" d="M157.8 76.4H165.4L167 82.6H159.6Z" />
    </>
  );
}

function Ksztalt({ typ }: { typ: TypNaczepy }): ReactElement {
  switch (typ) {
    case 'firanka':
      return (
        <>
          <Ciagnik />
          <Podwozie {...ZWYKLA} />
          <Zabudowa poklad={ZWYKLA.poklad} />
        </>
      );
    case 'mega':
      return (
        <>
          <Ciagnik niski />
          <Podwozie {...NISKA} />
          <Zabudowa poklad={NISKA.poklad} napis="MEGA" />
        </>
      );
    case 'firanka-poszerzana':
      // Odsunięta plandeka i ciągnik rolniczy w środku: takie szerokie maszyny jadą poszerzaną firanką.
      return (
        <>
          <Ciagnik kogut niski />
          <Podwozie {...NISKA} />
          <rect className="n-wnetrze" x={PRZOD} y={DACH} width={TYL - PRZOD} height={NISKA.poklad - DACH} />
          <path className="n-slupek" d={`M142 ${DACH}V${NISKA.poklad}M250 ${DACH}V${NISKA.poklad}`} />
          <CiagnikRolniczy />
          <Zabudowa poklad={NISKA.poklad} od={272} fald={7} />
        </>
      );
    case 'platforma':
      return (
        <>
          <Ciagnik />
          <Podwozie {...ZWYKLA} />
          <Kratownica />
          <path className="n-rama" d="M66 38H69.4V66.6H338V70.6H66Z" />
        </>
      );
    case 'niskopodwozie':
      return (
        <>
          <Ciagnik kogut />
          <Koparka />
          <Niskopodwozie />
        </>
      );
    case 'tiefbett':
      // Pokład między szyją a tylnymi osiami jest obniżony, dlatego mieści się wyższy ładunek.
      return (
        <>
          <Ciagnik kogut />
          <Spycharka />
          <Kola xs={[274, 294, 314, 334]} r={8} />
          <path
            className="n-rama"
            d="M72 61H136Q138 61 139.2 62.8L152 82.6H248L257 74.4Q258.2 73.4 260 73.4H342Q344 73.4 344 75.4V78H262L253 87.4Q252.2 88.2 251 88.2H149Q147.4 88.2 146.4 86.8L133.4 67.6H72Z"
          />
          <path className="n-swiatlo" d="M340.4 78H344V81.6H340.4Z" />
        </>
      );
  }
}

export function Ikona({ typ }: { typ: TypNaczepy }) {
  return (
    <svg className="ikona" viewBox="0 6 348 90" aria-hidden="true" focusable="false">
      <path className="ziemia" d={`M2 ${ZIEMIA + 0.8}H346`} />
      <Ksztalt typ={typ} />
    </svg>
  );
}
