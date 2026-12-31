// O firmie: kim jesteśmy, cztery liczby, ciemny panel z sześcioma filarami, formalności i kierunki.
import type { Tresc } from '../../lib/tresc.ts';
import { PLIKI } from '../../lib/strony.ts';
import { Hero, Liczby, Naglowek, Panel, Podstrony, Stos } from '../Czesci';
import { Ikona } from '../Ikona';
import { Obraz } from '../Obraz';

export function Firma({ t }: { t: Tresc }) {
  const f = t.firmaStrona;
  const j = t.lang;
  return (
    <>
      <Hero nadtytul={f.nadtytul} tytul={f.tytul} lead={f.lead} foto={f.foto} fotoAlt={f.fotoAlt} />
      <Podstrony t={t} klucz="firma" />

      <section className="blok" aria-labelledby="h-firma">
        <div className="w">
          <Naglowek id="h-firma" nadtytul={f.firma.nadtytul} tytul={f.firma.tytul} />
          <div className="dwie dwie--foto">
            <div className="proza">
              <p className="nadtytul">{f.firma.podNadtytul}</p>
              <h3>{f.firma.podTytul}</h3>
              {f.firma.akapity.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Obraz plik={f.firma.foto} alt={f.firma.fotoAlt} sizes="(max-width: 899px) 100vw, 620px" className="foto" />
          </div>
          <Liczby pary={t.liczby.lista.map((x): [string, string] => [x.liczba, x.opis])} etykieta={t.liczby.tytul} />
        </div>
      </section>

      <Panel id="h-filary" nadtytul={f.filary.nadtytul} tytul={f.filary.tytul} tekst={f.filary.tekst} rzedy={f.filary.rzedy} dwie />

      <section className="blok" aria-labelledby="h-formalnosci">
        <div className="w dwie dwie--stos">
          <div>
            <Naglowek id="h-formalnosci" nadtytul={f.formalnosci.nadtytul} tytul={f.formalnosci.tytul} tekst={f.formalnosci.tekst} />
            <a className="p p--pelny" href={PLIKI.zezwolenia[j]}>
              {f.formalnosci.przycisk}
              <Ikona nazwa="strzalkaSkos" />
            </a>
          </div>
          <Stos lista={f.formalnosci.lista} />
        </div>
      </section>

      <section className="blok blok--jasny" aria-labelledby="h-kierunki">
        <div className="w">
          <Naglowek id="h-kierunki" nadtytul={f.kierunki.nadtytul} tytul={f.kierunki.tytul} tekst={f.kierunki.tekst} />
          <ul className="plakietki">
            {t.liczby.kierunki.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
