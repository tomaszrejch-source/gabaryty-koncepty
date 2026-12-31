import { StronaLadunku } from '../../../components/strony/StronaLadunku';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC, USLUGI } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'zbiorniki');

export default function Strona() {
  const t = TRESC.en;
  const u = USLUGI.en.find((x) => x.klucz === 'zbiorniki')!;
  return (
    <Uklad t={t} klucz="zbiorniki">
      <StronaLadunku t={t} u={u} />
    </Uklad>
  );
}
