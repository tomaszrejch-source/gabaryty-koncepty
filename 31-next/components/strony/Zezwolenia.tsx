// Zakładka „Zezwolenia”: zakres, pięć kategorii i progi dla pilotów.
import type { Tresc } from '../../lib/tresc.ts';
import { PLIKI } from '../../lib/strony.ts';
import { Baner, Nag, Zacheta } from '../Czesci';
import { Ikona } from '../Ikona';

export function Zezwolenia({ t }: { t: Tresc }) {
  const z = t.zezwoleniaStrona;
  const p = z.piloci;
  return (
    <>
      <Baner t={t} tytul={z.tytul} lead={z.lead} foto="44" punkt="70% 60%" />
      <section className="sekcja sekcja--gora" aria-labelledby="h-zakres">
        <div className="w">
          <Nag tytul={z.zakres.tytul} id="h-zakres" />
          <ul className="zakres">
            {z.zakres.lista.map((x) => (
              <li key={x.tytul}>
                <span className="kafelek">
                  <Ikona nazwa={x.ikona} />
                </span>
                <div>
                  <h3>{x.tytul}</h3>
                  <p>{x.opis}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="sekcja sekcja--piasek" aria-labelledby="h-kat">
        <div className="w">
          <Nag tytul={z.kategorie.tytul} tekst={z.kategorie.sub} id="h-kat" />
          <ol className="kategorie">
            {z.kategorie.lista.map((k) => (
              <li key={k.nr}>
                <b className="kategoria-nr">{k.nr}</b>
                <div>
                  <h3>{k.tytul}</h3>
                  <p>{k.opis}</p>
                </div>
                <dl>
                  <div>
                    <dt>{z.kategorie.etykiety.drogi}</dt>
                    <dd>{k.drogi}</dd>
                  </div>
                  <div>
                    <dt>{z.kategorie.etykiety.wydaje}</dt>
                    <dd>{k.wydaje}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ol>
          <p className="zrodlo">
            {z.kategorie.zrodlo}{' '}
            <a href="https://www.gov.pl/web/infrastruktura/przejazdy-pojazdow-nienormatywnych" target="_blank" rel="noopener">
              {z.kategorie.zrodloNazwa}
            </a>
          </p>
        </div>
      </section>
      <section className="sekcja" aria-labelledby="h-piloci">
        <div className="w">
          <Nag tytul={p.tytul} id="h-piloci" />
          <div className="dwojka">
            {[
              { x: p.jeden, progi: p.progi1, ile: 1 },
              { x: p.dwa, progi: p.progi2, ile: 2 },
            ].map(({ x, progi, ile }) => (
              <article key={x.tytul} className="pilot">
                <div className="pilot-nag">
                  <h3>{x.tytul}</h3>
                  <span>
                    {Array.from({ length: ile }, (_, i) => (
                      <Ikona key={i} nazwa="pilot" />
                    ))}
                  </span>
                </div>
                <p>{x.opis}</p>
                <dl>
                  {progi.map((v, i) => (
                    <div key={p.nazwy[i]}>
                      <dt>{p.nazwy[i]}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
          <Zacheta tytul={z.sprawdz.tytul} tekst={z.sprawdz.tekst} przycisk={z.sprawdz.przycisk} adres={`${PLIKI.home[t.lang]}#konfigurator`} />
        </div>
      </section>
    </>
  );
}
