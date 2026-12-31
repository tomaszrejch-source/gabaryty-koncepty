// Pytania i odpowiedzi w czterech tematach. Temat wybiera się w zakładkach, odpowiedzi są od razu widoczne, bez rozwijania.
import type { Tresc } from '../../lib/tresc.ts';
import { Hero, ListaPytan, Naglowek, Podstrony } from '../Czesci';
import { Zakladki } from '../Zakladki';

export function Pytania({ t }: { t: Tresc }) {
  const s = t.pytaniaStrona;
  const n = t.pytaniaNaglowek;
  return (
    <>
      <Hero nadtytul={n.nadtytul} tytul={n.tytul} lead={s.lead} foto={n.foto} fotoAlt={n.fotoAlt} />
      <Podstrony t={t} klucz="pytania" />

      <section className="blok blok--jasny" aria-labelledby="h-tematy">
        <div className="w">
          <Naglowek id="h-tematy" nadtytul={n.sekcjaNadtytul} tytul={n.sekcjaTytul} />
          <Zakladki etykieta={n.zakladki} nazwy={s.grupy.map((g, i) => ({ id: `temat-${i + 1}`, nazwa: g.nazwa }))}>
            {s.grupy.map((g) => (
              <ListaPytan key={g.nazwa} lista={g.lista} />
            ))}
          </Zakladki>
          <p className="dopisek">
            {n.brak}{' '}
            <a className="tekstowy" href="#numer">
              {t.zostawNumer}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
