import { StronaNaczep } from '../../../components/strony/StronaNaczep';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('pl', 'standardowe');

export default function Strona() {
  const t = TRESC.pl;
  return (
    <Uklad t={t} klucz="standardowe">
      <StronaNaczep t={t} klucz="standardowe" />
    </Uklad>
  );
}
