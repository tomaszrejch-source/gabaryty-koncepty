// Usługi: osiem ładunków na kartach, to, co jest w każdym przewozie, i wejście do zezwoleń.
import type { Tresc } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { PLIKI } from '../../lib/strony.ts';
import { Blok, KartaLadunku, Lista, Tytul } from '../Czesci';
import { Ikona } from '../Ikona';

export function Uslugi({ t }: { t: Tresc }) {
  const j = t.lang;
  const s = t.uslugiStrona;
  return (
    <>
      <Tytul t={t} klucz="uslugi" tytul={s.tytul} lead={s.lead} />

      <Blok id="h-ladunki" tytul={s.ladunkiTytul}>
        <div className="ladunki ladunki--jasne">
          {USLUGI[j].map((u) => (
            <KartaLadunku key={u.klucz} t={t} u={u} />
          ))}
        </div>
      </Blok>

      <Blok id="h-wkazdym" tytul={s.wKazdymTytul} klasa="blok--jasny">
        <Lista pozycje={s.wKazdym} />
        <a className="odsylacz" href={PLIKI.zezwolenia[j]}>
          <span>
            <b>{s.zezwolenia.tytul}</b>
            {s.zezwolenia.tekst}
          </span>
          <Ikona nazwa="strzalka" />
        </a>
      </Blok>
    </>
  );
}
