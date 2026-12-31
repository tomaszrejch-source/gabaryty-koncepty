// Zakładka „Pytania”: otwarte karty w czterech grupach.
import type { Tresc } from '../../lib/tresc.ts';
import { Baner, KartaPytania } from '../Czesci';

export function Pytania({ t }: { t: Tresc }) {
  const p = t.pytaniaStrona;
  return (
    <>
      <Baner t={t} tytul={p.tytul} lead={p.lead} foto="27" punkt="50% 60%">
        <ul className="skoki">
          {p.grupy.map((g, i) => (
            <li key={g.nazwa}>
              <a href={`#grupa-${i + 1}`}>{g.nazwa}</a>
            </li>
          ))}
        </ul>
      </Baner>
      <div className="grupy">
        {p.grupy.map((g, i) => (
          <section key={g.nazwa} id={`grupa-${i + 1}`} className={i % 2 ? 'sekcja sekcja--piasek' : 'sekcja'} aria-labelledby={`h-gr-${i}`}>
            <div className="w grupa">
              <h2 id={`h-gr-${i}`}>{g.nazwa}</h2>
              <div>
                {g.lista.map((x) => (
                  <KartaPytania key={x.p} {...x} />
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
