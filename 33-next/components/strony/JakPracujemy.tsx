// Jak pracujemy: sześć kroków po kolei i lista rzeczy, które warto mieć pod ręką przed rozmową.
import type { Tresc } from '../../lib/tresc.ts';
import { Blok, Kroki, Lista, Tytul } from '../Czesci';

export function JakPracujemy({ t }: { t: Tresc }) {
  const s = t.jakStrona;
  return (
    <>
      <Tytul t={t} klucz="jak" tytul={s.tytul} lead={s.lead} />

      <section className="blok">
        <div className="w">
          <ul className="kierunki">
            {s.plakietki.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <Kroki lista={s.kroki} naglowek="h2" />
        </div>
      </section>

      <Blok id="h-przygotuj" tytul={s.przygotuj.tytul} wstep={s.przygotuj.uwaga} klasa="blok--jasny">
        <Lista pozycje={s.przygotuj.lista} />
        <a className="p p--pelny" href="#numer">
          {t.zostawNumer}
        </a>
      </Blok>
    </>
  );
}
