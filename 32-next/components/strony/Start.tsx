// Strona startowa: zdjęcie z zieloną tablicą, cztery rzędy prowadzące do zakładek i firma w liczbach.
import type { Tresc } from '../../lib/tresc.ts';
import { PLIKI } from '../../lib/strony.ts';
import { TEL, TEL_NAPIS } from '../../lib/kontakt.ts';
import { Blok, Liczby, Panel, Rzad } from '../Czesci';
import { Ikona } from '../Ikona';

export function Start({ t }: { t: Tresc }) {
  const j = t.lang;
  return (
    <>
      <Panel foto={t.home.foto} alt={t.home.alt} punkt={t.home.punkt} pierwszy>
        <h1>{t.home.h1}</h1>
        <p>{t.home.lead}</p>
        <div className="przyciski">
          <a className="p p--pelny" href={PLIKI.wycena[j]}>
            {t.wycena.przycisk}
          </a>
          <a className="p p--kontur" href={`tel:${TEL}`}>
            <Ikona nazwa="telefon" />
            {TEL_NAPIS}
          </a>
        </div>
      </Panel>
      {t.home.panele.map((p) => (
        <Rzad key={p.sekcja} foto={p.foto} punkt={p.punkt}>
          <h2>{p.tytul}</h2>
          <p>{p.tekst}</p>
          <a className="p p--strzalka" href={PLIKI[p.sekcja][j]}>
            {p.przycisk}
            <Ikona nazwa="strzalka" />
          </a>
        </Rzad>
      ))}
      <Blok id="h-liczby" tytul={t.liczby.tytul} klasa="blok--zielony">
        <Liczby t={t} />
      </Blok>
    </>
  );
}
