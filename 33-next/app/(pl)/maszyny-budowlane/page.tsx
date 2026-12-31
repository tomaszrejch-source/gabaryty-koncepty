import { StronaLadunku } from '../../../components/strony/StronaLadunku';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC, USLUGI } from '../../../lib/tresc.ts';

export const metadata = metaDla('pl', 'budowlane');

export default function Strona() {
  const t = TRESC.pl;
  const u = USLUGI.pl.find((x) => x.klucz === 'budowlane')!;
  return (
    <Uklad t={t} klucz="budowlane">
      <StronaLadunku t={t} u={u} />
    </Uklad>
  );
}
