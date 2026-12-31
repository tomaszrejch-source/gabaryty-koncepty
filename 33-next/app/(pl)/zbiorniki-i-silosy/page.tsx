import { StronaLadunku } from '../../../components/strony/StronaLadunku';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC, USLUGI } from '../../../lib/tresc.ts';

export const metadata = metaDla('pl', 'zbiorniki');

export default function Strona() {
  const t = TRESC.pl;
  const u = USLUGI.pl.find((x) => x.klucz === 'zbiorniki')!;
  return (
    <Uklad t={t} klucz="zbiorniki">
      <StronaLadunku t={t} u={u} />
    </Uklad>
  );
}
