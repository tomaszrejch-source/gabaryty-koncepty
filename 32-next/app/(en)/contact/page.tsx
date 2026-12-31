import { Kontakt } from '../../../components/strony/Kontakt';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'kontakt');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="kontakt">
      <Kontakt t={t} />
    </Uklad>
  );
}
