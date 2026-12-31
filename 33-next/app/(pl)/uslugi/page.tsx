import { Uslugi } from '../../../components/strony/Uslugi';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('pl', 'uslugi');

export default function Strona() {
  const t = TRESC.pl;
  return (
    <Uklad t={t} klucz="uslugi">
      <Uslugi t={t} />
    </Uklad>
  );
}
