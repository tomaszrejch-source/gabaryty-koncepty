// Ramka każdej strony: nagłówek z zakładkami, treść, pas z kontaktem, stopka i pasek na telefonie.
import type { ReactNode } from 'react';
import type { Tresc } from '../lib/typy';
import { PLIKI, ZAKLADKI, zakladkaDla, type Klucz } from '../lib/strony';
import { USLUGI } from '../lib/uslugi';
import { MAIL, TEL } from '../lib/wycena';
import { CzyNumer } from './Formularze';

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

      {klucz !== 'wycena' && <CzyNumer t={t} />}
      <Stopka t={t} klucz={klucz} />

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
