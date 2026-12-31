// Podstrona jednego ładunku: zdjęcie z tytułem, co wozimy, cztery fakty w ramce, trzy kroki w ciemnym panelu,
// zdjęcia, pytania i przesuwany rząd pozostałych ładunków.
import type { Tresc, Usluga } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { TEL } from '../../lib/kontakt.ts';
import { Hero, Kafel, Liczby, Lista, ListaPytan, Naglowek, Panel, Podstrony } from '../Czesci';
import { Ikona } from '../Ikona';
import { Karuzela } from '../Karuzela';
import { Obraz } from '../Obraz';

export function StronaLadunku({ t, u }: { t: Tresc; u: Usluga }) {
  const j = t.lang;
  const s = t.ladunekStrona;
  const [glowne, drugie, ...reszta] = u.zdjecia;
  const inne = USLUGI[j].filter((x) => x.klucz !== u.klucz);

  return (
    <>
      <Hero nadtytul={s.nadtytul} tytul={u.h1} lead={u.lead} foto={glowne.plik} fotoAlt={glowne.alt}>
        <div className="hero-przyciski">
          <a className="p p--pelny" href="#numer">
            {t.zostawNumer}
          </a>
          <a className="p p--duch" href={`tel:${TEL}`}>
            <Ikona nazwa="telefon" />
            {t.usluga.pytajTelefon}
          </a>
        </div>
      </Hero>
      <Podstrony t={t} klucz={u.klucz} />

      <section className="blok" aria-labelledby="h-co">
        <div className="w">
          <div className={drugie ? 'dwie dwie--foto' : 'dwie dwie--bez-foto'}>
            <div>
              <Naglowek id="h-co" nadtytul={s.coTytul} tytul={u.nazwa} tekst={u.opis} />
              <Lista pozycje={u.przewozimy} />
              <p className="uwaga">
                <b>{t.usluga.pamietaj}</b>
                {u.pamietaj}
              </p>
            </div>
            {drugie && <Obraz plik={drugie.plik} alt={drugie.alt} sizes="(max-width: 899px) 100vw, 620px" className="foto" />}
          </div>
          <Liczby pary={u.dane.map(([nazwa, wartosc]): [string, string] => [wartosc, nazwa])} etykieta={t.usluga.skrot} slowa />
        </div>
      </section>

      <Panel id="h-kroki" nadtytul={s.jakNadtytul} tytul={s.jakTytul} rzedy={u.kroki} numery />

      {reszta.length > 0 && (
        <section className="blok" aria-labelledby="h-foto">
          <div className="w">
            <Naglowek id="h-foto" nadtytul={s.fotoNadtytul} tytul={s.fotoTytul} />
            <ul className={`zdjecia zdjecia--${Math.min(reszta.length, 4)}`}>
              {reszta.slice(0, 4).map((z) => (
                <li key={z.plik}>
                  <Obraz plik={z.plik} alt={z.alt} sizes="(max-width: 760px) 100vw, 620px" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="blok blok--jasny" aria-labelledby="h-pyt">
        <div className="w">
          <Naglowek id="h-pyt" nadtytul={s.pytaniaNadtytul} tytul={t.usluga.pytania} />
          <ListaPytan lista={u.pytania} />
        </div>
      </section>

      <section className="blok blok--karuzela" aria-labelledby="h-inne">
        <div className="w">
          <Naglowek id="h-inne" nadtytul={s.inneNadtytul} tytul={s.inneTytul} />
        </div>
        <Karuzela etykieta={s.inneNadtytul} poprzednie={t.home.uslugi.poprzednie} nastepne={t.home.uslugi.nastepne}>
          {inne.map((x) => (
            <Kafel key={x.klucz} t={t} u={x} />
          ))}
        </Karuzela>
      </section>
    </>
  );
}
