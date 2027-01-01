// Kontakt: z lewej granatowy panel z dużym numerem telefonu, z prawej pole na numer. Pod spodem trzy kafle
// (e-mail, siedziba, kierunki) i pasek prowadzący do formularza wyceny.
import type { Tresc } from '../../lib/tresc.ts';
import { PLIKI } from '../../lib/strony.ts';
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
        <div className="w kontakt-uklad">
          <div className="kontakt-telefon">
            <p className="nadtytul">{k.telefon}</p>
            <h2 id="h-dane">{k.dane}</h2>
            <a className="kontakt-numer" href={`tel:${TEL}`}>
              <span className="znak" aria-hidden="true">
                <Ikona nazwa="telefon" />
              </span>
              {TEL_NAPIS}
            </a>
          </div>
          <div className="karta-formularza numer-karta" id="numer">
            <h2>{t.form.tytul}</h2>
            <p>{t.form.tekst}</p>
            <FormularzTelefonu j={t.lang} f={t.form} />
          </div>
        </div>

        <div className="w">
          <dl className="kontakt-kafle">
            <div>
              <span className="znak" aria-hidden="true">
                <Ikona nazwa="mail" />
              </span>
              <dt>{k.mail}</dt>
              <dd>
                <a className="tekstowy" href={`mailto:${MAIL}`}>
                  {/* na najwęższych telefonach adres łamie się po znaku @, a nie w środku słowa */}
                  {MAIL.split('@')[0]}@<wbr />
                  {MAIL.split('@')[1]}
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
          <a className="kontakt-wycena" href={PLIKI.wycena[t.lang]}>
            <span>
              <b>{t.wycena.linkWPasie}</b> {t.wycena.linkWPasieNapis}
            </span>
            <Ikona nazwa="strzalka" />
          </a>
        </div>
      </section>
    </>
  );
}
