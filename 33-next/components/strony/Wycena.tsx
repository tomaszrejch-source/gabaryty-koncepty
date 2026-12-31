// Wycena transportu: formularz w białej karcie z ramką, obok ciemne pole „Co dalej?” z numerem telefonu.
import type { Tresc } from '../../lib/tresc.ts';
import { TEL, TEL_NAPIS } from '../../lib/kontakt.ts';
import { Tytul } from '../Czesci';
import { FormularzWyceny } from '../FormularzWyceny';
import { Ikona } from '../Ikona';

export function Wycena({ t }: { t: Tresc }) {
  const s = t.wycenaStrona;
  const w = t.wycena;
  return (
    <>
      <Tytul t={t} klucz="wycena" tytul={s.tytul} lead={s.lead} />

      <section className="blok" aria-labelledby="h-wycena">
        <div className="w wycena-uklad">
          <div className="karta-formularza wycena-karta" id="numer">
            <h2 id="h-wycena">{w.formTytul}</h2>
            <FormularzWyceny t={t} />
          </div>

          <aside className="wycena-bok" aria-labelledby="h-dalej">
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
