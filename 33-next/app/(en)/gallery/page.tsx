import { GaleriaStrona } from '../../../components/strony/GaleriaStrona';
import { Uklad } from '../../../components/Uklad';
import { metaDla } from '../../../lib/meta.ts';
import { TRESC } from '../../../lib/tresc.ts';

export const metadata = metaDla('en', 'galeria');

export default function Strona() {
  const t = TRESC.en;
  return (
    <Uklad t={t} klucz="galeria">
      <GaleriaStrona t={t} />
    </Uklad>
  );
}
