// Wycena transportu: formularz w białej karcie, obok ciemny panel „Co dalej?” z numerem telefonu.
import type { Tresc } from '../../lib/tresc.ts';
import { TEL, TEL_NAPIS } from '../../lib/kontakt.ts';
import { Hero } from '../Czesci';
import { FormularzWyceny } from '../FormularzWyceny';
import { Ikona } from '../Ikona';

export function Wycena({ t }: { t: Tresc }) {
  const s = t.wycenaStrona;
  const w = t.wycena;
  return (
    <>
      <Hero nadtytul={s.nadtytul} tytul={s.tytul} lead={s.lead} foto={s.foto} fotoAlt={s.fotoAlt} />

      <section className="blok blok--jasny" aria-labelledby="h-wycena">
        <div className="w wycena-uklad">
          <div className="karta-formularza wycena-karta" id="numer">
            <p className="nadtytul">{s.formNadtytul}</p>
            <h2 id="h-wycena" className="tytul tytul--maly">
              {w.formTytul}
            </h2>
            <FormularzWyceny t={t} />
          </div>

          <aside className="wycena-bok" aria-labelledby="h-dalej">
            <p className="nadtytul">{s.dalejNadtytul}</p>
            <h2 id="h-dalej">{w.dalejTytul}</h2>
            <ol>
              {w.dalej.map((k, i) => (
                <li key={k.tytul}>
                  <span className="numer" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3>{k.tytul}</h3>
                    <p>{k.opis}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="wycena-wolisz">{w.wolisz}</p>
            <a className="cta-tel" href={`tel:${TEL}`}>
              <Ikona nazwa="telefon" />
              {TEL_NAPIS}
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
