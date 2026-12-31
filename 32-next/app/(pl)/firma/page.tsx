import { Przeglad } from '../../../components/strony/Przeglad';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('pl', 'firma');

export default function Strona() {
  const t = TRESC.pl;
  return (
    <Uklad t={t} klucz="firma">
      <Przeglad t={t} sekcja="firma" />
    </Uklad>
  );
}
