// Kontakt: telefon, e-mail i adres w rzędach z ikoną, obok pole na numer.
import type { Tresc } from '../../lib/tresc.ts';
import { MAIL, MAPA, SIEDZIBA, TEL, TEL_NAPIS } from '../../lib/kontakt.ts';
import { Hero } from '../Czesci';
import { FormularzTelefonu } from '../FormularzTelefonu';
import { Ikona } from '../Ikona';

export function Kontakt({ t }: { t: Tresc }) {
  const k = t.kontaktStrona;
  const n = t.kontaktNaglowek;
  return (
    <>
      <Hero nadtytul={n.nadtytul} tytul={n.tytul} lead={k.lead} />

      <section className="blok" aria-labelledby="h-dane">
        <div className="w dwie dwie--kontakt">
          <div>
            <p className="nadtytul">{n.nadtytul}</p>
            <h2 id="h-dane" className="tytul tytul--maly">
              {k.dane}
            </h2>
            <dl className="kontakt-rzedy">
              <div>
                <span className="znak" aria-hidden="true">
                  <Ikona nazwa="telefon" />
                </span>
                <dt>{k.telefon}</dt>
                <dd>
                  <a className="tekstowy duzy" href={`tel:${TEL}`}>
                    {TEL_NAPIS}
                  </a>
                </dd>
              </div>
              <div>
                <span className="znak" aria-hidden="true">
                  <Ikona nazwa="mail" />
                </span>
                <dt>{k.mail}</dt>
                <dd>
                  <a className="tekstowy" href={`mailto:${MAIL}`}>
                    {MAIL}
                  </a>
                </dd>
              </div>
              <div>
                <span className="znak" aria-hidden="true">
                  <Ikona nazwa="pinezka" />
                </span>
                <dt>{k.adres}</dt>
                <dd>
                  <a className="tekstowy" href={MAPA} target="_blank" rel="noopener">
                    {SIEDZIBA}
                  </a>
                </dd>
              </div>
              <div>
                <span className="znak" aria-hidden="true">
                  <Ikona nazwa="swiat" />
                </span>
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
