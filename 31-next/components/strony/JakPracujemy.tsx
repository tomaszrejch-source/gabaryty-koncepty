// Zakładka „Jak pracujemy”: sześć kroków i lista rzeczy do przygotowania.
import type { Tresc } from '../../lib/tresc.ts';
import { PLIKI } from '../../lib/strony.ts';
import { TEL, TEL_NAPIS } from '../../lib/wycena.ts';
import { Baner, Ptaszki } from '../Czesci';
import { Ikona } from '../Ikona';

export function JakPracujemy({ t }: { t: Tresc }) {
  const s = t.jakStrona;
  return (
    <>
      <Baner t={t} tytul={s.tytul} lead={s.lead} foto="80" punkt="50% 46%">
        <Ptaszki lista={s.plakietki} className="baner-punkty" />
      </Baner>
      <section className="sekcja sekcja--gora">
        <div className="w dwie">
          <ol className="os os--duza dwie-lewa">
            {s.kroki.map((k, i) => (
              <li key={k.tytul}>
                <i aria-hidden="true">{i + 1}</i>
                <h2>{k.tytul}</h2>
                <p>{k.opis}</p>
              </li>
            ))}
          </ol>
          <aside className="skrot">
            <h2>{s.przygotuj.tytul}</h2>
            <Ptaszki lista={s.przygotuj.lista} />
            <p className="skrot-uwaga">{s.przygotuj.uwaga}</p>
            <a className="p p--zolty" href={PLIKI.wycena[t.lang]}>
              {t.wycen}
            </a>
            <a className="p p--kontur" href={`tel:${TEL}`}>
              <Ikona nazwa="telefon" />
              {TEL_NAPIS}
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
