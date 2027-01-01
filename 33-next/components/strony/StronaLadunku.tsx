// Podstrona jednego ładunku w wersji rozwiniętej. Działy po kolei: ładunki i karta z najważniejszymi danymi, szerokie zdjęcie,
// przebieg przewozu, naczepy, zezwolenie i pilot, zdjęcia, lista do wyceny, pytania, a na końcu pozostałe ładunki.
// Pasek z działami (components/SekcjeLadunku) prowadzi do kotwic: co, jak, naczepy, zezwolenie, zdjecia, do-wyceny, pytania.
import type { Tresc, Usluga } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { PLIKI } from '../../lib/strony.ts';
import { TEL, TEL_NAPIS } from '../../lib/kontakt.ts';
import { Blok, Dane, KartaLadunku, Kroki, Lista, ListaPytan, Tytul } from '../Czesci';
import { Ikona } from '../Ikona';
import { Obraz } from '../Obraz';
import { RysunekNaczepy } from '../rysunki/Naczepy';

export function StronaLadunku({ t, u }: { t: Tresc; u: Usluga }) {
  const j = t.lang;
  const uslugi = USLUGI[j];
  const s = t.ladunekStrona;
  const [glowne, ...reszta] = u.zdjecia;
  const i = uslugi.findIndex((x) => x.klucz === u.klucz);
  const inne = [1, 2, 3, 4].map((k) => uslugi[(i + k) % uslugi.length]);
  const flota = PLIKI.flota[j];
  // Grupa floty, w której leży dana rodzina naczep: tam prowadzi link z karty naczepy.
  const grupa = (r: Usluga['naczepy'][number]) => t.flotaStrona.grupy.find((g) => (g.rodziny as string[]).includes(r))?.id;
  const progi = (lista: string[]) => t.piloci.nazwy.map((nazwa, nr): [string, string] => [nazwa, lista[nr]]);

  return (
    <>
      <Tytul t={t} klucz={u.klucz} tytul={u.h1} lead={u.lead} />

      <section className="blok" id="co" aria-labelledby="h-co">
        <div className="w dwie dwie--skrot">
          <div>
            <h2 id="h-co">{t.usluga.przewozimy}</h2>
            <Lista pozycje={u.przewozimy} />
          </div>
          <aside className="skrot">
            <h2>{t.usluga.skrot}</h2>
            <Dane pary={u.dane} />
            <p className="skrot-uwaga">
              <b>{t.usluga.pamietaj}</b>
              {u.pamietaj}
            </p>
            <a className="p p--pelny" href="#numer">
              {t.zostawNumer}
            </a>
            <a className="p p--kontur" href={`tel:${TEL}`}>
              <Ikona nazwa="telefon" />
              {t.usluga.pytajTelefon}
            </a>
          </aside>
        </div>
      </section>

      <div className="w">
        <Obraz plik={glowne.plik} alt={glowne.alt} sizes="(max-width: 1240px) 100vw, 1200px" className="foto foto--szerokie" priorytet />
      </div>

      <section className="blok" id="jak" aria-labelledby="h-kroki">
        <div className="w">
          <h2 id="h-kroki">{t.usluga.kroki}</h2>
          <Kroki lista={u.kroki} />
        </div>
      </section>

      <section className="blok blok--jasny" id="naczepy" aria-labelledby="h-naczepy">
        <div className="w">
          <h2 id="h-naczepy">{s.naczepyTytul}</h2>
          {u.naczepy.length > 0 ? (
            <ul className="naczepy-ladunku">
              {u.naczepy.map((r) => {
                const x = t.rodziny[r];
                return (
                  <li key={r}>
                    <RysunekNaczepy typ={r} />
                    <div>
                      <h3>{x.nazwa}</h3>
                      <p>{x.opis}</p>
                      <ul className="plakietki-danych">
                        <li>{x.plakietka}</li>
                        {x.dane.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                      <a className="dalej" href={`${flota}#${grupa(r)}`}>
                        {s.wFlocie}
                        <span className="czytnik">: {x.nazwa}</span>
                        <Ikona nazwa="strzalka" />
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="naczepy-osobno">
              <p>
                <b>
                  {u.dane[0][0]}: {u.dane[0][1]}.
                </b>{' '}
                {s.naczepyOsobno}
              </p>
            </div>
          )}
          <a className="p p--kontur" href={flota}>
            {s.flota}
            <Ikona nazwa="strzalka" />
          </a>
        </div>
      </section>

      <section className="blok" id="zezwolenie" aria-labelledby="h-zezwolenie">
        <div className="w dwie dwie--zezwolenie">
          <div>
            <h2 id="h-zezwolenie">{s.zezwolenieTytul}</h2>
            <p className="duzy-akapit">{u.zezwolenie}</p>
            <a className="p p--kontur" href={PLIKI.zezwolenia[j]}>
              {s.zezwolenieWiecej}
              <Ikona nazwa="strzalka" />
            </a>
          </div>
          <div className="progi">
            {(['jeden', 'dwa'] as const).map((ile) => (
              <div key={ile}>
                <h3>{t.piloci[ile].tytul}</h3>
                <p>{t.piloci[ile].opis}</p>
                <Dane pary={progi(ile === 'jeden' ? t.piloci.progi1 : t.piloci.progi2)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {reszta.length > 0 && (
        <section className="blok blok--jasny" id="zdjecia" aria-labelledby="h-foto">
          <div className="w">
            <h2 id="h-foto">{s.foto}</h2>
            <ul className={`zdjecia zdjecia--${reszta.length}`}>
              {reszta.map((z, nr) => (
                <li key={z.plik}>
                  <Obraz plik={z.plik} alt={z.alt} sizes={`(max-width: 760px) ${nr ? 50 : 100}vw, (max-width: 1099px) 50vw, 600px`} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="blok" id="do-wyceny" aria-labelledby="h-do-wyceny">
        <div className="w">
          <div className="do-wyceny">
            <div>
              <h2 id="h-do-wyceny">{s.wycenaTytul}</h2>
              <p>{s.wycenaTekst}</p>
              <Lista pozycje={u.doWyceny} />
            </div>
            <div className="do-wyceny-bok">
              <a className="p p--pelny" href={PLIKI.wycena[j]}>
                {s.wycenaPrzycisk}
              </a>
              <a className="p p--kontur" href="#numer">
                {t.zostawNumer}
              </a>
              <a className="do-wyceny-tel" href={`tel:${TEL}`}>
                <Ikona nazwa="telefon" />
                {TEL_NAPIS}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="blok blok--jasny" id="pytania" aria-labelledby="h-pyt">
        <div className="w">
          <h2 id="h-pyt">{t.usluga.pytania}</h2>
          <ListaPytan lista={u.pytania} />
        </div>
      </section>

      <Blok id="h-inne" tytul={s.inne} klasa="blok--ciemny">
        <div className="ladunki">
          {inne.map((x) => (
            <KartaLadunku key={x.klucz} t={t} u={x} />
          ))}
        </div>
      </Blok>
    </>
  );
}
