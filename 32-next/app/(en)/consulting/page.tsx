import { StronaSerwisu } from '../../../components/strony/StronaSerwisu';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'doradztwo');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="doradztwo">
      <StronaSerwisu t={t} klucz="doradztwo" />
    </Uklad>
  );
}
