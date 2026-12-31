// Pytania i odpowiedzi w czterech grupach. Wszystko jest od razu widoczne, bez rozwijania.
import type { Tresc } from '../../lib/tresc.ts';
import { ListaPytan, Tytul } from '../Czesci';

export function Pytania({ t }: { t: Tresc }) {
  const s = t.pytaniaStrona;
  return (
    <>
      <Tytul t={t} klucz="pytania" tytul={s.tytul} lead={s.lead} />
      {s.grupy.map((g, i) => (
        <section key={g.nazwa} className="blok blok--grupa" aria-labelledby={`h-grupa-${i + 1}`}>
          <div className="w">
            <h2 id={`h-grupa-${i + 1}`} className="belka">
              {g.nazwa}
            </h2>
            <ListaPytan lista={g.lista} />
          </div>
        </section>
      ))}
    </>
  );
}
