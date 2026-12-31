import { Start, StartPokaz } from '../../components/strony/Start';
import { Uklad } from '../../components/Uklad';
import { metaDla } from '../../lib/meta.ts';
import { TRESC } from '../../lib/tresc.ts';

export const metadata = metaDla('pl', 'home');

export default function Strona() {
  const t = TRESC.pl;
  return (
    <Uklad t={t} klucz="home" start={<StartPokaz t={t} />}>
      <Start t={t} />
    </Uklad>
  );
}
