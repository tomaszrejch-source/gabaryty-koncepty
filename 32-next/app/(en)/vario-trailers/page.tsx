import { StronaNaczep } from '../../../components/strony/StronaNaczep';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'vario');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="vario">
      <StronaNaczep t={t} klucz="vario" />
    </Uklad>
  );
}
