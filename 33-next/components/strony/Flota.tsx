// Flota: pięć granatowych belek z grupami naczep. Belki na górze prowadzą do grup niżej, a każda grupa jest od razu rozwinięta.
import type { Tresc } from '../../lib/tresc.ts';
import { liczba, zakres } from '../../lib/liczby.ts';
import { zestaw } from '../../lib/zestawy.ts';
import { Tytul } from '../Czesci';
import { Ikona } from '../Ikona';
import { RysunekNaczepy } from '../rysunki/Naczepy';

export function Flota({ t }: { t: Tresc }) {
  const j = t.lang;
  const f = t.flotaStrona;
  const [, ladownosc, szerokosc, poklad] = t.tabela.kolumny;

  return (
    <>
      <Tytul t={t} klucz="flota" tytul={f.tytul} lead={f.lead} />

      <section className="blok blok--ciasny">
        <div className="w">
          <nav aria-label={f.skoki}>
            <ul className="belki">
              {f.grupy.map((g) => (
                <li key={g.id}>
                  <a className="belka" href={`#${g.id}`}>
                    <Ikona nazwa="strzalka" />
                    {g.nazwa}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {f.grupy.map((g) => {
        const zestawy = g.zestawy.map(zestaw);
        return (
          <section key={g.id} id={g.id} className="blok grupa" aria-labelledby={`h-${g.id}`}>
            <div className="w">
              <h2 id={`h-${g.id}`} className="belka">
                {g.nazwa}
              </h2>
              <p className="blok-wstep">{g.opis}</p>
              {zestawy.length === 0 ? (
                <ul className="typy">
                  {g.rodziny.map((r) => {
                    const x = t.rodziny[r];
                    return (
                      <li key={r}>
                        <RysunekNaczepy typ={r} />
                        <h3>{x.nazwa}</h3>
                        <p>{x.opis}</p>
                        <ul>
                          {x.dane.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="grupa-in">
                  <RysunekNaczepy typ={g.rodziny[0]} />
                  <table className="tabela">
                    <thead>
                      <tr>
                        {t.tabela.kolumny.map((k) => (
                          <th key={k} scope="col">
                            {k}
                          </th>
                        ))}
                        <th scope="col">{f.osie}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {zestawy.map((z) => (
                        <tr key={z.id}>
                          <th scope="row">{t.zestawy[z.id]}</th>
                          <td data-etykieta={ladownosc}>{liczba(z.ton, j)} t</td>
                          <td data-etykieta={szerokosc}>{zakres(z.szer, j)} m</td>
                          <td data-etykieta={poklad}>{zakres(z.poklad, j)} m</td>
                          <td data-etykieta={f.osie}>{z.osie}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        );
      })}

      <section className="blok blok--jasny">
        <div className="w uwaga">
          <p>
            <b>{f.uwaga}</b> {f.nieWiesz}
          </p>
          <a className="p p--pelny" href="#numer">
            {t.zostawNumer}
          </a>
        </div>
      </section>
    </>
  );
}
