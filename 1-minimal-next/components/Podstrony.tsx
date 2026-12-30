// Podstrony zakładek: realizacje, tabor, zezwolenia, pytania, wycena i kontakt.
import type { Tresc } from '../lib/typy';
import { PLIKI } from '../lib/strony';
import { Obraz } from './Obraz';
import { MAIL, SIEDZIBA, TEL } from '../lib/wycena';
import { FormularzWyceny } from './Formularze';
import { Ikona } from './Ikony';
import { Cta, PhProsty, PhStrony } from './Czesci';

export function Realizacje({ t }: { t: Tresc }) {
  const r = t.realizacje;
  return (
    <>
      <PhStrony t={t} tytul={r.tytul} sub={r.sub} plik={r.zdjecie} alt={r.alt} />
      <section className="pas">
        <div className="wrap">
          <div className="galeria">
            {r.zdjecia.map((z) => (
              <figure key={z.plik}>
                <Obraz plik={z.plik} alt={z.alt} sizes="(max-width: 760px) 100vw, 33vw" />
                <figcaption>{z.podpis}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <Cta t={t} />
    </>
  );
}

export function Tabor({ t }: { t: Tresc }) {
  const b = t.tabor;
  return (
    <>
      <PhStrony t={t} tytul={b.tytul} sub={b.sub} plik={b.zdjecie} alt={b.alt} />
      <section className="pas" aria-labelledby="h-karty">
        <div className="wrap">
          <div className="naglowek">
            <h2 id="h-karty">{b.kartyTytul}</h2>
          </div>
          <div className="karty-tabor">
            {b.karty.map((k) => (
              <article className="karta" key={k.typ}>
                <div className="karta-ikona">
                  <Ikona typ={k.typ} />
                </div>
                <div className="karta-in">
                  <h3>{k.nazwa}</h3>
                  <dl>
                    {k.dane.map(([a, v]) => (
                      <div key={a}>
                        <dt>{a}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Cta t={t} />
    </>
  );
}

export function Zezwolenia({ t }: { t: Tresc }) {
  const z = t.zezwolenia;
  return (
    <>
      <PhStrony t={t} tytul={z.tytul} sub={z.sub} plik={z.zdjecie} alt={z.alt} />
      <section className="pas">
        <div className="wrap zez">
          <div>
            <h2>{z.punktyTytul}</h2>
            <ul className="punkty punkty-opis">
              {z.punkty.map((p) => (
                <li key={p.tytul}>
                  <b>{p.tytul}</b>
                  <span>{p.opis}</span>
                </li>
              ))}
            </ul>
            <p className="note">
              <a href={PLIKI.wycena[t.lang]}>{z.linkTekst}</a>
              {z.uwaga2}
            </p>
          </div>
          <figure className="zdj">
            <Obraz plik={z.zdjecie2} alt={z.alt2} sizes="(max-width: 760px) 100vw, 50vw" />
          </figure>
        </div>
      </section>
      <Cta t={t} />
    </>
  );
}

// Strona Kontakt: telefon, e-mail i adres w trzech wierszach, pod spodem wezwanie do wyceny.
// Dolnego pasa kontaktu tu nie ma, bo ta strona sama jest kontaktem.
export function Kontakt({ t }: { t: Tresc }) {
  const k = t.kontakt;
  return (
    <>
      <PhProsty tytul={k.tytul} sub={k.tekst} />
      <section className="pas kontakt-strona">
        <div className="wrap">
          <dl className="kontakt-lista">
            <div className="kontakt-wiersz">
              <dt>{k.telefon}</dt>
              <dd>
                <a className="kontakt-wartosc" href={`tel:${TEL}`}>
                  {t.telefon}
                </a>
                <p className="kontakt-opis">{k.podTelefon}</p>
              </dd>
            </div>
            <div className="kontakt-wiersz">
              <dt>{k.mail}</dt>
              <dd>
                <a className="kontakt-wartosc" href={`mailto:${MAIL}`}>
                  {t.email}
                </a>
                <p className="kontakt-opis">{k.podMail}</p>
              </dd>
            </div>
            <div className="kontakt-wiersz">
              <dt>{k.adres}</dt>
              <dd>
                <span className="kontakt-wartosc">{SIEDZIBA}</span>
                <p className="kontakt-opis">{k.podAdres}</p>
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <Cta t={t} />
    </>
  );
}

export function Pytania({ t }: { t: Tresc }) {
  const p = t.pytania;
  return (
    <>
      <PhProsty tytul={p.tytul} sub={p.sub} />
      <section className="pas">
        <div className="wrap">
          <div className="pytania">
            {p.pozycje.map((x) => (
              <div key={x.pytanie}>
                <h2>{x.pytanie}</h2>
                <p>{x.odpowiedz}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta t={t} />
    </>
  );
}

// Rysunek techniczny: naczepa z ładunkiem, zaznaczona długość i wysokość. Własna grafika, a nie zdjęcie.
function RysunekLadunku({ opis }: { opis: string }) {
  return (
    <figure className="wy-rysunek">
      <svg viewBox="0 0 560 300" role="img" aria-label={opis}>
        <line className="podloze" x1="16" y1="272" x2="544" y2="272" />
        <path className="lin" d="M52 240V172Q52 150 74 150H120L172 200V240" />
        <path className="lin cienki" d="M72 168H116L146 198H72Z" />
        <path className="lin" d="M52 240H172" />
        <circle className="kolo" cx="86" cy="256" r="16" />
        <circle className="kolo" cx="150" cy="256" r="16" />
        <circle className="osia" cx="86" cy="256" r="5" />
        <circle className="osia" cx="150" cy="256" r="5" />
        <rect className="poklad" x="172" y="228" width="296" height="12" />
        <path className="lin" d="M172 240H468" />
        <circle className="kolo" cx="398" cy="258" r="14" />
        <circle className="kolo" cx="426" cy="258" r="14" />
        <circle className="kolo" cx="452" cy="258" r="14" />
        <rect className="ladunek" x="236" y="132" width="150" height="96" rx="20" />
        <ellipse className="lin cienki" cx="311" cy="180" rx="34" ry="32" />
        <path className="wymiar" d="M236 112H386M236 104V120M386 104V120" />
        <text className="etykieta" x="311" y="98" textAnchor="middle">
          dł.
        </text>
        <path className="wymiar" d="M212 132V228M204 132H220M204 228H220" />
        <text className="etykieta" x="196" y="186" textAnchor="end">
          wys.
        </text>
      </svg>
    </figure>
  );
}

// Zdjęcia z taśmy na dole strony: te same, co na podstronach koncepcji.
const WYCENA_ZDJECIA = ['59', '25', '80', '44', '23'];

// Wycena: ciemny nagłówek z rysunkiem, trzy kroki, formularz w karcie i taśma zdjęć.
export function Wycena({ t }: { t: Tresc }) {
  const w = t.wycena;
  return (
    <>
      <section className="wy-top" aria-labelledby="h-wycena">
        <div className="wrap wy-top-in">
          <div>
            <h1 id="h-wycena">{w.tytul}</h1>
            <p className="lead">{w.sub}</p>
          </div>
          <RysunekLadunku opis={w.alt} />
        </div>
      </section>

      <section className="wy-kroki" aria-label={w.dalejTytul}>
        <div className="wrap">
          <ol className="wy-kroki-lista">
            {w.dalej.map(([b, s], i) => (
              <li key={b}>
                <span className="wy-nr" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <b>{b}</b>
                  <p>{s}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="wy-kontakt">
            <span>{w.dalejPytanie}</span>
            <a href={`tel:${TEL}`}>{t.telefon}</a>
            <a href={`mailto:${MAIL}`}>{t.email}</a>
          </div>
        </div>
      </section>

      <section className="pas wy-formularz" aria-labelledby="h-formularz">
        <div className="wrap">
          <div className="naglowek">
            <h2 id="h-formularz">{w.formTytul}</h2>
          </div>
          <div className="wy-karta">
            <FormularzWyceny t={t} />
          </div>
        </div>
      </section>

      <section className="wy-tasma" aria-hidden="true">
        <div className="tasma">
          <div className="tasma-in">
            {[...WYCENA_ZDJECIA, ...WYCENA_ZDJECIA].map((plik, i) => (
              <Obraz key={i} plik={plik} alt="" sizes="(max-width: 760px) 50vw, 20vw" leniwie={false} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
