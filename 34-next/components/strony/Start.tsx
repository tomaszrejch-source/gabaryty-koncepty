// Strona startowa: duże zdjęcie z hasłem, cztery liczby, przesuwany rząd ładunków, ciemny panel „Jak pracujemy”
// i trzy karty prowadzące do floty, zezwoleń i pytań.
import type { Tresc } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { PLIKI } from '../../lib/strony.ts';
import { Hero, Kafel, Karta, Liczby, Naglowek, Panel } from '../Czesci';
import { Ikona } from '../Ikona';
import { Karuzela } from '../Karuzela';

export function Start({ t }: { t: Tresc }) {
  const j = t.lang;
  const h = t.home;
  return (
    <>
      <Hero duzy nadtytul={h.nadtytul} tytul={h.tytul} lead={h.lead} foto={h.foto} fotoAlt={h.fotoAlt}>
        <div className="hero-przyciski">
          <a className="p p--pelny" href={PLIKI.wycena[j]}>
            {t.wycena.przycisk}
          </a>
          <a className="p p--duch" href={PLIKI.uslugi[j]}>
            {h.drugi}
            <Ikona nazwa="strzalka" />
          </a>
        </div>
      </Hero>

      <section className="blok blok--liczby" aria-label={t.liczby.tytul}>
        <div className="w">
          <Liczby pary={t.liczby.lista.map((x): [string, string] => [x.liczba, x.opis])} />
        </div>
      </section>

      <section className="blok blok--karuzela" aria-labelledby="h-uslugi">
        <div className="w naglowek-z-przyciskiem">
          <Naglowek id="h-uslugi" nadtytul={h.uslugi.nadtytul} tytul={h.uslugi.tytul} tekst={h.uslugi.tekst} />
          <a className="p p--pelny" href={PLIKI.uslugi[j]}>
            {h.uslugi.przycisk}
            <Ikona nazwa="strzalkaSkos" />
          </a>
        </div>
        <Karuzela etykieta={h.uslugi.karuzela} poprzednie={h.uslugi.poprzednie} nastepne={h.uslugi.nastepne}>
          {USLUGI[j].map((u) => (
            <Kafel key={u.klucz} t={t} u={u} />
          ))}
        </Karuzela>
      </section>

      <Panel id="h-jak" nadtytul={h.jak.nadtytul} tytul={h.jak.tytul} tekst={h.jak.tekst} rzedy={h.jak.rzedy}>
        <a className="p p--pelny" href={PLIKI.jak[j]}>
          {h.jak.przycisk}
        </a>
      </Panel>

      <section className="blok blok--jasny" aria-labelledby="h-wiecej">
        <div className="w">
          <Naglowek id="h-wiecej" nadtytul={h.wiecej.nadtytul} tytul={h.wiecej.tytul} />
          <ul className="karty karty--trzy">
            {h.wiecej.karty.map((k) => (
              <li key={k.klucz}>
                <Karta href={PLIKI[k.klucz][j]} foto={k.foto} tytul={k.tytul} opis={k.opis} wiecej={t.wiecej} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
