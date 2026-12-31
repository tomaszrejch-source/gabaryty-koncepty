// Kontakt: telefon, e-mail i adres dużymi literami, obok pole na numer.
import type { Tresc } from '../../lib/tresc.ts';
import { MAIL, MAPA, SIEDZIBA, TEL, TEL_NAPIS } from '../../lib/kontakt.ts';
import { Hero } from '../Czesci';
import { FormularzTelefonu } from '../FormularzTelefonu';

export function Kontakt({ t }: { t: Tresc }) {
  const k = t.kontaktStrona;
  return (
    <>
      <Hero t={t} tytul={k.tytul} haslo={k.lead} foto={t.cta.foto} punkt="50% 62%" />

      <section className="blok" aria-labelledby="h-dane">
        <div className="w dwie dwie--kontakt">
          <div>
            <h2 id="h-dane">{k.dane}</h2>
            <dl className="kontakt-rzedy">
              <div>
                <dt>{k.telefon}</dt>
                <dd>
                  <a className="duzy" href={`tel:${TEL}`}>
                    {TEL_NAPIS}
                  </a>
                </dd>
              </div>
              <div>
                <dt>{k.mail}</dt>
                <dd>
                  <a href={`mailto:${MAIL}`}>{MAIL}</a>
                </dd>
              </div>
              <div>
                <dt>{k.adres}</dt>
                <dd>
                  <a href={MAPA} target="_blank" rel="noopener">
                    {SIEDZIBA}
                  </a>
                </dd>
              </div>
              <div>
                <dt>{k.kierunki}</dt>
                <dd>{k.kierunkiOpis}</dd>
              </div>
            </dl>
          </div>
          <div className="karta-formularza numer-karta" id="numer">
            <h2>{t.form.tytul}</h2>
            <p>{t.form.tekst}</p>
            <FormularzTelefonu j={t.lang} f={t.form} />
          </div>
        </div>
      </section>
    </>
  );
}
