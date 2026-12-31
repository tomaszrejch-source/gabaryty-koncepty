import { StronaSerwisu } from '../../../components/strony/StronaSerwisu';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'zaladunek');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="zaladunek">
      <StronaSerwisu t={t} klucz="zaladunek" />
    </Uklad>
  );
}
