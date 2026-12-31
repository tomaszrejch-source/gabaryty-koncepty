// Zakładka „Wycena”: formularz w białej karcie, obok ciemny panel „Co dalej?” z numerem telefonu.
import type { Tresc } from '../../lib/tresc.ts';
import { TEL, TEL_NAPIS } from '../../lib/kontakt.ts';
import { Baner } from '../Czesci';
import { FormularzWyceny } from '../FormularzWyceny';
import { Ikona } from '../Ikona';

export function Wycena({ t }: { t: Tresc }) {
  const s = t.wycenaStrona;
  const w = t.wycena;
  return (
    <>
      <Baner t={t} tytul={s.tytul} lead={s.lead} foto="60" punkt="50% 58%" />
      <section className="sekcja sekcja--gora" aria-labelledby="h-wycena">
        <div className="w wycena-uklad">
          <div className="karta-formularza numer-karta wycena-karta" id="numer">
            <h2 id="h-wycena">{w.formTytul}</h2>
            <FormularzWyceny t={t} />
          </div>

          <aside className="wycena-bok" aria-labelledby="h-dalej">
            <h2 id="h-dalej">{w.dalejTytul}</h2>
            <ol>
              {w.dalej.map((k, i) => (
                <li key={k.tytul}>
                  <i aria-hidden="true">{i + 1}</i>
                  <div>
                    <h3>{k.tytul}</h3>
                    <p>{k.opis}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="wycena-wolisz">{w.wolisz}</p>
            <a className="p p--szklo" href={`tel:${TEL}`}>
              <Ikona nazwa="telefon" />
              {TEL_NAPIS}
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
