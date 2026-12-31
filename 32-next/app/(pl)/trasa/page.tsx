import { StronaSerwisu } from '../../../components/strony/StronaSerwisu';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('pl', 'trasa');

export default function Strona() {
  const t = TRESC.pl;
  return (
    <Uklad t={t} klucz="trasa">
      <StronaSerwisu t={t} klucz="trasa" />
    </Uklad>
  );
}
