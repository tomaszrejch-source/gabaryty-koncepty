'use client';

// Cała koncepcja 1-minimal: nagłówek z zakładkami, zdjęcie na całą szerokość na starcie,
// jedna zakładka naraz (bez rozwijanych menu) i stały blok wyceny z kontaktem pod nimi.
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { ZAKLADKI, type Ikona, type Tresc, type Zakladka } from '../lib/tresc';
import { BlokWycena } from './Wycena';

const ZDJECIA_TLA = ['22', '28', '40'];

const IKONY: Record<Ikona, ReactNode> = {
  kalendarz: (
    <>
      <rect x="8" y="10" width="32" height="30" rx="3" />
      <path d="M8 19h32M17 6v8M31 6v8M16 28h6M16 34h10" />
    </>
  ),
  ciezarowka: (
    <>
      <path d="M3 30V14h26v16" />
      <path d="M29 20h8l6 6v4H29" />
      <circle cx="12" cy="33" r="4" />
      <circle cx="36" cy="33" r="4" />
    </>
  ),
  osoba: (
    <>
      <circle cx="24" cy="16" r="8" />
      <path d="M8 42c2-8 8-12 16-12s14 4 16 12" />
    </>
  ),
  dokumenty: (
    <>
      <path d="M12 6h16l8 8v28H12z" />
      <path d="M28 6v8h8M18 22h12M18 28h12M18 34h7" />
    </>
  ),
  kontakt: (
    <>
      <path d="M8 10h32v22H20l-8 7v-7H8z" />
      <path d="M16 19h16M16 25h10" />
    </>
  ),
  siec: (
    <>
      <circle cx="24" cy="24" r="16" />
      <path d="M8 24h32M24 8c6 6 6 26 0 32M24 8c-6 6-6 26 0 32" />
    </>
  ),
};

function Ikona({ nazwa }: { nazwa: Ikona }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      {IKONY[nazwa]}
    </svg>
  );
}

function jestZakladka(s: string): s is Zakladka {
  return (ZAKLADKI as string[]).includes(s);
}

function czytajHash(): string {
  try {
    return decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return '';
  }
}

type Props = { t: Tresc; baza: string };

export default function Strona({ t, baza }: Props) {
  const [zakladka, setZakladka] = useState<Zakladka>('uslugi');
  const [slajd, setSlajd] = useState(0);
  const [przewiniete, setPrzewiniete] = useState(false);
  const [opis, setOpis] = useState('');
  const naglowek = useRef<HTMLElement>(null);

  // przewija tak, żeby sekcja nie chowała się pod paskiem nagłówka
  function przewinDo(el: HTMLElement | null) {
    if (!el) return;
    const wysokosc = naglowek.current ? naglowek.current.offsetHeight : 0;
    const y = el.getBoundingClientRect().top + window.scrollY - wysokosc - 8;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }

  // zakładki i kotwice nie otwierają nowej historii przeglądarki; zmienia się tylko adres z #
  function przejdzDo(id: string, e?: MouseEvent<HTMLElement>) {
    e?.preventDefault();
    if (jestZakladka(id)) {
      setZakladka(id);
      history.replaceState(null, '', '#' + id);
      przewinDo(document.getElementById('glowna'));
      return;
    }
    if (id === 'top') {
      history.replaceState(null, '', '#top');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    history.replaceState(null, '', '#' + id);
    przewinDo(document.getElementById(id));
  }

  useEffect(() => {
    const h = czytajHash();
    if (jestZakladka(h)) {
      setZakladka(h);
      requestAnimationFrame(() => przewinDo(document.getElementById('glowna')));
    } else if (h === 'wycena') {
      requestAnimationFrame(() => przewinDo(document.getElementById('wycena')));
    }

    const naZmianeHasha = () => {
      const nowy = czytajHash();
      if (jestZakladka(nowy)) {
        setZakladka(nowy);
        przewinDo(document.getElementById('glowna'));
      } else if (nowy === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', naZmianeHasha);

    const naPrzewijanie = () => setPrzewiniete(window.scrollY > 40);
    window.addEventListener('scroll', naPrzewijanie, { passive: true });
    naPrzewijanie();

    let timer: number | undefined;
    const ruch = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (ruch) {
      timer = window.setInterval(() => {
        if (!document.hidden) setSlajd((s) => (s + 1) % ZDJECIA_TLA.length);
      }, 7000);
    }

    return () => {
      window.removeEventListener('hashchange', naZmianeHasha);
      window.removeEventListener('scroll', naPrzewijanie);
      if (timer !== undefined) window.clearInterval(timer);
    };
    // jednorazowo po zamontowaniu; przewinDo czyta tylko referencję do nagłówka
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ten = t.lang;

  return (
    <>
      <header className={'bar' + (przewiniete ? ' scrolled' : '')} ref={naglowek}>
        <a className="logo" href="#top" onClick={(e) => przejdzDo('top', e)}>
          <i aria-hidden="true">TG</i>
          {t.logo}
        </a>
        <nav className="zakladki" aria-label={t.nawZakladki}>
          {ZAKLADKI.map((z) => (
            <a
              key={z}
              href={'#' + z}
              aria-current={zakladka === z ? 'page' : undefined}
              onClick={(e) => przejdzDo(z, e)}
            >
              {t.zakladki[z]}
            </a>
          ))}
        </nav>
        <a className="tel" href="tel:+48781654698">
          {t.telefon}
        </a>
        <nav className="jezyk" aria-label={t.nawJezyk}>
          <a href="index.html" lang="pl" aria-current={ten === 'pl' ? 'true' : undefined}>
            PL
          </a>
          <a href="en.html" lang="en" aria-current={ten === 'en' ? 'true' : undefined}>
            EN
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="pokaz" aria-hidden="true">
          {ZDJECIA_TLA.map((plik, i) => (
            <img
              key={plik}
              className={i === slajd ? 'aktywny' : undefined}
              src={`${baza}img/${plik}.jpg`}
              alt=""
              fetchPriority={i === 0 ? 'high' : 'auto'}
            />
          ))}
        </div>
        <div className="hero-in">
          <h1>
            {t.hero.h1[0]}
            <br />
            {t.hero.h1[1]}
          </h1>
          <p className="lead">{t.hero.lead}</p>
          <div className="przyciski">
            <a className="przycisk kontur" href="#uslugi" onClick={(e) => przejdzDo('uslugi', e)}>
              {t.hero.przyciskUslugi}
            </a>
            <a className="przycisk zolty" href="#wycena" onClick={(e) => przejdzDo('wycena', e)}>
              {t.hero.przyciskWycena}
            </a>
          </div>
          <dl className="liczby">
            {t.hero.liczby.map(([dt, dd]) => (
              <div key={dt}>
                <dt>{dt}</dt>
                <dd>{dd}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="kropki" role="group" aria-label={t.hero.zdjeciaWTle}>
          {ZDJECIA_TLA.map((plik, i) => (
            <button
              key={plik}
              type="button"
              className={i === slajd ? 'on' : undefined}
              aria-label={`${t.hero.zdjecie} ${i + 1}`}
              aria-pressed={i === slajd}
              onClick={() => setSlajd(i)}
            />
          ))}
        </div>
      </section>

      <main id="glowna">
        <section id="uslugi" className="panel" hidden={zakladka !== 'uslugi'} aria-labelledby="h-uslugi">
          <div className="pas">
            <div className="wrap">
              <div className="naglowek">
                <h2 id="h-uslugi">{t.uslugi.tytul}</h2>
                <p className="sub">{t.uslugi.sub}</p>
              </div>
              <div className="kafle">
                {t.uslugi.kafle.map((k) => (
                  <article className="kafel" key={k.plik}>
                    <div className="foto">
                      <img src={`${baza}img/${k.plik}.jpg`} alt={k.alt} loading="lazy" />
                      <h3>{k.tytul}</h3>
                    </div>
                    <p>{k.opis}</p>
                    <a
                      href="#wycena"
                      onClick={(e) => {
                        setOpis(k.tytul);
                        przejdzDo('wycena', e);
                      }}
                    >
                      {t.uslugi.zapytaj}
                    </a>
                  </article>
                ))}
              </div>
              <div className="kierunki">
                <h3>{t.uslugi.kierunkiTytul}</h3>
                <ul>
                  {t.uslugi.kierunki.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="pas pas-ciemny">
            <div className="wrap">
              <div className="naglowek">
                <h2 id="h-dlaczego">{t.uslugi.dlaczegoTytul}</h2>
                <p className="sub">{t.uslugi.dlaczegoSub}</p>
              </div>
              <div className="wartosci">
                {t.uslugi.wartosci.map((w) => (
                  <div key={w.tytul}>
                    <Ikona nazwa={w.ikona} />
                    <h3>{w.tytul}</h3>
                    <p>{w.opis}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pas">
            <div className="wrap">
              <div className="naglowek">
                <h2 id="h-jak">{t.uslugi.krokiTytul}</h2>
                <p className="sub">{t.uslugi.krokiSub}</p>
              </div>
              <ol className="kroki">
                {t.uslugi.kroki.map((k, i) => (
                  <li key={k.tytul}>
                    <span className="n">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{k.tytul}</h3>
                    <p>{k.opis}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="realizacje" className="panel" hidden={zakladka !== 'realizacje'} aria-labelledby="h-real">
          <div className="pas">
            <div className="wrap">
              <div className="naglowek">
                <h2 id="h-real">{t.realizacje.tytul}</h2>
                <p className="sub">{t.realizacje.sub}</p>
              </div>
              <div className="galeria">
                {t.realizacje.zdjecia.map((z) => (
                  <figure key={z.plik}>
                    <img src={`${baza}img/${z.plik}.jpg`} alt={z.alt} loading="lazy" />
                    <figcaption>{z.podpis}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="tabor" className="panel" hidden={zakladka !== 'tabor'} aria-labelledby="h-tabor">
          <div className="pas">
            <div className="wrap">
              <div className="naglowek">
                <h2 id="h-tabor">{t.tabor.tytul}</h2>
                <p className="sub">{t.tabor.sub}</p>
              </div>
              <div className="karty-tabor">
                {t.tabor.karty.map((k) => (
                  <article className="karta" key={k.plik}>
                    <img src={`${baza}img/${k.plik}.jpg`} alt={k.alt} loading="lazy" />
                    <div className="karta-in">
                      <h3>{k.tytul}</h3>
                      <dl>
                        {k.dane.map(([a, b]) => (
                          <div key={a}>
                            <dt>{a}</dt>
                            <dd>{b}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </article>
                ))}
              </div>

              <h3 className="podtytul">{t.tabor.podtytulCaly}</h3>
              <div className="tabela">
                <table className="zestawy">
                  <caption className="sr-only">{t.tabor.tabelaOpis}</caption>
                  <thead>
                    <tr>
                      {t.tabor.tabelaNaglowki.map((n) => (
                        <th scope="col" key={n}>
                          {n}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.tabor.zestawy.map((wiersz) => (
                      <tr key={wiersz[0]}>
                        {wiersz.map((komorka, i) => (
                          <td key={i}>{komorka}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="podtytul">{t.tabor.podtytulStd}</h3>
              <ul className="std">
                {t.tabor.std.map(([a, b]) => (
                  <li key={a}>
                    <span>{a}</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="zezwolenia" className="panel" hidden={zakladka !== 'zezwolenia'} aria-labelledby="h-zez">
          <div className="pas">
            <div className="wrap zez">
              <div>
                <div className="naglowek">
                  <h2 id="h-zez">{t.zezwolenia.tytul}</h2>
                  <p className="sub">{t.zezwolenia.sub}</p>
                </div>
                <dl className="granice">
                  {t.zezwolenia.granice.map(([a, b]) => (
                    <div key={a}>
                      <dt>{a}</dt>
                      <dd>{b}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="punkty">
                  {t.zezwolenia.punkty.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="note">{t.zezwolenia.uwaga1}</p>
                <p className="note">
                  <a href="#wycena" onClick={(e) => przejdzDo('wycena', e)}>
                    {t.zezwolenia.linkTekst}
                  </a>
                  {t.zezwolenia.uwaga2}
                </p>
              </div>
              <figure className="zdj">
                <img src={`${baza}img/${t.zezwolenia.plik}.jpg`} alt={t.zezwolenia.alt} loading="lazy" />
              </figure>
            </div>
          </div>
        </section>

        <section id="pytania" className="panel" hidden={zakladka !== 'pytania'} aria-labelledby="h-pyt">
          <div className="pas">
            <div className="wrap">
              <div className="naglowek">
                <h2 id="h-pyt">{t.pytania.tytul}</h2>
                <p className="sub">{t.pytania.sub}</p>
              </div>
              <div className="pytania">
                {t.pytania.pozycje.map((p) => (
                  <div key={p.pytanie}>
                    <h3>{p.pytanie}</h3>
                    <p>{p.odpowiedz}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <BlokWycena t={t} baza={baza} opis={opis} onOpis={setOpis} />
      </main>

      <footer className="stopka">
        <div className="wrap stopka-in">
          <div>
            <span className="stopka-tyt">{t.logo}</span>
            <p>{t.stopka.haslo}</p>
          </div>
          <nav aria-label={t.stopka.nawStopka}>
            <h4>{t.stopka.strona}</h4>
            {ZAKLADKI.map((z) => (
              <a key={z} href={'#' + z} onClick={(e) => przejdzDo(z, e)}>
                {t.zakladki[z]}
              </a>
            ))}
          </nav>
          <div>
            <h4>{t.stopka.kontakt}</h4>
            <a href="tel:+48781654698">{t.telefon}</a>
            <a href="mailto:biuro@transportgabarytowy.pl">{t.email}</a>
            <a href="#wycena" onClick={(e) => przejdzDo('wycena', e)}>
              {t.stopka.wycena}
            </a>
          </div>
          <div>
            <h4>{t.stopka.wersje}</h4>
            <a href="index.html" lang="pl">
              {t.stopka.wersjaPl}
            </a>
            <a href="en.html" lang="en">
              {t.stopka.wersjaEn}
            </a>
          </div>
        </div>
      </footer>

      <div className="w-pasek">
        <a className="w-pasek-tel" href="tel:+48781654698">
          {t.pasek.zadzwon}
        </a>
        <a className="w-pasek-wyc" href="#wycena" onClick={(e) => przejdzDo('wycena', e)}>
          {t.pasek.wycena}
        </a>
      </div>
    </>
  );
}
