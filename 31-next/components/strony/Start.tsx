// Strona główna.
import type { Tresc } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { PLIKI } from '../../lib/strony.ts';
import { obraz } from '../../lib/zdjecia';
import type { Rodzina } from '../../lib/zestawy.ts';
import { KartaLadunku, KartaNaczepy, KartaPytania, Nag, Ptaszki } from '../Czesci';
import { Ikona } from '../Ikona';
import { KonfiguratorStart } from '../Konfigurator';
import { Obraz } from '../Obraz';
import { Pokaz } from '../Pokaz';

const DUZE: Rodzina[] = ['niskopodwozie', 'vario', 'tiefbett', 'kesselbrucke'];

export function Start({ t }: { t: Tresc }) {
  const h = t.home;
  const j = t.lang;
  const slownik = { lang: t.lang, konfigurator: t.konfigurator, rodziny: t.rodziny, zestawy: t.zestawy };
  return (
    <>
      <section className="start">
        <Pokaz zdjecia={h.pokaz.map(({ plik, alt, punkt }) => ({ ...obraz(plik), alt, punkt }))} etykieta={h.pokazEtykieta} />
        <div className="w start-in">
          <p className="znacznik">{h.znacznik}</p>
          <h1>
            {h.h1.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </h1>
          <p className="start-lead">{h.lead}</p>
          <div className="przyciski">
            <a className="p p--zolty" href={PLIKI.wycena[j]}>
              {t.wycen}
            </a>
            <a className="p p--szklo" href={PLIKI.naczepy[j]}>
              {h.naczepy}
            </a>
          </div>
          <Ptaszki lista={h.punkty} className="start-punkty" />
        </div>
      </section>

      <section className="pas">
        <div className="w pas-in">
          <p>{h.pas.tekst}</p>
          <a className="p p--bialy" href={`${PLIKI.kontakt[j]}#telefon`}>
            <Ikona nazwa="telefon" />
            {h.pas.przycisk}
          </a>
        </div>
      </section>

      <section className="sekcja" aria-labelledby="h-wstep">
        <div className="w">
          <Nag tytul={h.wstep.tytul} tekst={h.wstep.lead} srodek id="h-wstep" />
          <div className="trojka">
            {h.wstep.karty.map((k) => (
              <article key={k.tytul} className="punkt">
                <span className="ptaszek">
                  <Ikona nazwa="ptaszek" />
                </span>
                <h3>{k.tytul}</h3>
                <p>{k.opis}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sekcja sekcja--noc" id="konfigurator" aria-labelledby="h-konf">
        <div className="w">
          <Nag znacznik={t.konfigurator.znacznik} tytul={t.konfigurator.tytul} tekst={t.konfigurator.tekst} id="h-konf" />
          <KonfiguratorStart t={slownik} adresWyceny={PLIKI.wycena[j]} zadzwon={t.zadzwon} />
        </div>
      </section>

      <section className="sekcja" aria-labelledby="h-ladunki">
        <div className="w">
          <Nag tytul={h.przewozimy.tytul} tekst={h.przewozimy.sub} id="h-ladunki" />
          <div className="tasma ladunki">
            {USLUGI[j].map((u) => (
              <KartaLadunku key={u.klucz} t={t} u={u} sizes="(max-width: 760px) 320px, (max-width: 1100px) 45vw, 282px" />
            ))}
          </div>
        </div>
      </section>

      <section className="sekcja sekcja--piasek" aria-labelledby="h-dlaczego">
        <div className="w dlaczego">
          <div className="dlaczego-zdjecie">
            <Obraz plik="43" alt={h.pokaz[1].alt} sizes="(max-width: 1023px) 100vw, 560px" />
          </div>
          <div>
            <Nag tytul={h.dlaczego.tytul} tekst={h.dlaczego.sub} id="h-dlaczego" />
            <ul className="powody">
              {h.dlaczego.karty.map((k) => (
                <li key={k.tytul}>
                  <span className="kafelek">
                    <Ikona nazwa={k.ikona} />
                  </span>
                  <h3>{k.tytul}</h3>
                  <p>{k.opis}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sekcja" aria-labelledby="h-naczepy">
        <div className="w">
          <Nag tytul={h.naczepyBlok.tytul} tekst={h.naczepyBlok.sub} id="h-naczepy" />
          <div className="tasma naczepy">
            {DUZE.map((typ) => (
              <KartaNaczepy key={typ} t={t} typ={typ} link />
            ))}
          </div>
          <div className="pod-kartami">
            <a className="p p--ciemny" href={PLIKI.naczepy[j]}>
              {h.naczepyBlok.przycisk}
            </a>
          </div>
        </div>
      </section>

      <section className="sekcja sekcja--piasek" aria-labelledby="h-kroki">
        <div className="w">
          <Nag tytul={h.kroki.tytul} id="h-kroki" srodek />
          <ol className="kroki">
            {h.kroki.lista.map((k, i) => (
              <li key={k.tytul}>
                <i aria-hidden="true">{i + 1}</i>
                <h3>{k.tytul}</h3>
                <p>{k.opis}</p>
              </li>
            ))}
          </ol>
          <div className="pod-kartami pod-kartami--srodek">
            <a className="p p--kontur" href={PLIKI.jak[j]}>
              {h.kroki.przycisk}
            </a>
          </div>
        </div>
      </section>

      <section className="sekcja sekcja--noc" aria-labelledby="h-liczby">
        <div className="w">
          <Nag tytul={h.liczby.tytul} id="h-liczby" />
          <dl className="liczby">
            {h.liczby.lista.map((x) => (
              <div key={x.liczba}>
                <dt>{x.liczba}</dt>
                <dd>{x.opis}</dd>
              </div>
            ))}
          </dl>
          <div className="kierunki">
            <h3>{h.liczby.kierunkiTytul}</h3>
            <ul>
              {h.liczby.kierunki.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sekcja" aria-labelledby="h-pytania">
        <div className="w">
          <Nag tytul={h.pytania.tytul} id="h-pytania" />
          <div className="trojka trojka--pytania">
            {t.pytaniaStrona.naHome.map(([g, n]) => {
              const x = t.pytaniaStrona.grupy[g].lista[n];
              return <KartaPytania key={x.p} {...x} />;
            })}
          </div>
          <div className="pod-kartami">
            <a className="p p--kontur" href={PLIKI.pytania[j]}>
              {h.pytania.przycisk}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
