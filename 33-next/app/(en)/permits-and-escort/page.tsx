import { Zezwolenia } from '../../../components/strony/Zezwolenia';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'zezwolenia');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="zezwolenia">
      <Zezwolenia t={t} />
    </Uklad>
  );
}
