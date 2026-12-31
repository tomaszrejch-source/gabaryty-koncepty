import { Przeglad } from '../../../components/strony/Przeglad';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'transport');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="transport">
      <Przeglad t={t} sekcja="transport" />
    </Uklad>
  );
}
