import { JakPracujemy } from '../../../components/strony/JakPracujemy';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('pl', 'jak');

export default function Strona() {
  const t = TRESC.pl;
  return (
    <Uklad t={t} klucz="jak">
      <JakPracujemy t={t} />
    </Uklad>
  );
}
