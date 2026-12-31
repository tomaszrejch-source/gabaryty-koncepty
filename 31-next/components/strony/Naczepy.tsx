// Zakładka „Naczepy”: osiem rodzin naczep i tabela ładowności.
import type { Tresc } from '../../lib/tresc.ts';
import { liczba, zakres } from '../../lib/liczby.ts';
import { PLIKI } from '../../lib/strony.ts';
import { ZESTAWY, type Rodzina } from '../../lib/zestawy.ts';
import { Baner, KartaNaczepy, Nag, Zacheta } from '../Czesci';

const ZWYKLE: Rodzina[] = ['firanka', 'mega', 'firanka-poszerzana', 'platforma'];
const SPECJALNE: Rodzina[] = ['niskopodwozie', 'vario', 'tiefbett', 'kesselbrucke'];

export function Naczepy({ t }: { t: Tresc }) {
  const n = t.naczepyStrona;
  const j = t.lang;
  return (
    <>
      <Baner t={t} tytul={n.tytul} lead={n.lead} foto="22" punkt="60% 60%" />
      <section className="sekcja sekcja--gora" aria-labelledby="h-spec">
        <div className="w">
          <Nag tytul={n.specjalne} id="h-spec" />
          <div className="naczepy">
            {SPECJALNE.map((typ) => (
              <KartaNaczepy key={typ} t={t} typ={typ} />
            ))}
          </div>
        </div>
      </section>
      <section className="sekcja sekcja--piasek" aria-labelledby="h-tab">
        <div className="w">
          <Nag tytul={n.tabela.tytul} tekst={n.tabela.uwaga} id="h-tab" />
          <div className="tabela">
            {/* role są wpisane wprost, bo na telefonie wiersze wyglądają jak karty, a czytnik ma dalej widzieć tabelę */}
            <table role="table">
              <thead role="rowgroup">
                <tr role="row">
                  {n.tabela.kolumny.map((k) => (
                    <th key={k} scope="col" role="columnheader">
                      {k}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody role="rowgroup">
                {ZESTAWY.map((z) => (
                  <tr key={z.id} role="row">
                    <th scope="row" role="rowheader">
                      {t.zestawy[z.id]}
                    </th>
                    <td role="cell">
                      <span className="slupek" style={{ '--ile': z.ton / 100 } as React.CSSProperties} aria-hidden="true" />
                      <b>{liczba(z.ton, j)} t</b>
                    </td>
                    <td role="cell" data-nazwa={n.tabela.kolumny[2]}>
                      {zakres(z.szer, j)} m
                    </td>
                    <td role="cell" data-nazwa={n.tabela.pokladKrotko}>
                      {zakres(z.poklad, j)} m
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="sekcja" aria-labelledby="h-zwy">
        <div className="w">
          <Nag tytul={n.zwykle} id="h-zwy" />
          <div className="naczepy">
            {ZWYKLE.map((typ) => (
              <KartaNaczepy key={typ} t={t} typ={typ} />
            ))}
          </div>
          <Zacheta tytul={n.konfigurator.tytul} tekst={n.konfigurator.tekst} przycisk={n.konfigurator.przycisk} adres={`${PLIKI.home[j]}#konfigurator`} />
        </div>
      </section>
    </>
  );
}
