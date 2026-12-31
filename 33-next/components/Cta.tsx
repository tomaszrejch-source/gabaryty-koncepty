// Granatowy pas kontaktu na końcu każdej zakładki: pytanie, telefon, link do formularza wyceny i pole „zostaw numer”.
import type { Tresc } from '../lib/tresc.ts';
import { PLIKI } from '../lib/strony.ts';
import { TEL, TEL_NAPIS } from '../lib/kontakt.ts';
import { FormularzTelefonu } from './FormularzTelefonu';
import { Ikona } from './Ikona';

export function Cta({ t, temat }: { t: Tresc; temat?: string }) {
  return (
    <section className="cta" aria-labelledby="h-cta">
      <div className="w cta-in">
        <div className="cta-tekst">
          <h2 id="h-cta">{t.cta.tytul}</h2>
          <p>{t.cta.tekst}</p>
          <a className="cta-tel" href={`tel:${TEL}`}>
            <Ikona nazwa="telefon" />
            {TEL_NAPIS}
          </a>
          <p className="cta-wycena">
            {t.wycena.linkWPasie} <a href={PLIKI.wycena[t.lang]}>{t.wycena.linkWPasieNapis}</a>
          </p>
        </div>
        <div className="cta-form numer-karta" id="numer">
          <h3>{t.form.tytul}</h3>
          <FormularzTelefonu j={t.lang} f={t.form} temat={temat} />
        </div>
      </div>
    </section>
  );
}
