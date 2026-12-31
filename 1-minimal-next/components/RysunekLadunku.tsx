// Rysunek techniczny na stronie Wycena: koparka na niskopodwoziu, zaznaczona długość i wysokość ładunku.
// Te same części co w ikonach w zakładce Tabor, tu jako białe linie na ciemnym tle. Przód pojazdu z lewej.
import type { Tresc } from '../lib/typy';
import { Ciagnik, Koparka, Niskopodwozie, ZIEMIA } from './Pojazd';

export function RysunekLadunku({ opis, wymiary }: { opis: string; wymiary: Tresc['wycena']['wymiary'] }) {
  return (
    <figure className="wy-rysunek">
      <svg viewBox="0 -24 348 122" role="img" aria-label={opis}>
        <path className="podloze" d={`M2 ${ZIEMIA + 1}H346`} />
        <Ciagnik kogut />
        <Koparka />
        <Niskopodwozie />
        <path className="pomoc" d="M171.4 26V-6M309 40V-6M206 12.6H146M150 73.4H146" />
        <path className="wymiar" d="M171.4 -2H309M171.4 -6V2M309 -6V2" />
        <text className="etykieta" x="240" y="-8" textAnchor="middle">
          {wymiary.dlugosc}
        </text>
        <path className="wymiar" d="M152 12.6V72.6M148 12.6H156M148 72.6H156" />
        <text className="etykieta" x="144" y="47" textAnchor="end">
          {wymiary.wysokosc}
        </text>
      </svg>
    </figure>
  );
}
