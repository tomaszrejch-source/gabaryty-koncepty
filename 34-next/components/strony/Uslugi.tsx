// Usługi: osiem ładunków na kartach ze zdjęciem i to, co robimy przy każdym przewozie.
import type { Tresc } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { PLIKI } from '../../lib/strony.ts';
import { Hero, Karta, Naglowek, Podstrony, Stos } from '../Czesci';
import { Ikona } from '../Ikona';

export function Uslugi({ t }: { t: Tresc }) {
  const j = t.lang;
  const s = t.uslugiStrona;
  return (
    <>
      <Hero nadtytul={s.nadtytul} tytul={s.tytul} lead={s.lead} foto={s.foto} fotoAlt={s.fotoAlt} />
      <Podstrony t={t} klucz="uslugi" />

      <section className="blok blok--jasny" aria-labelledby="h-ladunki">
        <div className="w">
          <Naglowek id="h-ladunki" nadtytul={s.lista.nadtytul} tytul={s.lista.tytul} />
          <ul className="karty karty--cztery">
            {USLUGI[j].map((u) => (
              <li key={u.klucz}>
                <Karta href={PLIKI[u.klucz][j]} foto={u.zdjecia[0].plik} tytul={u.nazwa} opis={u.opis} wiecej={t.wiecej} sizes="(max-width: 700px) 100vw, (max-width: 1099px) 50vw, 300px" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="blok" aria-labelledby="h-wkazdym">
        <div className="w dwie dwie--stos">
          <div>
            <Naglowek id="h-wkazdym" nadtytul={s.wKazdym.nadtytul} tytul={s.wKazdym.tytul} tekst={s.wKazdym.tekst} />
            <a className="p p--pelny" href={PLIKI.zezwolenia[j]}>
              {s.wKazdym.przycisk}
              <Ikona nazwa="strzalkaSkos" />
            </a>
          </div>
          <Stos lista={s.wKazdym.lista} />
        </div>
      </section>
    </>
  );
}
