// Ramka każdej strony: nagłówek z zakładkami, menu na telefonie, treść, pas kontaktu, stopka, pływające przyciski i strzałka.
import type { ReactNode } from 'react';
import type { Tresc } from '../lib/tresc.ts';
import { USLUGI } from '../lib/tresc.ts';
import { PLIKI, ZAKLADKI, zakladkaDla, type Klucz } from '../lib/strony.ts';
import { MAIL, MAPA, SIEDZIBA, TEL, TEL_NAPIS } from '../lib/wycena.ts';
import { Ikona } from './Ikona';
import { Logo } from './Logo';
import { MenuTelefon } from './MenuTelefon';
import { DoGory } from './DoGory';
import { Cta } from './Cta';

export function Uklad({ t, klucz, children }: { t: Tresc; klucz: Klucz; children: ReactNode }) {
  const j = t.lang;
  const inny = j === 'pl' ? 'en' : 'pl';
  const aktywna = zakladkaDla(klucz);
  const logo = <Logo href={PLIKI.home[j]} dokad={t.start} />;
  const wycena = klucz === 'wycena' ? '#formularz' : PLIKI.wycena[j];
  const link = (z: (typeof ZAKLADKI)[number]) => (
    <a href={PLIKI[z][j]} aria-current={z === aktywna ? 'page' : undefined}>
      {t.zakladki[z]}
    </a>
  );

  return (
    <>
      <a className="pomin" href="#tresc">
        {t.pomin}
      </a>
      <header className={klucz === 'wycena' ? 'naglowek naglowek--tel' : 'naglowek'}>
        <div className="w naglowek-in">
          {logo}
          <nav className="menu" aria-label={t.menu}>
            <ul>
              {ZAKLADKI.map((z) => (
                <li key={z}>{link(z)}</li>
              ))}
            </ul>
          </nav>
          <div className="naglowek-prawa">
            <a className="jezyk" href={PLIKI[klucz][inny]} lang={inny} hrefLang={inny} aria-label={`${t.jezyk.skrot}, ${t.jezyk.etykieta}`}>
              <Ikona nazwa="swiat" />
              {t.jezyk.skrot}
            </a>
            <a className="tel-pigulka" href={`tel:${TEL}`} aria-label={`${t.zadzwon}: ${TEL_NAPIS}`}>
              <Ikona nazwa="telefon" />
              <span>{TEL_NAPIS}</span>
            </a>
            <a className="p p--zolty" href={wycena} aria-current={klucz === 'wycena' ? 'page' : undefined}>
              {t.wycenKrotko}
            </a>
            <MenuTelefon otworz={t.menuOtworz} zamknij={t.menuZamknij} logo={logo}>
              <nav aria-label={t.menu}>
                <ul>
                  {ZAKLADKI.map((z) => (
                    <li key={z}>
                      <a href={PLIKI[z][j]} aria-current={z === aktywna ? 'page' : undefined}>
                        {t.zakladki[z]}
                        <Ikona nazwa="dalej" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="szuflada-dol">
                <a className="rzad" href={`tel:${TEL}`}>
                  <Ikona nazwa="telefon" />
                  {TEL_NAPIS}
                </a>
                <a className="rzad" href={`mailto:${MAIL}`}>
                  <Ikona nazwa="mail" />
                  {MAIL}
                </a>
                <a className="p p--zolty" href={wycena}>
                  {t.wycen}
                </a>
              </div>
            </MenuTelefon>
          </div>
        </div>
      </header>

      <main id="tresc">{children}</main>

      {klucz !== 'kontakt' && klucz !== 'wycena' && <Cta t={t} />}

      <footer className="stopka">
        <div className="w stopka-in">
          <div>
            {logo}
            <p className="stopka-haslo">{t.stopka.haslo}</p>
          </div>
          <nav aria-label={t.stopka.ladunki}>
            <h2>{t.stopka.ladunki}</h2>
            <ul>
              {USLUGI[j].map((u) => (
                <li key={u.klucz}>
                  <a href={PLIKI[u.klucz][j]}>{u.nazwa}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t.stopka.strona}>
            <h2>{t.stopka.strona}</h2>
            <ul>
              {ZAKLADKI.slice(1).map((z) => (
                <li key={z}>
                  <a href={PLIKI[z][j]}>{t.zakladki[z]}</a>
                </li>
              ))}
              <li>
                <a href={PLIKI.wycena[j]}>{t.zakladki.wycena}</a>
              </li>
              <li>
                <a href={PLIKI[klucz][inny]} lang={inny} hrefLang={inny}>
                  {t.jezyk.etykieta}
                </a>
              </li>
            </ul>
          </nav>
          <div className="stopka-kontakt">
            <h2>{t.stopka.kontakt}</h2>
            <a className="duzy" href={`tel:${TEL}`}>
              {TEL_NAPIS}
            </a>
            <a href={`mailto:${MAIL}`}>{MAIL}</a>
            <a href={MAPA} target="_blank" rel="noopener">
              {SIEDZIBA}
            </a>
          </div>
        </div>
      </footer>

      <DoGory etykieta={t.doGory} />
      {/* na wycenie telefon jest w nagłówku, żeby nic nie zasłaniało suwaków i pól */}
      {klucz !== 'wycena' && (
        <aside className="plywajace" aria-label={t.zakladki.kontakt}>
          <a className="plyw-wycena" href={wycena}>
            {t.wycen}
          </a>
          <a className="plyw-tel" href={`tel:${TEL}`} aria-label={`${t.zadzwon}: ${TEL_NAPIS}`}>
            <Ikona nazwa="telefon" />
          </a>
        </aside>
      )}
    </>
  );
}
