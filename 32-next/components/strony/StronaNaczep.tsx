// Strona jednej grupy naczep: rysunek, najważniejsze liczby, tabela zestawów i ładunki, które na niej jeżdżą.
import type { Tresc } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { liczba, zakres } from '../../lib/liczby.ts';
import { KLUCZE_NACZEP, PLIKI, type KluczNaczep } from '../../lib/strony.ts';
import { zestaw, type Zestaw } from '../../lib/zestawy.ts';
import { Blok, Dane, Hero, ListaNaczep, Podzakladki } from '../Czesci';
import { Ikona } from '../Ikona';
import { RysunekNaczepy } from '../rysunki/Naczepy';

// Najmniejsza i największa wartość z kilku zestawów.
function rozpietosc(zestawy: Zestaw[], pole: 'szer' | 'poklad'): [number, number] {
  return [Math.min(...zestawy.map((z) => z[pole][0])), Math.max(...zestawy.map((z) => z[pole][1]))];
}

export function StronaNaczep({ t, klucz }: { t: Tresc; klucz: KluczNaczep }) {
  const j = t.lang;
  const n = t.naczepy[klucz];
  const uslugi = USLUGI[j];
  const zestawy = n.zestawy.map(zestaw);
  const [, ladownosc, szerokosc, poklad] = t.tabela.kolumny;
  const tony = zestawy.map((z) => z.ton);
  const osie = zestawy.map((z) => z.osie);
  const skrot: [string, string][] = zestawy.length
    ? [
        [ladownosc, `${zakres([Math.min(...tony), Math.max(...tony)], j)} t`],
        [szerokosc, `${zakres(rozpietosc(zestawy, 'szer'), j)} m`],
        [poklad, `${zakres(rozpietosc(zestawy, 'poklad'), j)} m`],
        [t.naczepyWspolne.osie, zakres([Math.min(...osie), Math.max(...osie)], j)],
      ]
    : [];

  return (
    <>
      <Hero t={t} tytul={n.tytul} haslo={n.haslo} sekcja="transport" obok={<RysunekNaczepy typ={n.rodziny[0]} />} />
      <Podzakladki t={t} uslugi={uslugi} sekcja="transport" klucz={klucz} />

      <section className="blok">
        <div className={skrot.length ? 'w dwie' : 'w'}>
          <div className="proza">
            <p>{n.akapit}</p>
          </div>
          {skrot.length > 0 && (
            <div className="listy">
              <h2 className="czytnik">{t.usluga.skrot}</h2>
              <Dane pary={skrot} />
            </div>
          )}
        </div>
      </section>

      {zestawy.length === 0 && (
        <Blok id="h-typy" tytul={t.naczepyWspolne.typy}>
          <ul className="typy">
            {n.rodziny.map((r) => {
              const f = t.rodziny[r];
              return (
                <li key={r}>
                  <RysunekNaczepy typ={r} />
                  <h3>{f.nazwa}</h3>
                  <p>{f.opis}</p>
                  <ul>
                    {f.dane.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </Blok>
      )}

      {zestawy.length > 1 && (
        <Blok id="h-zestawy" tytul={t.naczepyWspolne.tabela}>
          <table className="tabela">
            <thead>
              <tr>
                {t.tabela.kolumny.map((k) => (
                  <th key={k} scope="col">
                    {k}
                  </th>
                ))}
                <th scope="col">{t.naczepyWspolne.osie}</th>
              </tr>
            </thead>
            <tbody>
              {zestawy.map((z) => (
                <tr key={z.id}>
                  <th scope="row">{t.zestawy[z.id]}</th>
                  <td data-etykieta={ladownosc}>{liczba(z.ton, j)} t</td>
                  <td data-etykieta={szerokosc}>{zakres(z.szer, j)} m</td>
                  <td data-etykieta={poklad}>{zakres(z.poklad, j)} m</td>
                  <td data-etykieta={t.naczepyWspolne.osie}>{z.osie}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Blok>
      )}

      {n.ladunki.length > 0 && (
        <Blok id="h-ladunki" tytul={t.naczepyWspolne.ladunki}>
          <ul className="odnosniki">
            {n.ladunki.map((k) => (
              <li key={k}>
                <a href={PLIKI[k][j]}>
                  {uslugi.find((u) => u.klucz === k)?.nazwa}
                  <Ikona nazwa="strzalka" />
                </a>
              </li>
            ))}
          </ul>
        </Blok>
      )}

      <Blok id="h-inne" tytul={t.naczepyWspolne.inne} wstep={t.naczepyWspolne.ciezsze}>
        <ListaNaczep t={t} klucze={KLUCZE_NACZEP.filter((k) => k !== klucz)} />
      </Blok>
    </>
  );
}
