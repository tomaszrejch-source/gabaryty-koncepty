// Ikony liniowe: lucide-react (licencja ISC) i cztery własne, których tam nie ma: kierownica, naczepa, pilot, most.
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  FileCheck,
  Globe,
  Link2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Navigation,
  Phone,
  Plus,
  Route,
  ShieldCheck,
  TriangleAlert,
  X,
} from 'lucide-react';
import type { ReactNode } from 'react';

const LUCIDE = {
  strzalka: ArrowRight,
  strzalkaLewa: ArrowLeft,
  strzalkaSkos: ArrowUpRight,
  kalendarz: CalendarDays,
  ptaszek: Check,
  wstecz: ChevronLeft,
  dalej: ChevronRight,
  dokument: FileCheck,
  swiat: Globe,
  mail: Mail,
  pinezka: MapPin,
  menu: Menu,
  rozmowa: MessageCircle,
  minus: Minus,
  kierunek: Navigation,
  telefon: Phone,
  plus: Plus,
  trasa: Route,
  tarcza: ShieldCheck,
  lancuch: Link2,
  uwaga: TriangleAlert,
  zamknij: X,
};

const WLASNE: Record<string, ReactNode> = {
  kierownica: (
    <>
      <circle cx="12" cy="12" r="9.2" />
      <circle cx="12" cy="12" r="2.4" />
      <path d="M3.1 10.4c2.6-.8 4.8-.5 6.6.8M20.9 10.4c-2.6-.8-4.8-.5-6.6.8M12 14.4v6.7" />
    </>
  ),
  naczepa: (
    <>
      <path d="M1.6 7.4h5.2l3 6.4h12.6" />
      <circle cx="12.4" cy="17.2" r="1.9" />
      <circle cx="16.8" cy="17.2" r="1.9" />
      <circle cx="21" cy="17.2" r="1.9" />
      <path d="M12.6 10V6.6h8V10" />
    </>
  ),
  pilot: (
    <>
      <path d="M4.6 17.4H3.2a1.4 1.4 0 0 1-1.4-1.4V9.4A1.4 1.4 0 0 1 3.2 8h9.6c1 0 1.8.4 2.4 1.2l2.4 3 3.2 1c.8.3 1.4 1 1.4 1.9V16a1.4 1.4 0 0 1-1.4 1.4h-1M9.4 17.4h5.2" />
      <circle cx="7" cy="17.4" r="2.3" />
      <circle cx="17" cy="17.4" r="2.3" />
      <path d="M7.4 8V5.8h3.4V8M9.1 3V2.4M5.6 4l-.5-.5M12.6 4l.5-.5" />
    </>
  ),
  most: <path d="M1.6 17.4h20.8M4.4 20V6M19.6 20V6M4.4 7.4c3.8 6 11.4 6 15.2 0M8.4 11.6v5.8M12 12.2v5.2M15.6 11.6v5.8" />,
};

export type NazwaIkony = keyof typeof LUCIDE | 'kierownica' | 'naczepa' | 'pilot' | 'most';

export function Ikona({ nazwa }: { nazwa: NazwaIkony | string }) {
  const L = LUCIDE[nazwa as keyof typeof LUCIDE];
  if (L) return <L className="ikona" aria-hidden="true" focusable="false" />;
  return (
    <svg
      className="ikona"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {WLASNE[nazwa]}
    </svg>
  );
}
