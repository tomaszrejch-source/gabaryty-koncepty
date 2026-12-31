import { Uslugi } from '../../../components/strony/Uslugi';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'uslugi');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="uslugi">
      <Uslugi t={t} />
    </Uklad>
  );
}
