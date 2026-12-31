import type { ReactNode } from 'react';
import { Korzen } from '../../components/Korzen';
import '../../styles/wszystko.css';

export default function KorzenStrony({ children }: { children: ReactNode }) {
  return <Korzen jezyk="en">{children}</Korzen>;
}
