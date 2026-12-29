// Poglądowe schematy naczep do zakładki Tabor: kształt i liczba osi, bez wymiarów i bez skali.
// Rysunki są w kodzie (SVG), a nie w zdjęciach, bo żadne zdjęcie w zestawie nie pokazuje czystego typu naczepy.
import type { ReactElement } from 'react';
import type { TypNaczepy } from '../lib/typy';

function Kolo({ x, y = 186, r = 14 }: { x: number; y?: number; r?: number }) {
  return (
    <g>
      <circle className="kolo" cx={x} cy={y} r={r} />
      <circle className="piasta" cx={x} cy={y} r={3.5} />
    </g>
  );
}

function Ksztalt({ typ }: { typ: TypNaczepy }): ReactElement {
  switch (typ) {
    case 'niskopodwozie':
      return (
        <>
          <path className="rama" d="M40 150 H150 L172 170 H460" />
          <rect className="ladunek" x="190" y="100" width="140" height="70" rx="10" />
          {[372, 394, 416, 438].map((x) => (
            <Kolo key={x} x={x} />
          ))}
        </>
      );
    case 'tiefbett':
      return (
        <>
          <path className="rama" d="M40 136 H150 L176 170 H344 L370 170 H460" />
          <rect className="ladunek" x="186" y="84" width="144" height="86" rx="10" />
          {[380, 402, 424, 446].map((x) => (
            <Kolo key={x} x={x} />
          ))}
        </>
      );
    case 'kesselbrucke':
      return (
        <>
          <path className="rama" d="M40 170 H460" />
          <rect className="podpora" x="150" y="158" width="46" height="12" />
          <rect className="podpora" x="300" y="158" width="46" height="12" />
          <rect className="zbiornik" x="112" y="76" width="256" height="82" rx="41" />
          {[70, 92, 380, 402, 424, 446].map((x) => (
            <Kolo key={x} x={x} />
          ))}
        </>
      );
    case 'modulowy':
      return (
        <>
          <path className="rama" d="M40 176 H460" />
          <rect className="ladunek" x="60" y="110" width="392" height="66" rx="10" />
          <rect className="ladunek-gora" x="180" y="84" width="150" height="26" rx="8" />
          {[80, 106, 132, 158, 320, 346, 372, 398, 424].map((x) => (
            <Kolo key={x} x={x} y={188} r={12} />
          ))}
        </>
      );
  }
}

export function Rysunek({ typ, opis }: { typ: TypNaczepy; opis: string }) {
  return (
    <svg className="rys" viewBox="0 0 500 220" role="img" aria-label={opis}>
      <path className="ziemia" d="M16 200 H484" />
      <Ksztalt typ={typ} />
    </svg>
  );
}
