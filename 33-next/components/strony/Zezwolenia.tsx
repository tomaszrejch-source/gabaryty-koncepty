// Zezwolenia i pilotaż: co załatwiamy, pięć kategorii zezwoleń i progi, od których jedzie pilot.
// Pasek działów pod rzędem usług prowadzi do kotwic: zasady, kategorie, pilot.
import type { Tresc } from '../../lib/tresc.ts';
import { Blok, Dane, Lista, Tytul } from '../Czesci';
import { Obraz } from '../Obraz';

const ZRODLO = 'https://www.gov.pl/web/infrastruktura/przejazdy-pojazdow-nienormatywnych';

export function Zezwolenia({ t }: { t: Tresc }) {
  const s = t.zezwoleniaStrona;
  const k = t.kategorie;
  const pary = (progi: string[]) => t.piloci.nazwy.map((nazwa, i): [string, string] => [nazwa, progi[i]]);

  return (
    <>
      <Tytul t={t} klucz="zezwolenia" tytul={s.tytul} lead={s.lead} />

      <section className="blok" id="zasady">
        <div className="w dwie">
          <div className="proza">
            {s.akapity.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div>
            <h2>{s.coTytul}</h2>
            <Lista pozycje={s.co} />
          </div>
        </div>
      </section>

      <div className="w">
        <Obraz plik={s.foto} alt={s.fotoAlt} sizes="(max-width: 1240px) 100vw, 1200px" className="foto foto--szerokie" />
      </div>

      <Blok id="h-kategorie" kotwica="kategorie" tytul={k.tytul} wstep={k.sub}>
        <ol className="kategorie">
          {k.lista.map((x) => (
            <li key={x.nr}>
              <i aria-hidden="true">{x.nr}</i>
              <div>
                <h3>{x.tytul}</h3>
                <p>{x.opis}</p>
              </div>
              <Dane
                pary={[
                  [k.etykiety.drogi, x.drogi],
                  [k.etykiety.wydaje, x.wydaje],
                ]}
              />
            </li>
          ))}
        </ol>
        <p className="zrodlo">
          {k.zrodlo}{' '}
          <a href={ZRODLO} target="_blank" rel="noopener">
            {k.zrodloNazwa}
          </a>
        </p>
      </Blok>

      <Blok id="h-piloci" kotwica="pilot" tytul={s.pilociTytul} wstep={s.pilociUwaga} klasa="blok--jasny">
        <div className="piloci">
          {(['jeden', 'dwa'] as const).map((ile) => (
            <div key={ile}>
              <h3>{t.piloci[ile].tytul}</h3>
              <p>{t.piloci[ile].opis}</p>
              <Dane pary={pary(ile === 'jeden' ? t.piloci.progi1 : t.piloci.progi2)} />
            </div>
          ))}
        </div>
      </Blok>
    </>
  );
}
