// Jak pracujemy: sześć kroków po kolei i lista rzeczy, które warto mieć pod ręką przed rozmową.
import type { Tresc } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { Blok, Hero, Kroki, Linie, Podzakladki } from '../Czesci';

export function JakPracujemy({ t }: { t: Tresc }) {
  const s = t.jakStrona;
  const f = t.firmaStrona.jak;
  return (
    <>
      <Hero t={t} tytul={s.tytul} haslo={s.lead} foto={f.foto} punkt={f.punkt} sekcja="firma" />
      <Podzakladki t={t} uslugi={USLUGI[t.lang]} sekcja="firma" klucz="jak" />

      <section className="blok">
        <div className="w">
          <ul className="plakietki">
            {s.plakietki.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <Kroki lista={s.kroki} naglowek="h2" />
        </div>
      </section>

      <section className="blok">
        <div className="w dwie">
          <Linie tytul={s.przygotuj.tytul} pozycje={s.przygotuj.lista} />
          <div className="proza proza--obok">
            <p>{s.przygotuj.uwaga}</p>
            <div className="przyciski">
              <a className="p p--pelny" href="#numer">
                {t.zostawNumer}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
