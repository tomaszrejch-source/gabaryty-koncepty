// Pas kontaktu na końcu każdej zakładki: wycena, telefon i pole „zostaw numer”.
import type { Tresc } from '../lib/tresc.ts';
import { PLIKI } from '../lib/strony.ts';
import { TEL, TEL_NAPIS } from '../lib/wycena.ts';
import { FormularzTelefonu } from './FormularzTelefonu';
import { Ikona } from './Ikona';
import { Obraz } from './Obraz';

export function Cta({ t }: { t: Tresc }) {
  return (
    <section className="sekcja cta-sekcja" aria-labelledby="h-cta">
      <div className="w">
        <div className="cta">
          <Obraz plik="37" alt="" sizes="(max-width: 1240px) 100vw, 1200px" className="cta-zdjecie" />
          <div className="cta-tekst">
            <h2 id="h-cta">{t.cta.tytul}</h2>
            <p>{t.cta.tekst}</p>
            <div className="przyciski">
              <a className="p p--zolty" href={PLIKI.wycena[t.lang]}>
                {t.wycen}
              </a>
              <a className="p p--szklo" href={`tel:${TEL}`}>
                <Ikona nazwa="telefon" />
                {TEL_NAPIS}
              </a>
            </div>
          </div>
          <div className="cta-form">
            <h3>{t.kontaktStrona.formTytul}</h3>
            <FormularzTelefonu j={t.lang} f={t.form} k={t.kontaktStrona} />
          </div>
        </div>
      </div>
    </section>
  );
}
