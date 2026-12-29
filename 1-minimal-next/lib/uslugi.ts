// Usługi (rodzaje ładunków) w obu językach: osiem pozycji w tej samej kolejności.
import type { Jezyk } from './strony';
import type { Usluga } from './typy';
import { USLUGI_PL } from './uslugi-pl';
import { USLUGI_EN } from './uslugi-en';

export const USLUGI: Record<Jezyk, Usluga[]> = {
  pl: USLUGI_PL,
  en: USLUGI_EN,
};
