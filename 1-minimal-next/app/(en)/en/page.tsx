import type { Metadata } from 'next';
import Strona from '../../../components/Strona';
import { BAZA } from '../../../lib/konfig';
import { EN } from '../../../lib/tresc';

export const metadata: Metadata = {
  title: EN.tytulStrony,
  description: EN.opisStrony,
};

export default function StronaEn() {
  return <Strona t={EN} baza={BAZA} />;
}
