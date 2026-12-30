// Podstrony zakładek: realizacje, tabor, zezwolenia, pytania, wycena i kontakt.
import type { Tresc } from '../lib/typy';
import { PLIKI } from '../lib/strony';
import { zdjecie } from '../lib/konfig';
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
                <img src={zdjecie(z.plik)} alt={z.alt} loading="lazy" />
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
            <img src={zdjecie(z.zdjecie2)} alt={z.alt2} loading="lazy" />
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

export function Wycena({ t }: { t: Tresc }) {
  const w = t.wycena;
  return (
    <>
      <PhStrony t={t} tytul={w.tytul} sub={w.sub} plik={w.zdjecie} alt={w.alt} />
      <section className="pas" aria-labelledby="h-formularz">
        <div className="wrap">
          <div className="naglowek">
            <h2 id="h-formularz">{w.formTytul}</h2>
            <p className="sub">{w.formSub}</p>
          </div>
          <div className="w-uklad">
            <FormularzWyceny t={t} />
            <aside className="w-bok">
              <h3>{w.dalejTytul}</h3>
              <ol>
                {w.dalej.map(([b, s]) => (
                  <li key={b}>
                    <div>
                      <b>{b}</b>
                      <span>{s}</span>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="w-dalej">{w.dalejPytanie}</p>
              <a className="w-tel" href={`tel:${TEL}`}>
                {t.telefon}
              </a>
              <a className="w-mail" href={`mailto:${MAIL}`}>
                {t.email}
              </a>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
