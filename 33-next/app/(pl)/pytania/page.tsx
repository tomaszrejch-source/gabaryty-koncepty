import { Pytania } from '../../../components/strony/Pytania';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('pl', 'pytania');

export default function Strona() {
  const t = TRESC.pl;
  return (
    <Uklad t={t} klucz="pytania">
      <Pytania t={t} />
    </Uklad>
  );
}
