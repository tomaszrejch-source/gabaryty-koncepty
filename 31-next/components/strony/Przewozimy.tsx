// Zakładka „Co przewozimy”: osiem kart ładunków i karta o maszynach z zagranicy.
import type { Tresc } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { Baner, KartaLadunku } from '../Czesci';

export function Przewozimy({ t }: { t: Tresc }) {
  const p = t.przewozimyStrona;
  return (
    <>
      <Baner t={t} tytul={p.tytul} lead={p.lead} foto="108" punkt="50% 50%" />
      <section className="sekcja sekcja--gora">
        <div className="w siatka-ladunkow">
          {USLUGI[t.lang].map((u) => (
            <KartaLadunku key={u.klucz} t={t} u={u} naglowek="h2" sizes="(max-width: 640px) 100vw, (max-width: 1100px) 45vw, 384px" />
          ))}
          <div className="zagranica">
            <h2>{p.zagranica.tytul}</h2>
            <p>{p.zagranica.tekst}</p>
            <ul>
              {p.zagranica.kraje.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
