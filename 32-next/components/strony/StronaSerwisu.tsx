// Podstrona zakładki Serwis: krótki opis i listy. Zezwolenia mają jeszcze pięć kategorii, a Pilotaż progi dla pilotów.
import type { Tresc } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { KLUCZE_SERWISU, PLIKI, type KluczSerwisu } from '../../lib/strony.ts';
import { Blok, Dane, Hero, Kafle, Linie, Podzakladki } from '../Czesci';

const ZRODLO = 'https://www.gov.pl/web/infrastruktura/przejazdy-pojazdow-nienormatywnych';

export function StronaSerwisu({ t, klucz }: { t: Tresc; klucz: KluczSerwisu }) {
  const j = t.lang;
  const s = t.serwis[klucz];
  const k = t.kategorie;
  const pary = (progi: string[]) => t.piloci.nazwy.map((nazwa, i): [string, string] => [nazwa, progi[i]]);

  return (
    <>
      <Hero t={t} tytul={s.tytul} haslo={s.haslo} foto={s.foto} punkt={s.punkt} sekcja="serwis" />
      <Podzakladki t={t} uslugi={USLUGI[j]} sekcja="serwis" klucz={klucz} />

      <section className="blok">
        <div className={s.listy.length ? 'w dwie' : 'w'}>
          <div className="proza">
            {s.akapity.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {klucz === 'doradztwo' && <p className="proza-uwaga">{t.jakStrona.przygotuj.uwaga}</p>}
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

      {klucz === 'zezwolenia' && (
        <Blok id="h-kategorie" tytul={k.tytul} wstep={k.sub}>
          <ol className="kategorie">
            {k.lista.map((x) => (
              <li key={x.nr}>
                <i aria-hidden="true">{x.nr}</i>
                <div>
                  <h3>{x.tytul}</h3>
                  <p>{x.opis}</p>
                </div>
                <Dane
                  pary={[
                    [k.etykiety.drogi, x.drogi],
                    [k.etykiety.wydaje, x.wydaje],
                  ]}
                />
              </li>
            ))}
          </ol>
          <p className="zrodlo">
            {k.zrodlo}{' '}
            <a href={ZRODLO} target="_blank" rel="noopener">
              {k.zrodloNazwa}
            </a>
          </p>
        </Blok>
      )}

      {klucz === 'pilotaz' && (
        <Blok id="h-piloci" tytul={t.pilociTytul} wstep={t.kategorieUwaga}>
          <div className="piloci">
            {(['jeden', 'dwa'] as const).map((ile) => (
              <div key={ile}>
                <h3>{t.piloci[ile].tytul}</h3>
                <p>{t.piloci[ile].opis}</p>
                <Dane pary={pary(ile === 'jeden' ? t.piloci.progi1 : t.piloci.progi2)} />
              </div>
            ))}
          </div>
        </Blok>
      )}

      <Blok id="h-inne" tytul={t.serwisInne}>
        <Kafle
          pozycje={KLUCZE_SERWISU.filter((x) => x !== klucz).map((x) => ({
            adres: PLIKI[x][j],
            nazwa: t.serwis[x].nazwa,
            foto: t.serwis[x].foto,
            punkt: t.serwis[x].punkt,
          }))}
        />
      </Blok>
    </>
  );
}
