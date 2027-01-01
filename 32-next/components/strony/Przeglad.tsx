// Przegląd zakładki głównej: hasło, krótki wstęp, listy i wejścia do podstron. Zakładka Firma ma jeszcze liczby i kierunki.
import type { Tresc, Usluga } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { KLUCZE_NACZEP, PLIKI, PODSTRONY, type Klucz, type Sekcja } from '../../lib/strony.ts';
import { Blok, Hero, Kafle, Liczby, Linie, ListaNaczep, Podzakladki, type Kafel } from '../Czesci';
import { Ikona } from '../Ikona';

function kafel(t: Tresc, uslugi: Usluga[], k: Klucz): Kafel {
  const adres = PLIKI[k][t.lang];
  if (k in t.serwis) {
    const s = t.serwis[k as keyof Tresc['serwis']];
    return { adres, nazwa: s.nazwa, foto: s.foto, punkt: s.punkt };
  }
  if (k === 'jak' || k === 'pytania') {
    const f = t.firmaStrona[k];
    return { adres, nazwa: f.nazwa, opis: k === 'jak' ? t.jakStrona.lead : t.pytaniaStrona.lead, foto: f.foto, punkt: f.punkt };
  }
  const u = uslugi.find((x) => x.klucz === k);
  if (!u) throw new Error(`Brak kafla dla ${k}`);
  return { adres, nazwa: u.nazwa, opis: u.opis, foto: u.zdjecia[0].plik };
}

export function Przeglad({ t, sekcja }: { t: Tresc; sekcja: Sekcja }) {
  const s = t.sekcje[sekcja];
  const uslugi = USLUGI[t.lang];

  return (
    <>
      <Hero t={t} tytul={s.tytul} haslo={s.haslo} foto={s.foto} punkt={s.punkt} />
      <Podzakladki t={t} uslugi={uslugi} sekcja={sekcja} klucz={sekcja} />

      <section className="blok">
        <div className={s.listy.length ? 'w dwie' : 'w'}>
          <div className="proza">
            {s.akapity.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {s.listy.length > 0 && (
            <div className="listy">
              {s.listy.map((l) => (
                <Linie key={l.tytul} {...l} />
              ))}
            </div>
          )}
        </div>
      </section>

      {sekcja === 'firma' && (
        <>
          <Blok id="h-dlaczego" tytul={t.firmaStrona.dlaczegoTytul}>
            <ul className="powody">
              {t.dlaczego.map((d) => (
                <li key={d.tytul}>
                  <Ikona nazwa={d.ikona} />
                  <h3>{d.tytul}</h3>
                  <p>{d.opis}</p>
                </li>
              ))}
            </ul>
          </Blok>
          <Blok id="h-liczby" tytul={t.firmaStrona.liczbyTytul} klasa="blok--zielony">
            <Liczby t={t} />
          </Blok>
          <Blok id="h-kierunki" tytul={t.firmaStrona.kierunkiTytul}>
            <ul className="kierunki">
              {t.liczby.kierunki.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </Blok>
        </>
      )}

      <Blok id="h-kafle" tytul={s.kafle} wstep={sekcja === 'transport' ? t.naczepyWspolne.ciezsze : undefined}>
        {sekcja === 'transport' ? (
          <ListaNaczep t={t} klucze={KLUCZE_NACZEP} />
        ) : (
          <Kafle pozycje={PODSTRONY[sekcja].map((k) => kafel(t, uslugi, k))} />
        )}
      </Blok>
    </>
  );
}
