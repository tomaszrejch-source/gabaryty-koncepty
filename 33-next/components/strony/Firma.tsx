// O firmie: kim jesteśmy, na czym się opieramy, liczby i kierunki.
import type { Tresc } from '../../lib/tresc.ts';
import { Blok, Liczby, Tytul } from '../Czesci';
import { Ikona } from '../Ikona';
import { Obraz } from '../Obraz';

export function Firma({ t }: { t: Tresc }) {
  const f = t.firmaStrona;
  return (
    <>
      <Tytul t={t} klucz="firma" tytul={f.tytul} lead={f.lead} />

      <section className="blok">
        <div className="w dwie">
          <div className="proza">
            {f.akapity.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Obraz plik={f.foto} alt={f.fotoAlt} sizes="(max-width: 899px) 100vw, 560px" className="foto" priorytet />
        </div>
      </section>

      <Blok id="h-wartosci" tytul={f.wartosciTytul} klasa="blok--jasny">
        <ul className="wartosci">
          {f.wartosci.map((w) => (
            <li key={w.tytul}>
              <span className="znak">
                <Ikona nazwa={w.ikona} />
              </span>
              <h3>{w.tytul}</h3>
              <p>{w.opis}</p>
            </li>
          ))}
        </ul>
      </Blok>

      <Blok id="h-liczby" tytul={f.liczbyTytul}>
        <Liczby t={t} />
      </Blok>

      <Blok id="h-kierunki" tytul={f.kierunkiTytul} klasa="blok--jasny">
        <ul className="kierunki">
          {t.liczby.kierunki.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
      </Blok>
    </>
  );
}
