// Jak pracujemy: sześć kroków po kolei i lista rzeczy, które warto mieć pod ręką przed rozmową.
import type { Tresc } from '../../lib/tresc.ts';
import { Hero, Lista, Naglowek, Podstrony } from '../Czesci';

export function JakPracujemy({ t }: { t: Tresc }) {
  const s = t.jakStrona;
  const n = t.jakNaglowek;
  return (
    <>
      <Hero nadtytul={n.nadtytul} tytul={n.tytul} lead={s.lead} foto={n.foto} fotoAlt={n.fotoAlt} />
      <Podstrony t={t} klucz="jak" />

      <section className="blok" aria-labelledby="h-kroki">
        <div className="w">
          <Naglowek id="h-kroki" nadtytul={n.krokiNadtytul} tytul={n.krokiTytul} />
          <ul className="plakietki">
            {s.plakietki.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <ol className="kroki">
            {s.kroki.map((k, nr) => (
              <li key={k.tytul}>
                <span className="znak" aria-hidden="true">
                  {nr + 1}
                </span>
                <h3>{k.tytul}</h3>
                <p>{k.opis}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="blok blok--jasny" aria-labelledby="h-przygotuj">
        <div className="w dwie dwie--stos">
          <div>
            <Naglowek id="h-przygotuj" nadtytul={n.przygotujNadtytul} tytul={s.przygotuj.tytul} tekst={s.przygotuj.uwaga} />
            <a className="p p--pelny" href="#numer">
              {t.zostawNumer}
            </a>
          </div>
          <div className="biala-karta">
            <Lista pozycje={s.przygotuj.lista} />
          </div>
        </div>
      </section>
    </>
  );
}
