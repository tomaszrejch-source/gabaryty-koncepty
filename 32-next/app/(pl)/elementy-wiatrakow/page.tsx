import { StronaLadunku } from '../../../components/strony/StronaLadunku';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC, USLUGI } from '../../../lib/tresc.ts';

export const metadata = metaDla('pl', 'wiatraki');

export default function Strona() {
  const t = TRESC.pl;
  const u = USLUGI.pl.find((x) => x.klucz === 'wiatraki')!;
  return (
    <Uklad t={t} klucz="wiatraki">
      <StronaLadunku t={t} u={u} />
    </Uklad>
  );
}
