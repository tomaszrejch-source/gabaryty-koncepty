import type { ReactNode } from 'react';
import '../../styles/strona.css';
import '../../styles/strona-tresc.css';
import '../../styles/strona-wycena.css';
import '../../styles/strona-klikanie.css';
import '../../styles/strona-telefon.css';
import { Korzen } from '../../components/Korzen';

export default function KorzenStrony({ children }: { children: ReactNode }) {
  return <Korzen jezyk="en">{children}</Korzen>;
}
