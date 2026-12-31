import { Przewozimy } from '../../../components/strony/Przewozimy';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'przewozimy');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="przewozimy">
      <Przewozimy t={t} />
    </Uklad>
  );
}
