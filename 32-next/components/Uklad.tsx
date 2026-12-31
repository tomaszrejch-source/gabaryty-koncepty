// Ramka każdej strony: nagłówek z sześcioma zakładkami, menu na cały ekran na telefonie, treść, pas kontaktu,
// stopka, pływające przyciski, strzałka i okienko z polem na numer.
import type { ReactNode } from 'react';
import type { Tresc } from '../lib/tresc.ts';
import { TRESC, USLUGI } from '../lib/tresc.ts';
import { PLIKI, PODSTRONY, SEKCJE, ZAKLADKI, sekcjaDla, type Klucz } from '../lib/strony.ts';
import { MAIL, MAPA, SIEDZIBA, TEL, TEL_NAPIS } from '../lib/kontakt.ts';
import { nazwaPodstrony } from './Czesci';
import { Ikona } from './Ikona';
import { Logo } from './Logo';
import { MenuTelefon } from './MenuTelefon';
import { DoGory } from './DoGory';
import { Cta } from './Cta';
import { FormularzTelefonu } from './FormularzTelefonu';
import { OknoNumeru } from './OknoNumeru';

export function Uklad({ t, klucz, children }: { t: Tresc; klucz: Klucz; children: ReactNode }) {
  const j = t.lang;
  const inny = j === 'pl' ? 'en' : 'pl';
  const aktywna = sekcjaDla(klucz);
  const logo = <Logo href={PLIKI.home[j]} dokad={t.start} />;
  // Czego dotyczy prośba o telefon. Dla biura, zawsze po polsku i ze zwykłymi spacjami.
  const nazwaStrony = () => (aktywna === klucz ? TRESC.pl.zakladki[aktywna] : nazwaPodstrony(TRESC.pl, USLUGI.pl, klucz));
  const temat = klucz === 'home' || klucz === 'kontakt' ? undefined : klucz === 'wycena' ? TRESC.pl.wycenaStrona.tytul : nazwaStrony().replace(/\u00a0/g, ' ');

  return (
    <>
      <a className="pomin" href="#tresc">
        {t.pomin}
      </a>
      <header className="naglowek">
        <div className="w naglowek-in">
          {logo}
          <nav className="menu" aria-label={t.menu}>
            <ul>
              {ZAKLADKI.map((z) => (
                <li key={z}>
                  <a href={PLIKI[z][j]} aria-current={z === aktywna ? 'page' : undefined}>
                    {t.zakladki[z]}
                  </a>
                </li>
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
            <a className="p p--pelny" href="#numer">
              {t.zostawNumer}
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
          <div className="stopka-znak">
            {logo}
            <p>{t.stopka.haslo}</p>
          </div>
          {SEKCJE.map((s) => (
            <nav key={s} aria-label={t.zakladki[s]}>
              <h2>
                <a href={PLIKI[s][j]}>{t.zakladki[s]}</a>
              </h2>
              <ul>
                {PODSTRONY[s].map((k) => (
                  <li key={k}>
                    <a href={PLIKI[k][j]}>{nazwaPodstrony(t, USLUGI[j], k)}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="stopka-kontakt">
            <h2>
              <a href={PLIKI.kontakt[j]}>{t.stopka.kontakt}</a>
            </h2>
            <a className="duzy" href={`tel:${TEL}`}>
              {TEL_NAPIS}
            </a>
            <a href={`mailto:${MAIL}`}>{MAIL}</a>
            <a href={MAPA} target="_blank" rel="noopener">
              {SIEDZIBA}
            </a>
            <a href={PLIKI.wycena[j]}>{t.wycenaStrona.tytul}</a>
            <a href={PLIKI[klucz][inny]} lang={inny} hrefLang={inny}>
              {t.jezyk.etykieta}
            </a>
          </div>
        </div>
        <p className="w stopka-dol">{t.stopka.prawa}</p>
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
