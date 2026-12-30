// Indeks usług (zakładka Usługi) i podstrona jednego rodzaju ładunku.
import type { Tresc, Usluga } from '../lib/typy';
import { PLIKI } from '../lib/strony';
import { USLUGI } from '../lib/uslugi';
import { Obraz } from './Obraz';
import { TEL } from '../lib/wycena';
import { Cta, Kafle, PhStrony } from './Czesci';

export function IndeksUslug({ t }: { t: Tresc }) {
  const jezyk = t.lang;
  return (
    <>
      <PhStrony
        t={t}
        tytul={t.uslugi.tytul}
        sub={t.uslugi.sub}
        plik={t.uslugi.zdjecie}
        alt={t.uslugi.alt}
        okruch={[{ tekst: t.logo, href: PLIKI.home[jezyk] }, { tekst: t.zakladki.uslugi }]}
      />
      <section className="pas" aria-labelledby="h-rodzaje">
        <div className="wrap">
          <div className="naglowek">
            <h2 id="h-rodzaje">{t.uslugi.siatkaTytul}</h2>
          </div>
          <Kafle t={t} />
        </div>
      </section>
      <section className="pas pas-ciemny" aria-labelledby="h-wyslac">
        <div className="wrap">
          <div className="naglowek">
            <h2 id="h-wyslac">{t.wspolne.coWyslac.tytul}</h2>
          </div>
          <ul className="punkty">
            {t.wspolne.coWyslac.punkty.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </section>
      <Cta t={t} />
    </>
  );
}

export function StronaUslugi({ t, u }: { t: Tresc; u: Usluga }) {
  const jezyk = t.lang;
  const inne = USLUGI[jezyk].filter((x) => x.klucz !== u.klucz);
  return (
    <>
      <PhStrony
        t={t}
        tytul={u.nazwa}
        sub={u.lead}
        plik={u.tloFoto}
        alt={u.tloAlt}
        okruch={[
          { tekst: t.logo, href: PLIKI.home[jezyk] },
          { tekst: t.zakladki.uslugi, href: PLIKI.uslugi[jezyk] },
          { tekst: u.nazwa },
        ]}
      >
        <div className="przyciski">
          <a className="przycisk zolty" href={`${PLIKI.wycena[jezyk]}#${u.klucz}`}>
            {t.wspolne.przyciskWycena}
          </a>
          <a className="przycisk kontur" href={`tel:${TEL}`}>
            {t.wspolne.przyciskTel}
          </a>
        </div>
      </PhStrony>

      <section className="pas" aria-labelledby="h-przewozimy">
        <div className={u.trescFoto ? 'wrap uklad-2' : 'wrap uklad-1'}>
          <div>
            <h2 id="h-przewozimy">{t.wspolne.przewozimyTytul}</h2>
            <ul className="punkty">
              {u.przewozimy.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          {u.trescFoto && (
            <figure className="zdj">
              <Obraz plik={u.trescFoto} alt={u.trescAlt} sizes="(max-width: 760px) 100vw, 50vw" />
            </figure>
          )}
        </div>
      </section>

      <section className="pas" aria-labelledby="h-jak">
        <div className="wrap">
          <div className="naglowek">
            <h2 id="h-jak">{t.wspolne.jakTytul}</h2>
          </div>
          <ol className="kroki">
            {u.jak.map((k, i) => (
              <li key={k.tytul}>
                <span className="n" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{k.tytul}</h3>
                <p>{k.opis}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pas pas-ciemny" aria-labelledby="h-uwaga">
        <div className="wrap uklad-2">
          <div>
            <h2 id="h-uwaga">{t.wspolne.uwagaTytul}</h2>
            <p className="duzy">{u.uwaga}</p>
          </div>
          <div>
            <h3>{t.wspolne.coWyslac.tytul}</h3>
            <ul className="punkty">
              {t.wspolne.coWyslac.punkty.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Cta t={t} />

      <section className="pas">
        <div className="wrap">
          <div className="naglowek">
            <h2>{t.wspolne.inneTytul}</h2>
          </div>
          <ul className="inne">
            {inne.map((x) => (
              <li key={x.klucz}>
                <a className="pigulka" href={PLIKI[x.klucz][jezyk]}>
                  {x.nazwa}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
