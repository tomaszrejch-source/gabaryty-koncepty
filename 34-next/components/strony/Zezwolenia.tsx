// Zezwolenia i pilotaż: krótki wstęp ze zdjęciem, a w zakładkach pięć kategorii zezwoleń, progi dla pilotów
// i to, co załatwiamy.
import type { Tresc } from '../../lib/tresc.ts';
import { Dane, Hero, Naglowek, Stos } from '../Czesci';
import { Obraz } from '../Obraz';
import { Zakladki } from '../Zakladki';

const ZRODLO = 'https://www.gov.pl/web/infrastruktura/przejazdy-pojazdow-nienormatywnych';

export function Zezwolenia({ t }: { t: Tresc }) {
  const s = t.zezwoleniaStrona;
  const k = t.kategorie;
  const pary = (progi: string[]) => t.piloci.nazwy.map((nazwa, i): [string, string] => [nazwa, progi[i]]);

  return (
    <>
      <Hero nadtytul={s.nadtytul} tytul={s.tytul} lead={s.lead} foto={s.foto} fotoAlt={s.fotoAlt} />

      <section className="blok" aria-labelledby="h-wstep">
        <div className="w dwie dwie--foto">
          <div className="proza">
            <p className="nadtytul">{s.wstepNadtytul}</p>
            <h2 id="h-wstep" className="tytul tytul--maly">
              {s.wstepTytul}
            </h2>
            {s.akapity.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <a className="p p--pelny" href="#numer">
              {t.zostawNumer}
            </a>
          </div>
          <Obraz plik={s.foto2} alt={s.foto2Alt} sizes="(max-width: 899px) 100vw, 620px" className="foto" />
        </div>
      </section>

      <section className="blok blok--jasny" aria-labelledby="h-przepisy">
        <div className="w">
          <Naglowek id="h-przepisy" nadtytul={s.sekcjaNadtytul} tytul={s.sekcjaTytul} />
          <Zakladki
            etykieta={s.zakladki.etykieta}
            nazwy={[
              { id: 'kategorie', nazwa: s.zakladki.kategorie },
              { id: 'piloci', nazwa: s.zakladki.piloci },
              { id: 'co', nazwa: s.zakladki.co },
            ]}
          >
            <div>
              <p className="grupa-opis">{k.sub}</p>
              <ol className="kategorie">
                {k.lista.map((x) => (
                  <li key={x.nr}>
                    <span className="znak" aria-hidden="true">
                      {x.nr}
                    </span>
                    <h3>{x.tytul}</h3>
                    <p>{x.opis}</p>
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
                <a className="tekstowy" href={ZRODLO} target="_blank" rel="noopener">
                  {k.zrodloNazwa}
                </a>
              </p>
            </div>
            <div>
              <p className="grupa-opis">{s.pilociUwaga}</p>
              <div className="piloci">
                {(['jeden', 'dwa'] as const).map((ile, nr) => (
                  <div key={ile}>
                    <span className="znak" aria-hidden="true">
                      {nr + 1}
                    </span>
                    <h3>{t.piloci[ile].tytul}</h3>
                    <p>{t.piloci[ile].opis}</p>
                    <Dane pary={pary(ile === 'jeden' ? t.piloci.progi1 : t.piloci.progi2)} />
                  </div>
                ))}
              </div>
            </div>
            <Stos lista={s.co} />
          </Zakladki>
        </div>
      </section>
    </>
  );
}
