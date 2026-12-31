// Podstrona jednego ładunku: tekst jak w notatce (co wozimy, jak to robimy), obok „W skrócie”, pod spodem szerokie zdjęcie,
// kolejne zdjęcia, pytania i pozostałe ładunki.
import type { Tresc, Usluga } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { TEL } from '../../lib/kontakt.ts';
import { Blok, Dane, KartaLadunku, Kroki, Lista, ListaPytan, Tytul } from '../Czesci';
import { Ikona } from '../Ikona';
import { Obraz } from '../Obraz';

export function StronaLadunku({ t, u }: { t: Tresc; u: Usluga }) {
  const j = t.lang;
  const uslugi = USLUGI[j];
  const [glowne, ...reszta] = u.zdjecia;
  const i = uslugi.findIndex((x) => x.klucz === u.klucz);
  const inne = [1, 2, 3, 4].map((k) => uslugi[(i + k) % uslugi.length]);

  return (
    <>
      <Tytul t={t} klucz={u.klucz} tytul={u.h1} lead={u.lead} />

      <section className="blok">
        <div className="w dwie dwie--skrot">
          <div>
            <h2>{t.usluga.przewozimy}</h2>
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

      <Blok id="h-kroki" tytul={t.usluga.kroki}>
        <Kroki lista={u.kroki} />
      </Blok>

      {reszta.length > 0 && (
        <Blok id="h-foto" tytul={t.ladunekStrona.foto} klasa="blok--jasny">
          <ul className={`zdjecia zdjecia--${reszta.length}`}>
            {reszta.map((z, nr) => (
              <li key={z.plik}>
                <Obraz plik={z.plik} alt={z.alt} sizes={`(max-width: 760px) ${nr ? 50 : 100}vw, (max-width: 1099px) 50vw, 600px`} />
              </li>
            ))}
          </ul>
        </Blok>
      )}

      <Blok id="h-pyt" tytul={t.usluga.pytania}>
        <ListaPytan lista={u.pytania} />
      </Blok>

      <Blok id="h-inne" tytul={t.ladunekStrona.inne} klasa="blok--ciemny">
        <div className="ladunki">
          {inne.map((x) => (
            <KartaLadunku key={x.klucz} t={t} u={x} />
          ))}
        </div>
      </Blok>
    </>
  );
}
