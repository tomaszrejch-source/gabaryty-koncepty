import type { Metadata } from 'next';
import Strona from '../../components/Strona';
import { BAZA } from '../../lib/konfig';
import { PL } from '../../lib/tresc';

export const metadata: Metadata = {
  title: PL.tytulStrony,
  description: PL.opisStrony,
};

export default function StronaPl() {
  return <Strona t={PL} baza={BAZA} />;
}
