// Wspólne części rysunków: ciągnik, koła, niskie podwozie i koparka (własna grafika, ta sama co na stronie 30).
// Skala: 20 jednostek = 1 m. Przód pojazdu jest zawsze z lewej strony, naczepa za kabiną.
// Kolory są w styles/rysunki.css: ciągnik ciemny (p-), naczepa czerwona (n-), ładunek (l-).

export const ZIEMIA = 92; // linia jezdni

export function Kolo({ x, r = 10 }: { x: number; r?: number }) {
  const y = ZIEMIA - r;
  return (
    <>
      <circle className="p-opona" cx={x} cy={y} r={r} />
      <circle className="p-felga" cx={x} cy={y} r={r * 0.58} />
      <circle className="p-piasta" cx={x} cy={y} r={r * 0.22} />
    </>
  );
}

export function Kola({ xs, r }: { xs: number[]; r?: number }) {
  return (
    <>
      {xs.map((x) => (
        <Kolo key={x} x={x} r={r} />
      ))}
    </>
  );
}

// Europejski ciągnik siodłowy 4×2: rozstaw osi 3,7 m, wysokość ok. 3,9 m.
// kogut: żółta lampa na dachu, tylko przy zestawach ponadgabarytowych; niski: ciągnik do naczep mega;
// ciezki: ciągnik trzyosiowy 6×4 do zestawów od 45 t.
export function Ciagnik({
  kogut = false,
  niski = false,
  ciezki = false,
}: {
  kogut?: boolean;
  niski?: boolean;
  ciezki?: boolean;
}) {
  return (
    <>
      {/* rama, siodło, zbiornik paliwa i błotnik tylnej osi */}
      <path className="p-rama" d={ciezki ? 'M44 71H148V77H44Z' : 'M44 71H127V77H44Z'} />
      <path className="p-rama" d="M96 71L100 68H117L121 71Z" />
      <rect className="p-zbiornik" x="57" y="74" width="35" height="13" rx="2.5" />
      <path className="p-kreska" d="M66 74V87M83 74V87" />
      {!niski && !ciezki && <path className="p-blotnik" d="M98 78A12.6 12.6 0 0 1 122 78" />}

      {kogut && <path className="p-kogut" d="M27 19.4V15.6A3.4 3.4 0 0 1 33.8 15.6V17.6Z" />}

      {/* kabina: przód z lewej, szyba lekko pochylona do tyłu, spojler na dachu, wycięcie na koło */}
      <path
        className="p-kabina"
        d="M10 86Q8 86 8 84V61C8 57 8.5 54 9.2 51L14.4 28C15.4 23.6 17.6 21.4 22 20.4L45 14.6C50.5 13.3 54 14.6 54 19V75H46.5A12.6 12.6 0 0 0 24 86Z"
      />
      <path className="p-szyba" d="M10.9 50.5L15.8 29.2Q16.4 26.6 19 26L14.6 50.5Z" />
      <path className="p-szyba" d="M17.8 50.5L21.4 30.2Q21.8 28 24 28H37.4Q39 28 39 29.6V49Q39 50.5 37.5 50.5Z" />
      <path className="p-kreska" d="M42.4 24V74M17 55V73M34 56H38.4" />
      <path className="p-zderzak" d="M8 75H22.6V86H10Q8 86 8 84Z" />
      <path className="p-swiatlo" d="M8.2 65.5H14.4L12.6 70.5H8.2Z" />
      <rect className="p-lusterko" x="14" y="33" width="3.6" height="12" rx="1.6" />

      <Kolo x={36} />
      <Kolo x={ciezki ? 106 : 110} r={niski ? 9 : 10} />
      {ciezki && <Kolo x={132} />}
    </>
  );
}

// Niskopodwozie: łabędzia szyja nad siodłem, niski płaski pokład nad kołami i podniesione najazdy z tyłu.
export function Niskopodwozie() {
  return (
    <>
      <path className="n-noga" d="M160 79V87M155.5 87.5H164.5" />
      <Kola xs={[226, 252, 278, 304]} r={8} />
      <path
        className="n-rama"
        d="M72 61H137Q139 61 140.4 62.6L150 73.4H318L338 78.6V82H316V78H210L206 81H147Q145 81 143.8 79.6L133.4 67.6H72Z"
      />
      <path className="n-najazd" d="M329 76.4L338.4 44.6H342.4L336.6 78.4Z" />
      <path className="n-swiatlo" d="M334.6 79H338V82H334.6Z" />
    </>
  );
}

// Koparka gąsienicowa złożona do transportu: wysięgnik do przodu, łyżka oparta o pokład (y = 73,4).
export function Koparka() {
  return (
    <>
      {/* gąsienice */}
      <rect className="l-gasienica" x="226" y="57.4" width="76" height="16" rx="8" />
      <rect className="l-wozek" x="231" y="61.4" width="66" height="8" rx="4" />
      <circle className="l-kolko" cx="235" cy="65.4" r="4.6" />
      <circle className="l-kolko" cx="293" cy="65.4" r="4.6" />

      {/* ramię i łyżka */}
      <path className="l-lyzka" d="M188.4 58.6L202.6 56.4Q209.4 64 204 73.4H191L186.4 68Z" />
      <path className="l-zolte" d="M171.6 26.6L179.6 24.4L202 58L195.4 62.4Z" />
      {/* wysięgnik */}
      <path
        className="l-zolte"
        d="M246 53L232.6 46L211.6 23.6Q209.4 21.4 206.4 22.4L177 32.8Q172.4 33.6 171.6 29.4Q171.2 26 174.6 24.6L206 13.6Q212 11.6 216.4 16L243 41.6Z"
      />
      <path className="l-silownik" d="M236 52.6L213.4 30" />

      {/* nadwozie: silnik i przeciwwaga z tyłu, kabina z przodu */}
      <path className="l-ciemne" d="M250 54H280V58H250Z" />
      <path className="l-zolte" d="M242 54.6V48H262V36Q262 34.4 263.6 34.4H300Q309 34.4 309 43V48Q309 54.6 302.4 54.6Z" />
      <path className="l-kreska" d="M294 35V54.4M270 40H287M270 44H287" />
      <path className="l-zolte" d="M240 54.6V35.4L245.4 20.6Q246.2 18.4 248.6 18.4H264Q266 18.4 266 20.4V54.6Z" />
      <path className="l-szyba" d="M243.6 46V36L248 23.4Q248.4 22 250 22H261Q262.4 22 262.4 23.4V46Z" />
      <path className="l-kreska" d="M253.4 22V46" />
    </>
  );
}
