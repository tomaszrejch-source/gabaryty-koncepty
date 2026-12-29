// Strona główna: start ze zdjęciami w tle, kafle usług, kierunki, dlaczego my i cztery kroki.
import type { Tresc } from '../lib/typy';
import { PLIKI } from '../lib/strony';
import { zdjecie } from '../lib/konfig';
import { Pokaz } from './Pokaz';
import { Cta, Kafle } from './Czesci';

export function Glowna({ t }: { t: Tresc }) {
  const g = t.glowna;
  const jezyk = t.lang;
  return (
    <>
      <section className="hero" aria-labelledby="h-start">
        <Pokaz
          etykieta={g.pokazEtykieta}
          zdjecia={g.pokaz.map((z) => ({ src: zdjecie(z.plik), alt: z.alt }))}
        />
        <div className="hero-in">
          <h1 id="h-start">
            {g.h1[0]}
            <br />
            {g.h1[1]}
          </h1>
          <p className="lead">{g.lead}</p>
          <div className="przyciski">
            <a className="przycisk zolty" href={PLIKI.uslugi[jezyk]}>
              {g.przyciskUslugi}
            </a>
            <a className="przycisk kontur" href={PLIKI.wycena[jezyk]}>
              {g.przyciskWycena}
            </a>
          </div>
          <dl className="liczby">
            {g.liczby.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="pas" aria-labelledby="h-uslugi">
        <div className="wrap">
          <div className="naglowek">
            <h2 id="h-uslugi">{g.uslugiTytul}</h2>
            <p className="sub">{g.uslugiSub}</p>
          </div>
          <Kafle t={t} />
        </div>
      </section>

      <section className="pas" aria-labelledby="h-kierunki">
        <div className="wrap">
          <div className="naglowek">
            <h2 id="h-kierunki">{g.kierunkiTytul}</h2>
          </div>
          <ul className="kierunki">
            {g.kierunki.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pas pas-ciemny" aria-labelledby="h-dlaczego">
        <div className="wrap">
          <div className="naglowek">
            <h2 id="h-dlaczego">{g.dlaczegoTytul}</h2>
            <p className="sub">{g.dlaczegoSub}</p>
          </div>
          <div className="wartosci">
            {g.wartosci.map((w) => (
              <div key={w.tytul}>
                <h3>{w.tytul}</h3>
                <p>{w.opis}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pas" aria-labelledby="h-kroki">
        <div className="wrap">
          <div className="naglowek">
            <h2 id="h-kroki">{g.krokiTytul}</h2>
            <p className="sub">{g.krokiSub}</p>
          </div>
          <ol className="kroki">
            {g.kroki.map((k, i) => (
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

      <Cta t={t} />
    </>
  );
}
