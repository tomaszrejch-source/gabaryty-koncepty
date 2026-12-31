import { StronaNaczep } from '../../../components/strony/StronaNaczep';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('pl', 'tiefbetty');

export default function Strona() {
  const t = TRESC.pl;
  return (
    <Uklad t={t} klucz="tiefbetty">
      <StronaNaczep t={t} klucz="tiefbetty" />
    </Uklad>
  );
}
