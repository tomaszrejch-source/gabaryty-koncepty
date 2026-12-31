// Flota: pięć grup naczep w zakładkach. W każdej rysunek, krótki opis i karty zestawów z danymi.
import type { Tresc } from '../../lib/tresc.ts';
import { liczba, zakres } from '../../lib/liczby.ts';
import { zestaw } from '../../lib/zestawy.ts';
import { Dane, Hero, Naglowek } from '../Czesci';
import { RysunekNaczepy } from '../rysunki/Naczepy';
import { Zakladki } from '../Zakladki';

export function Flota({ t }: { t: Tresc }) {
  const j = t.lang;
  const f = t.flotaStrona;
  const [, ladownosc, szerokosc, poklad] = t.tabela.kolumny;

  return (
    <>
      <Hero nadtytul={f.nadtytul} tytul={f.tytul} lead={f.lead} foto={f.foto} fotoAlt={f.fotoAlt} />

      <section className="blok blok--jasny" aria-labelledby="h-grupy">
        <div className="w">
          <Naglowek id="h-grupy" nadtytul={f.sekcjaNadtytul} tytul={f.sekcjaTytul} />
          <Zakladki etykieta={f.zakladki} nazwy={f.grupy.map((g) => ({ id: g.id, nazwa: g.nazwa }))}>
            {f.grupy.map((g) => {
              const zestawy = g.zestawy.map(zestaw);
              return (
                <div key={g.id} className="grupa">
                  {zestawy.length === 0 ? (
                    <>
                      <p className="grupa-opis">{g.opis}</p>
                      <ul className="zestawy zestawy--rysunki">
                        {g.rodziny.map((r) => {
                          const x = t.rodziny[r];
                          return (
                            <li key={r}>
                              <RysunekNaczepy typ={r} />
                              <h3>{x.nazwa}</h3>
                              <p>{x.opis}</p>
                              <ul className="zestaw-dane">
                                {x.dane.map((d) => (
                                  <li key={d}>{d}</li>
                                ))}
                              </ul>
                            </li>
                          );
                        })}
                      </ul>
                    </>
                  ) : (
                    <>
                      <div className="grupa-gora">
                        <RysunekNaczepy typ={g.rodziny[0]} />
                        <p className="grupa-opis">{g.opis}</p>
                      </div>
                      <ul className="zestawy">
                        {zestawy.map((z) => (
                          <li key={z.id}>
                            <h3>{t.zestawy[z.id]}</h3>
                            <Dane
                              pary={[
                                [ladownosc, `${liczba(z.ton, j)} t`],
                                [szerokosc, `${zakres(z.szer, j)} m`],
                                [poklad, `${zakres(z.poklad, j)} m`],
                                [f.osie, String(z.osie)],
                              ]}
                            />
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              );
            })}
          </Zakladki>
          <div className="dopisek dopisek--przycisk">
            <p>
              <b>{f.uwaga}</b> {f.nieWiesz}
            </p>
            <a className="p p--pelny" href="#numer">
              {t.zostawNumer}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
