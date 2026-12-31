// Wynik konfiguratora słowami: naczepa, wysokość na drodze, zezwolenie i pilot.
// Używa go konfigurator (na żywo) i podstrony ładunków (przykład policzony przy budowaniu strony).
import type { Dobor } from '../lib/dobor.ts';
import type { Tresc } from '../lib/tresc.ts';
import { liczba, wstaw, zakres } from '../lib/liczby.ts';
import { Ikona } from './Ikona';

export type SlownikDoboru = Pick<Tresc, 'lang' | 'konfigurator' | 'rodziny' | 'zestawy'>;

export function nazwaNaczepy(d: Dobor, t: SlownikDoboru): { nazwa: string; opis: string } {
  const k = t.konfigurator;
  if (d.poza) return { nazwa: k.pozaTytul, opis: k.pozaOpis };
  if (!d.rodzina) return { nazwa: k.osobno, opis: k.osobnoOpis };
  if (d.zestaw) {
    return {
      nazwa: t.zestawy[d.zestaw.id],
      opis: `${wstaw(k.udzwig, { t: d.zestaw.ton })}, ${wstaw(k.pokladOd, { m: zakres(d.zestaw.poklad, t.lang) })}`,
    };
  }
  const r = t.rodziny[d.rodzina];
  return { nazwa: r.nazwa, opis: r.dane.join(', ') };
}

export function Fakty({ d, t }: { d: Dobor; t: SlownikDoboru }) {
  const k = t.konfigurator;
  const wysoko = d.wysokosc > 4.5;
  return (
    <dl className="fakty">
      <div className={wysoko ? 'fakt fakt--uwaga' : 'fakt'}>
        <Ikona nazwa="most" />
        <dt>{k.naDrodze}</dt>
        <dd>
          <b>{liczba(d.wysokosc, t.lang)} m</b>
          <span>{wysoko ? k.wiaduktNie : k.wiaduktTak}</span>
        </dd>
      </div>
      <div className="fakt">
        <Ikona nazwa="dokument" />
        <dt>{k.zezwolenie}</dt>
        <dd>
          <b>{k.zezwolenia[d.zezwolenie]}</b>
          {d.zezwolenie !== 'brak' && <span>{k.zalatwimy}</span>}
        </dd>
      </div>
      <div className="fakt">
        <Ikona nazwa="pilot" />
        <dt>{k.pilot}</dt>
        <dd>
          <b>{k.piloci[d.pilot]}</b>
        </dd>
      </div>
    </dl>
  );
}
