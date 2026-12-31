import { Firma } from '../../../components/strony/Firma';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'firma');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="firma">
      <Firma t={t} />
    </Uklad>
  );
}
