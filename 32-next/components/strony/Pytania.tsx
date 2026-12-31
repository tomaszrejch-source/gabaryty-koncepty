// Pytania i odpowiedzi w czterech grupach. Wszystko jest od razu widoczne, bez rozwijania.
import type { Tresc } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { Hero, ListaPytan, Podzakladki } from '../Czesci';

export function Pytania({ t }: { t: Tresc }) {
  const s = t.pytaniaStrona;
  const f = t.firmaStrona.pytania;
  return (
    <>
      <Hero t={t} tytul={s.tytul} haslo={s.lead} foto={f.foto} punkt={f.punkt} sekcja="firma" />
      <Podzakladki t={t} uslugi={USLUGI[t.lang]} sekcja="firma" klucz="pytania" />

      {s.grupy.map((g, i) => (
        <section key={g.nazwa} className="blok" aria-labelledby={`h-grupa-${i + 1}`}>
          <div className="w grupa">
            <h2 id={`h-grupa-${i + 1}`}>{g.nazwa}</h2>
            <ListaPytan lista={g.lista} />
          </div>
        </section>
      ))}
    </>
  );
}
