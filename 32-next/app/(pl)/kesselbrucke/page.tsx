import { StronaNaczep } from '../../../components/strony/StronaNaczep';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('pl', 'kesselbrucke');

export default function Strona() {
  const t = TRESC.pl;
  return (
    <Uklad t={t} klucz="kesselbrucke">
      <StronaNaczep t={t} klucz="kesselbrucke" />
    </Uklad>
  );
}
