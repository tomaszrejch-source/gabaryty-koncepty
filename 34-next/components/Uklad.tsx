// Ramka każdej strony: ciemny nagłówek, który wisi nad treścią, treść, pas kontaktu ze zdjęciem (poza Wyceną i Kontaktem), granatowa stopka,
// pływające przyciski, strzałka do góry i okienko z polem na numer.
import type { ReactNode } from 'react';
import type { Tresc } from '../lib/tresc.ts';
import { TRESC, USLUGI } from '../lib/tresc.ts';
import { KLUCZE_FIRMY, KLUCZE_USLUG, PLIKI, ZAKLADKI, zakladkaDla, type Klucz } from '../lib/strony.ts';
import { MAIL, MAPA, SIEDZIBA, TEL, TEL_NAPIS } from '../lib/kontakt.ts';
import { nazwaStrony } from './Czesci';
import { Ikona } from './Ikona';
import { Logo } from './Logo';
import { MenuTelefon } from './MenuTelefon';
import { DoGory } from './DoGory';
import { Cta } from './Cta';
import { FormularzTelefonu } from './FormularzTelefonu';
import { OknoNumeru } from './OknoNumeru';

const MENU = ['home', ...ZAKLADKI] as const;

export function Uklad({ t, klucz, children }: { t: Tresc; klucz: Klucz; children: ReactNode }) {
  const j = t.lang;
  const inny = j === 'pl' ? 'en' : 'pl';
  const aktywna = zakladkaDla(klucz) ?? 'home';
  const logo = <Logo href={PLIKI.home[j]} dokad={t.start} />;
  const nazwa = (k: Klucz) => nazwaStrony(t, USLUGI[j], k);
  // Czego dotyczy prośba o telefon. Dla biura, zawsze po polsku i ze zwykłymi spacjami.
  const temat = klucz === 'home' || klucz === 'kontakt' ? undefined : nazwaStrony(TRESC.pl, USLUGI.pl, klucz).replace(/\u00a0/g, ' ');
  const jezyk = (
    <a className="jezyk" href={PLIKI[klucz][inny]} lang={inny} hrefLang={inny} aria-label={`${t.jezyk.skrot}, ${t.jezyk.etykieta}`}>
      {t.jezyk.skrot}
    </a>
  );

  return (
    <>
      <a className="pomin" href="#tresc">
        {t.pomin}
      </a>
      <header className="naglowek">
        <div className="naglowek-in">
          {logo}
          <nav className="menu" aria-label={t.menu}>
            <ul>
              {MENU.map((z) => (
                <li key={z}>
                  <a href={PLIKI[z][j]} aria-current={z === aktywna ? 'page' : undefined}>
                    {t.zakladki[z]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="naglowek-prawa">
            {jezyk}
            <a className="p p--pelny" href="#numer">
              {t.zostawNumer}
            </a>
            <MenuTelefon otworz={t.menuOtworz} zamknij={t.menuZamknij} logo={logo}>
              <nav aria-label={t.menu}>
                <ul>
                  {MENU.map((z) => (
                    <li key={z}>
                      <a href={PLIKI[z][j]} aria-current={z === aktywna ? 'page' : undefined}>
                        {t.zakladki[z]}
                        <Ikona nazwa="strzalka" />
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
                <a className="rzad" href={PLIKI[klucz][inny]} lang={inny} hrefLang={inny}>
                  <Ikona nazwa="swiat" />
                  {t.jezyk.etykieta}
                </a>
                <a className="p p--pelny" href="#numer">
                  {t.zostawNumer}
                </a>
              </div>
            </MenuTelefon>
          </div>
        </div>
      </header>

      <main id="tresc">{children}</main>

      {klucz !== 'kontakt' && klucz !== 'wycena' && <Cta t={t} temat={temat} />}

      <footer className="stopka">
        <div className="w stopka-in">
          <div className="stopka-marka">
            {logo}
            <p>{t.stopka.oFirmieTekst}</p>
          </div>
          <nav aria-label={t.stopka.skroty}>
            <h2>{t.stopka.skroty}</h2>
            <ul>
              {KLUCZE_FIRMY.map((k) => (
                <li key={k}>
                  <a href={PLIKI[k][j]}>{nazwa(k)}</a>
                </li>
              ))}
              {(['flota', 'zezwolenia', 'wycena', 'kontakt'] as const).map((k) => (
                <li key={k}>
                  <a href={PLIKI[k][j]}>{nazwa(k)}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t.stopka.uslugi}>
            <h2>{t.stopka.uslugi}</h2>
            <ul className="stopka-dwie">
              {KLUCZE_USLUG.map((k) => (
                <li key={k}>
                  <a href={PLIKI[k][j]}>{nazwa(k)}</a>
                </li>
              ))}
              <li>
                <a href={PLIKI.uslugi[j]}>{t.uslugiStrona.wszystkie}</a>
              </li>
            </ul>
          </nav>
          <div>
            <h2>{t.stopka.kontakt}</h2>
            <ul className="stopka-kontakt">
              <li>
                <span className="znak" aria-hidden="true">
                  <Ikona nazwa="telefon" />
                </span>
                <a href={`tel:${TEL}`}>{TEL_NAPIS}</a>
              </li>
              <li>
                <span className="znak" aria-hidden="true">
                  <Ikona nazwa="mail" />
                </span>
                <a href={`mailto:${MAIL}`}>{MAIL}</a>
              </li>
              <li>
                <span className="znak" aria-hidden="true">
                  <Ikona nazwa="pinezka" />
                </span>
                <a href={MAPA} target="_blank" rel="noopener">
                  {SIEDZIBA}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="w stopka-dol">
          <span>
            {t.nazwa}. {t.stopka.prawa}
          </span>
          <a href={PLIKI[klucz][inny]} lang={inny} hrefLang={inny}>
            {t.jezyk.etykieta}
          </a>
        </div>
      </footer>

      <DoGory etykieta={t.doGory} />
      <aside className="plywajace" aria-label={t.zakladki.kontakt}>
        <a className="plyw-numer" href="#numer">
          {t.zostawNumer}
        </a>
        <a className="plyw-tel" href={`tel:${TEL}`} aria-label={`${t.zadzwon}: ${TEL_NAPIS}`}>
          <Ikona nazwa="telefon" />
        </a>
      </aside>
      <OknoNumeru zamknij={t.form.zamknij}>
        <h2 id="h-okno">{t.form.tytul}</h2>
        <p>{t.form.tekst}</p>
        <FormularzTelefonu j={j} f={t.form} temat={temat} />
      </OknoNumeru>
    </>
  );
}
