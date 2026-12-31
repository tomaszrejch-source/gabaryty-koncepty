import { Wycena } from '../../../components/strony/Wycena';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'wycena');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="wycena">
      <Wycena t={t} />
    </Uklad>
  );
}
