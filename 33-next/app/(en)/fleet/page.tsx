import { Flota } from '../../../components/strony/Flota';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'flota');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="flota">
      <Flota t={t} />
    </Uklad>
  );
}
