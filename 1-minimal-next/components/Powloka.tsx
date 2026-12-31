// Ramka każdej strony: nagłówek z zakładkami, treść, pas z kontaktem, stopka, strzałka do góry i pasek na telefonie.
import type { ReactNode } from 'react';
import type { Tresc } from '../lib/typy';
import { PLIKI, ZAKLADKI, zakladkaDla, type Klucz } from '../lib/strony';
import { USLUGI } from '../lib/uslugi';
import { MAIL, SIEDZIBA, TEL } from '../lib/wycena';
import { DoGory } from './DoGory';

export function Powloka({ t, klucz, children }: { t: Tresc; klucz: Klucz; children: ReactNode }) {
  const jezyk = t.lang;
  const aktywna = zakladkaDla(klucz);
  return (
    <>
      <a className="pomin" href="#glowna">
        {t.pomin}
      </a>
      <header className="bar">
        <a className="logo" href={PLIKI.home[jezyk]}>
          <i aria-hidden="true">TG</i>
          {t.logo}
        </a>
        <nav aria-label={t.nawZakladki}>
          <ul className="zakladki">
            {ZAKLADKI.map((z) => (
              <li key={z}>
                <a href={PLIKI[z][jezyk]} aria-current={z === aktywna ? 'page' : undefined}>
                  {t.zakladki[z]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="tel" href={`tel:${TEL}`}>
          {t.telefon}
        </a>
        <nav aria-label={t.nawJezyk}>
          <ul className="jezyk">
            <li>
              <a href={PLIKI[klucz].pl} lang="pl" hrefLang="pl" aria-current={jezyk === 'pl' ? 'true' : undefined}>
                PL
              </a>
            </li>
            <li>
              <a href={PLIKI[klucz].en} lang="en" hrefLang="en" aria-current={jezyk === 'en' ? 'true' : undefined}>
                EN
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main id="glowna">{children}</main>

      {klucz !== 'kontakt' && <PasKontakt t={t} klucz={klucz} />}
      <Stopka t={t} klucz={klucz} />
      <DoGory etykieta={t.doGory} />

      <div className="w-pasek">
        <a className="w-pasek-tel" href={`tel:${TEL}`}>
          {t.pasek.zadzwon}
        </a>
        <a className="w-pasek-wyc" href={klucz === 'wycena' ? '#formularz' : PLIKI.wycena[jezyk]}>
          {t.pasek.wycena}
        </a>
      </div>
    </>
  );
}

// Pas kontaktu na każdej stronie, także na wycenie (poza stroną Kontakt): telefon, e-mail, adres i przycisk do formularza.
function PasKontakt({ t, klucz }: { t: Tresc; klucz: Klucz }) {
  const jezyk = t.lang;
  const k = t.kontakt;
  return (
    <section className="pas-kontakt" aria-labelledby="h-kontakt">
      <div className="wrap pas-kontakt-in">
        <div>
          <h2 id="h-kontakt">{k.tytul}</h2>
          <p>{k.tekst}</p>
        </div>
        <dl className="kontakt-dane">
          <div>
            <dt>{k.telefon}</dt>
            <dd>
              <a href={`tel:${TEL}`}>{t.telefon}</a>
            </dd>
          </div>
          <div>
            <dt>{k.mail}</dt>
            <dd>
              <a href={`mailto:${MAIL}`}>{t.email}</a>
            </dd>
          </div>
          <div>
            <dt>{k.adres}</dt>
            <dd>{SIEDZIBA}</dd>
          </div>
        </dl>
        <a className="kontakt-przycisk" href={klucz === 'wycena' ? '#formularz' : PLIKI.wycena[jezyk]}>
          {k.przycisk}
        </a>
      </div>
    </section>
  );
}

function Stopka({ t, klucz }: { t: Tresc; klucz: Klucz }) {
  const jezyk = t.lang;
  return (
    <footer className="stopka">
      <div className="wrap stopka-in">
        <div>
          <span className="stopka-tyt">{t.logo}</span>
          <p>{t.stopka.haslo}</p>
        </div>
        <nav aria-label={t.stopka.usluga}>
          <h4>{t.stopka.usluga}</h4>
          {USLUGI[jezyk].map((u) => (
            <a key={u.klucz} href={PLIKI[u.klucz][jezyk]}>
              {u.nazwa}
            </a>
          ))}
        </nav>
        <nav aria-label={t.stopka.strona}>
          <h4>{t.stopka.strona}</h4>
          {ZAKLADKI.map((z) => (
            <a key={z} href={PLIKI[z][jezyk]}>
              {t.zakladki[z]}
            </a>
          ))}
        </nav>
        <div>
          <h4>{t.stopka.kontakt}</h4>
          <a href={`tel:${TEL}`}>{t.telefon}</a>
          <a href={`mailto:${MAIL}`}>{t.email}</a>
          <span className="stopka-adres">{SIEDZIBA}</span>
          <a href={PLIKI.wycena[jezyk]}>{t.stopka.wycena}</a>
          <h4 className="stopka-wersje">{t.stopka.wersje}</h4>
          <a href={PLIKI[klucz].pl} lang="pl">
            {t.stopka.wersjaPl}
          </a>
          <a href={PLIKI[klucz].en} lang="en">
            {t.stopka.wersjaEn}
          </a>
        </div>
      </div>
    </footer>
  );
}
