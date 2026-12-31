// Podstrona jednego ładunku: zdjęcie, „W skrócie”, co wozimy, kolejne zdjęcia, kroki, pytania, naczepy i inne ładunki.
import type { Tresc, Usluga } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { KLUCZE_NACZEP, PLIKI } from '../../lib/strony.ts';
import { TEL } from '../../lib/kontakt.ts';
import { Blok, Dane, Hero, Kafle, Kroki, Linie, ListaNaczep, ListaPytan, Podzakladki } from '../Czesci';
import { Ikona } from '../Ikona';
import { Obraz } from '../Obraz';

export function StronaLadunku({ t, u }: { t: Tresc; u: Usluga }) {
  const j = t.lang;
  const uslugi = USLUGI[j];
  const [glowne, ...reszta] = u.zdjecia;
  const naczepy = KLUCZE_NACZEP.filter((k) => (t.naczepy[k].ladunki as string[]).includes(u.klucz));
  const i = uslugi.findIndex((x) => x.klucz === u.klucz);
  const inne = [1, 2, 3, 4].map((k) => uslugi[(i + k) % uslugi.length]);

  return (
    <>
      <Hero t={t} tytul={u.h1} haslo={u.lead} foto={glowne.plik} sekcja="ladunki" />
      <Podzakladki t={t} uslugi={uslugi} sekcja="ladunki" klucz={u.klucz} />

      <section className="blok">
        <div className="w dwie">
          <Linie tytul={t.usluga.przewozimy} pozycje={u.przewozimy} />
          <div className="skrot">
            <h2>{t.usluga.skrot}</h2>
            <Dane pary={u.dane} />
            <p className="skrot-uwaga">
              <b>{t.usluga.pamietaj}</b>
              {u.pamietaj}
            </p>
            <div className="przyciski">
              <a className="p p--pelny" href="#numer">
                {t.zostawNumer}
              </a>
              <a className="p p--kontur" href={`tel:${TEL}`}>
                <Ikona nazwa="telefon" />
                {t.usluga.pytajTelefon}
              </a>
            </div>
          </div>
        </div>
      </section>

      {reszta.length > 0 && (
        <Blok id="h-foto" tytul={t.ladunekStrona.foto}>
          <ul className={`zdjecia zdjecia--${reszta.length}`}>
            {reszta.map((z, nr) => (
              <li key={z.plik}>
                {/* na telefonie pierwsze zdjęcie jest na całą szerokość, pozostałe po dwa w rzędzie */}
                <Obraz plik={z.plik} alt={z.alt} sizes={`(max-width: 760px) ${nr ? 50 : 100}vw, (max-width: 1099px) 50vw, 600px`} />
              </li>
            ))}
          </ul>
        </Blok>
      )}

      <Blok id="h-kroki" tytul={t.usluga.kroki}>
        <Kroki lista={u.kroki} />
      </Blok>

      <Blok id="h-pyt" tytul={t.usluga.pytania}>
        <ListaPytan lista={u.pytania} />
      </Blok>

      {naczepy.length > 0 && (
        <Blok id="h-naczepy" tytul={t.ladunekStrona.naczepa}>
          <ListaNaczep t={t} klucze={naczepy} />
        </Blok>
      )}

      <Blok id="h-inne" tytul={t.usluga.inne}>
        <Kafle pozycje={inne.map((x) => ({ adres: PLIKI[x.klucz][j], nazwa: x.nazwa, foto: x.zdjecia[0].plik }))} />
      </Blok>
    </>
  );
}
