// Podstrona jednego ładunku: galeria, przyklejona karta „W skrócie”, przykład policzony konfiguratorem, pytania i inne ładunki.
import type { Tresc, Usluga } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { dobierz } from '../../lib/dobor.ts';
import { doAdresu } from '../../lib/link.ts';
import { liczba } from '../../lib/liczby.ts';
import { PLIKI, type KluczUslugi } from '../../lib/strony.ts';
import { TEL } from '../../lib/kontakt.ts';
import { obraz } from '../../lib/zdjecia';
import { Baner, KartaLadunku, KartaPytania, Nag, Ptaszki } from '../Czesci';
import { Fakty, nazwaNaczepy } from '../Fakty';
import { Galeria } from '../Galeria';
import { Ikona } from '../Ikona';
import type { Ksztalt } from '../rysunki/Ladunki';
import { RysunekZestawu } from '../rysunki/Zestaw';

const KSZTALTY: Record<KluczUslugi, Ksztalt> = {
  budowlane: 'koparka',
  rolnicze: 'kombajn',
  zbiorniki: 'zbiornik',
  wiatraki: 'wieza',
  jachty: 'jacht',
  domy: 'dom',
  fabryki: 'transformator',
  lesne: 'harwester',
};

export function StronaLadunku({ t, u }: { t: Tresc; u: Usluga }) {
  const j = t.lang;
  const { nazwa: nazwaPrzykladu, ...l } = u.przyklad;
  const ksztalt = KSZTALTY[u.klucz];
  const d = dobierz(l);
  const n = nazwaNaczepy(d, t);
  const konfigurator = `${PLIKI.home[j]}${doAdresu({ ...l, ksztalt })}#konfigurator`;
  const i = USLUGI[j].findIndex((x) => x.klucz === u.klucz);
  const inne = [1, 2, 3, 4].map((k) => USLUGI[j][(i + k) % USLUGI[j].length]);
  // Na banerze inne zdjęcie niż pierwsze w galerii, żeby to samo nie powtarzało się od razu pod spodem.
  const tlo = u.zdjecia[1] ?? u.zdjecia[0];

  return (
    <>
      <Baner t={t} tytul={u.h1} lead={u.lead} foto={tlo.plik} rodzic={{ nazwa: t.zakladki.przewozimy, adres: PLIKI.przewozimy[j] }} />

      <section className="sekcja sekcja--gora">
        <div className="w dwie">
          <div className="dwie-lewa">
            <Galeria zdjecia={u.zdjecia.map(({ plik, alt }) => ({ ...obraz(plik), alt }))} etykieta={t.usluga.zdjecie} />
            <h2 className="mniejszy">{t.usluga.przewozimy}</h2>
            <Ptaszki lista={u.przewozimy} className="ptaszki--dwie" />
            <h2 className="mniejszy">{t.usluga.kroki}</h2>
            <ol className="os">
              {u.kroki.map((k, nr) => (
                <li key={k.tytul}>
                  <i aria-hidden="true">{nr + 1}</i>
                  <h3>{k.tytul}</h3>
                  <p>{k.opis}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="skrot">
            <h2>{t.usluga.skrot}</h2>
            <dl>
              {u.dane.map(([a, b]) => (
                <div key={a}>
                  <dt>{a}</dt>
                  <dd>{b}</dd>
                </div>
              ))}
            </dl>
            <p className="skrot-uwaga">
              <b>{t.usluga.pamietaj}</b>
              {u.pamietaj}
            </p>
            <a className="p p--zolty" href="#numer">
              {t.zostawNumer}
            </a>
            <a className="p p--kontur" href={`tel:${TEL}`}>
              <Ikona nazwa="telefon" />
              {t.usluga.pytajTelefon}
            </a>
          </aside>
        </div>
      </section>

      <section className="sekcja sekcja--noc" aria-labelledby="h-przyklad">
        <div className="w">
          <Nag znacznik={t.usluga.przyklad} tytul={nazwaPrzykladu} id="h-przyklad" />
          <div className="konf konf--przyklad">
            <div className="konf-rysunek">
              <div className="konf-naczepa">
                {d.rodzina && <span>{t.konfigurator.pojedzie}</span>}
                <b>{n.nazwa}</b>
                <span>{n.opis}</span>
              </div>
              <RysunekZestawu l={l} d={d} ksztalt={ksztalt} jezyk={j} opis={`${t.konfigurator.rysunek}: ${nazwaPrzykladu}, ${n.nazwa}`} />
            </div>
            <div className="konf-dol">
              <dl className="wymiary">
                {(['dl', 'szer', 'wys', 'masa'] as const).map((k) => (
                  <div key={k}>
                    <dt>{t.konfigurator.pola[k]}</dt>
                    <dd>
                      {liczba(l[k], j)} {k === 'masa' ? 't' : 'm'}
                    </dd>
                  </div>
                ))}
              </dl>
              <Fakty d={d} t={t} />
              <div className="konf-koniec">
                <a className="p p--zolty" href={konfigurator}>
                  {t.usluga.swojeWymiary}
                </a>
                <p className="konf-wstepnie">{t.konfigurator.wstepnie}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sekcja" aria-labelledby="h-pyt">
        <div className="w">
          <Nag tytul={t.usluga.pytania} id="h-pyt" />
          <div className="dwojka">
            {u.pytania.map((x) => (
              <KartaPytania key={x.p} {...x} />
            ))}
          </div>
        </div>
      </section>

      <section className="sekcja sekcja--piasek" aria-labelledby="h-inne">
        <div className="w">
          <Nag tytul={t.usluga.inne} id="h-inne" />
          <div className="tasma ladunki">
            {inne.map((x) => (
              <KartaLadunku key={x.klucz} t={t} u={x} sizes="(max-width: 760px) 320px, (max-width: 1100px) 45vw, 282px" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
