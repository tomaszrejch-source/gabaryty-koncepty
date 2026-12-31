import { JakPracujemy } from '../../../components/strony/JakPracujemy';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'jak');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="jak">
      <JakPracujemy t={t} />
    </Uklad>
  );
}
