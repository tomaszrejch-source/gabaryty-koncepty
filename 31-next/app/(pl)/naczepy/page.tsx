import { Naczepy } from '../../../components/strony/Naczepy';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('pl', 'naczepy');

export default function Strona() {
  const t = TRESC.pl;
  return (
    <Uklad t={t} klucz="naczepy">
      <Naczepy t={t} />
    </Uklad>
  );
}
