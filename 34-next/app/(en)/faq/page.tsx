import { Pytania } from '../../../components/strony/Pytania';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'pytania');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="pytania">
      <Pytania t={t} />
    </Uklad>
  );
}
