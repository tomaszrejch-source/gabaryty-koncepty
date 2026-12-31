// Zakładka „Kontakt”: dane firmy i prośba o telefon.
import type { Tresc } from '../../lib/tresc.ts';
import { PLIKI } from '../../lib/strony.ts';
import { MAIL, MAPA, SIEDZIBA, TEL, TEL_NAPIS } from '../../lib/wycena.ts';
import { Baner } from '../Czesci';
import { FormularzTelefonu } from '../FormularzTelefonu';
import { Ikona } from '../Ikona';

export function Kontakt({ t }: { t: Tresc }) {
  const k = t.kontaktStrona;
  return (
    <>
      <Baner t={t} tytul={k.tytul} lead={k.lead} foto="42" punkt="50% 32%" />
      <section className="sekcja sekcja--gora">
        <div className="w kontakt">
          <div>
            <h2 className="mniejszy">{k.dane}</h2>
            <ul className="kontakt-rzedy">
              <li>
                <a href={`tel:${TEL}`}>
                  <span className="kafelek">
                    <Ikona nazwa="telefon" />
                  </span>
                  <span>
                    <span>{k.telefon}</span>
                    <b className="duzy">{TEL_NAPIS}</b>
                  </span>
                </a>
              </li>
              <li>
                <a href={`mailto:${MAIL}`}>
                  <span className="kafelek">
                    <Ikona nazwa="mail" />
                  </span>
                  <span>
                    <span>{k.mail}</span>
                    <b>{MAIL}</b>
                  </span>
                </a>
              </li>
              <li>
                <a href={MAPA} target="_blank" rel="noopener">
                  <span className="kafelek">
                    <Ikona nazwa="pinezka" />
                  </span>
                  <span>
                    <span>{k.adres}</span>
                    <b>{SIEDZIBA}</b>
                  </span>
                </a>
              </li>
              <li>
                <div>
                  <span className="kafelek">
                    <Ikona nazwa="kierunek" />
                  </span>
                  <span>
                    <span>{k.kierunki}</span>
                    <b>{k.kierunkiOpis}</b>
                  </span>
                </div>
              </li>
            </ul>
            <a className="p p--ciemny" href={PLIKI.wycena[t.lang]}>
              {t.wycen}
            </a>
          </div>
          <div className="karta-formularza" id="telefon">
            <h2>{k.formTytul}</h2>
            <p>{k.formTekst}</p>
            <FormularzTelefonu j={t.lang} f={t.form} k={k} pelny />
          </div>
        </div>
      </section>
    </>
  );
}
