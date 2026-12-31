// Galeria: wszystkie zdjęcia ze stron ładunków w jednej siatce, z wyborem rodzaju ładunku i powiększaniem.
import type { Tresc } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { PLIKI } from '../../lib/strony.ts';
import { obraz } from '../../lib/zdjecia';
import { Tytul } from '../Czesci';
import { Galeria } from '../Galeria';

export function GaleriaStrona({ t }: { t: Tresc }) {
  const j = t.lang;
  const g = t.galeriaStrona;
  const uslugi = USLUGI[j];
  return (
    <>
      <Tytul t={t} klucz="galeria" tytul={g.tytul} lead={g.lead} />
      <section className="blok">
        <div className="w">
          <Galeria
            zdjecia={uslugi.flatMap((u) => u.zdjecia.map((z) => ({ ...obraz(z.plik), alt: z.alt, grupa: u.klucz })))}
            grupy={uslugi.map((u) => ({ klucz: u.klucz, nazwa: u.nazwa, adres: PLIKI[u.klucz][j] }))}
            napisy={g}
          />
        </div>
      </section>
    </>
  );
}
