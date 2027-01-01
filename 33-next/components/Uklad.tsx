// Ramka każdej strony: szary pasek z językami, biały nagłówek z sześcioma zakładkami, pasek z faktami, rząd rysunków usług,
// treść, pas kontaktu, stopka, pływające przyciski, strzałka i okienko z polem na numer.
import type { ReactNode } from 'react';
import type { Tresc } from '../lib/tresc.ts';
import { TRESC, USLUGI } from '../lib/tresc.ts';
import { KLUCZE_FIRMY, KLUCZE_USLUG, PASEK_USLUG, PLIKI, ZAKLADKI, zakladkaDla, type Klucz } from '../lib/strony.ts';
import { MAIL, MAPA, SIEDZIBA, TEL, TEL_NAPIS } from '../lib/kontakt.ts';
import { nazwaStrony } from './Czesci';
import { Ikona } from './Ikona';
import { Logo } from './Logo';
import { MenuTelefon } from './MenuTelefon';
import { DoGory } from './DoGory';
import { Cta } from './Cta';
import { FormularzTelefonu } from './FormularzTelefonu';
import { OknoNumeru } from './OknoNumeru';
import { Przewijany } from './Przewijany';
import { SekcjeLadunku, type Dzial } from './SekcjeLadunku';
import { Tasma } from './Tasma';
import { IkonaUslugi } from './rysunki/Ladunki';

export function Uklad({ t, klucz, start, children }: { t: Tresc; klucz: Klucz; start?: ReactNode; children: ReactNode }) {
  const j = t.lang;
  const inny = j === 'pl' ? 'en' : 'pl';
  const aktywna = zakladkaDla(klucz);
  const logo = <Logo href={PLIKI.home[j]} dokad={t.start} />;
  // Czego dotyczy prośba o telefon. Dla biura, zawsze po polsku i ze zwykłymi spacjami.
  const temat = klucz === 'home' || klucz === 'kontakt' ? undefined : nazwaStrony(TRESC.pl, USLUGI.pl, klucz).replace(/\u00a0/g, ' ');
  // Strona ładunku i strona zezwoleń mają pod rzędem usług pasek z działami. Dział ze zdjęciami jest tylko wtedy, gdy zdjęć jest więcej niż jedno.
  const ladunek = USLUGI[j].find((u) => u.klucz === klucz);
  const s = t.ladunekStrona.skoki;
  const dzialy: Dzial[] = ladunek
    ? [
        { id: 'co', nazwa: s.co },
        { id: 'jak', nazwa: s.jak },
        { id: 'naczepy', nazwa: s.naczepy },
        { id: 'zezwolenie', nazwa: s.zezwolenia },
        ...(ladunek.zdjecia.length > 1 ? [{ id: 'zdjecia', nazwa: s.zdjecia }] : []),
        { id: 'do-wyceny', nazwa: s.wycena },
        { id: 'pytania', nazwa: s.pytania },
      ]
    : klucz === 'zezwolenia'
      ? [
          { id: 'zasady', nazwa: t.zezwoleniaStrona.coTytul },
          { id: 'kategorie', nazwa: t.zezwoleniaStrona.skokKategorie },
          { id: 'pilot', nazwa: t.zezwoleniaStrona.pilociTytul },
        ]
      : [];

  return (
    <>
      <a className="pomin" href="#tresc">
        {t.pomin}
      </a>
      <header className="glowa">
        <div className="gora">
          <div className="w gora-in">
          <div className="gora-kontakt">
            <a href={`tel:${TEL}`}>
              <Ikona nazwa="telefon" />
              {TEL_NAPIS}
            </a>
            <a href={`mailto:${MAIL}`}>
              <Ikona nazwa="mail" />
              {MAIL}
            </a>
          </div>
          <ul className="jezyki" aria-label={t.jezyki}>
            <li>
              <a className="jezyk" href={PLIKI[klucz][inny]} lang={inny} hrefLang={inny} aria-label={`${t.jezyk.skrot}, ${t.jezyk.etykieta}`}>
                {t.jezyk.skrot}
              </a>
            </li>
            <li>
              <span aria-current="true" aria-label={`${t.jezyk.ten}, ${t.jezyk.tenEtykieta}`}>
                {t.jezyk.ten}
              </span>
            </li>
          </ul>
        </div>
      </div>
        <div className="naglowek">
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
        </div>
      </header>

      <main id="tresc">
        {start}
        <Tasma etykieta={t.pasek.etykieta} pozycje={t.pasek.pozycje} zatrzymaj={t.pasek.zatrzymaj} wznow={t.pasek.wznow} />
        <nav className={klucz === 'home' ? 'uslugi-pasek uslugi-pasek--duzy' : 'uslugi-pasek'} aria-label={t.pasekUslug.etykieta}>
          <Przewijany className="w">
            {PASEK_USLUG.map((k) => {
              const [a, b] = t.pasekUslug.nazwy[k];
              return (
                <li key={k}>
                  <a href={PLIKI[k][j]} aria-current={k === klucz ? 'page' : undefined}>
                    <IkonaUslugi klucz={k} />
                    <span>
                      <b>{a}</b> {b}
                    </span>
                  </a>
                </li>
              );
            })}
          </Przewijany>
        </nav>
        {dzialy.length > 0 && (
          <SekcjeLadunku
            etykieta={t.ladunekStrona.sekcje}
            nazwa={ladunek ? ladunek.nazwa : t.zezwoleniaStrona.tytul}
            dzialy={dzialy}
            wycena={{ adres: PLIKI.wycena[j], napis: ladunek ? t.ladunekStrona.wycenaPrzycisk : t.wycena.przycisk }}
          />
        )}
        {aktywna === 'firma' && (
          <nav className="podzakladki" aria-label={t.zakladki.firma}>
            <Przewijany className="w">
              {KLUCZE_FIRMY.map((k) => (
                <li key={k}>
                  <a href={PLIKI[k][j]} aria-current={k === klucz ? 'page' : undefined}>
                    {nazwaStrony(t, USLUGI[j], k)}
                  </a>
                </li>
              ))}
            </Przewijany>
          </nav>
        )}
        {children}
      </main>

      {klucz !== 'kontakt' && klucz !== 'wycena' && <Cta t={t} temat={temat} />}

      <footer className="stopka">
        <div className="w stopka-in">
          <div className="stopka-znak">{logo}</div>
          <div className="stopka-dane">
            <p>
              <b>{t.nazwa}</b>
              <br />
              {t.stopka.dane}
            </p>
            <p>
              <a href={MAPA} target="_blank" rel="noopener">
                {SIEDZIBA}
              </a>
              <br />
              <a href={`tel:${TEL}`}>tel. {TEL_NAPIS}</a>
              <br />
              <a href={`mailto:${MAIL}`}>{MAIL}</a>
            </p>
          </div>
          <nav aria-label={t.stopka.nawFirma}>
            <ul>
              {KLUCZE_FIRMY.map((k) => (
                <li key={k}>
                  <a href={PLIKI[k][j]}>{nazwaStrony(t, USLUGI[j], k)}</a>
                </li>
              ))}
              <li>
                <a href={PLIKI.flota[j]}>{t.zakladki.flota}</a>
              </li>
              <li>
                <a href={PLIKI.galeria[j]}>{t.zakladki.galeria}</a>
              </li>
              <li>
                <a href={PLIKI.wycena[j]}>{t.wycenaStrona.tytul}</a>
              </li>
              <li>
                <a href={PLIKI.kontakt[j]}>{t.zakladki.kontakt}</a>
              </li>
            </ul>
          </nav>
          <nav aria-label={t.stopka.nawUslugi}>
            <ul className="stopka-dwie">
              <li>
                <a href={PLIKI.uslugi[j]}>{t.zakladki.uslugi}</a>
              </li>
              {KLUCZE_USLUG.map((k) => (
                <li key={k}>
                  <a href={PLIKI[k][j]}>{nazwaStrony(t, USLUGI[j], k)}</a>
                </li>
              ))}
              <li>
                <a href={PLIKI.zezwolenia[j]}>{t.zezwoleniaStrona.tytul}</a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="w stopka-dol">
          <span>{t.stopka.prawa}</span>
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
