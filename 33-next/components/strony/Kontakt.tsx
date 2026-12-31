// Kontakt: telefon, e-mail i adres, obok pole na numer.
import type { Tresc } from '../../lib/tresc.ts';
import { MAIL, MAPA, SIEDZIBA, TEL, TEL_NAPIS } from '../../lib/kontakt.ts';
import { Tytul } from '../Czesci';
import { FormularzTelefonu } from '../FormularzTelefonu';
import { Ikona } from '../Ikona';

export function Kontakt({ t }: { t: Tresc }) {
  const k = t.kontaktStrona;
  return (
    <>
      <Tytul t={t} klucz="kontakt" tytul={k.tytul} lead={k.lead} />

      <section className="blok" aria-labelledby="h-dane">
        <div className="w dwie dwie--kontakt">
          <div>
            <h2 id="h-dane">{k.dane}</h2>
            <dl className="kontakt-rzedy">
              <div>
                <dt>
                  <Ikona nazwa="telefon" />
                  {k.telefon}
                </dt>
                <dd>
                  <a className="duzy" href={`tel:${TEL}`}>
                    {TEL_NAPIS}
                  </a>
                </dd>
              </div>
              <div>
                <dt>
                  <Ikona nazwa="mail" />
                  {k.mail}
                </dt>
                <dd>
                  <a href={`mailto:${MAIL}`}>{MAIL}</a>
                </dd>
              </div>
              <div>
                <dt>
                  <Ikona nazwa="pinezka" />
                  {k.adres}
                </dt>
                <dd>
                  <a href={MAPA} target="_blank" rel="noopener">
                    {SIEDZIBA}
                  </a>
                </dd>
              </div>
              <div>
                <dt>
                  <Ikona nazwa="swiat" />
                  {k.kierunki}
                </dt>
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
