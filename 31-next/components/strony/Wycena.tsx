// Zakładka „Wycena”: formularz w trzech krokach.
import type { Tresc } from '../../lib/tresc.ts';
import { TRESC } from '../../lib/tresc.ts';
import { FormularzWyceny } from '../FormularzWyceny';
import { Obraz } from '../Obraz';

export function Wycena({ t }: { t: Tresc }) {
  const w = t.wycenaStrona;
  const slownik = (x: Tresc) => ({ lang: x.lang, konfigurator: x.konfigurator, rodziny: x.rodziny, zestawy: x.zestawy });
  return (
    <section className="wycena-strona">
      <div className="wycena-tlo" aria-hidden="true">
        <Obraz plik="37" alt="" sizes="(max-width: 760px) 60vw, 100vw" priorytet />
      </div>
      <div className="w">
        <div className="wycena-gora">
          <h1>{w.tytul}</h1>
          <p>{w.lead}</p>
        </div>
        <FormularzWyceny t={{ ...slownik(t), wycenaStrona: t.wycenaStrona, form: t.form }} polski={slownik(TRESC.pl)} />
      </div>
    </section>
  );
}
