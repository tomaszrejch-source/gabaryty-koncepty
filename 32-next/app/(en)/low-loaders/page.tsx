import { StronaNaczep } from '../../../components/strony/StronaNaczep';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'niskopodwozia');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="niskopodwozia">
      <StronaNaczep t={t} klucz="niskopodwozia" />
    </Uklad>
  );
}
