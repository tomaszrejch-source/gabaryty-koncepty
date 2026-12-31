'use client';

// Konfigurator naczepy na stronie głównej: suwaki, rysunek na żywo, wynik i pole na numer.
// Razem z numerem do biura idą wymiary i wynik, więc klient niczego nie przepisuje.
import { useEffect, useRef, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { dobierz, type Ladunek } from '../lib/dobor.ts';
import { czytaj, GRANICE, POLA, wGranicach, zAdresu, type Pole, type Stan } from '../lib/link.ts';
import { liczba } from '../lib/liczby.ts';
import type { Jezyk } from '../lib/strony.ts';
import type { Tresc } from '../lib/tresc.ts';
import { TEL, TEL_NAPIS } from '../lib/kontakt.ts';
import { RysunekZestawu } from './rysunki/Zestaw';
import type { Ksztalt } from './rysunki/Ladunki';
import { Fakty, nazwaNaczepy, type SlownikDoboru } from './Fakty';
import { FormularzTelefonu } from './FormularzTelefonu';
import type { Dane } from './Telefon';

// Kolejność jak w listaPrzykladow w tekstach.
const KSZTALTY_PRZYKLADOW: Ksztalt[] = ['koparka', 'ciagnik', 'kombajn', 'dom', 'zbiornik'];

function przyklad(t: SlownikDoboru, i: number): Stan {
  const { nazwa: _n, ...l } = t.konfigurator.listaPrzykladow[i];
  return { ...l, ksztalt: KSZTALTY_PRZYKLADOW[i] };
}

// Rysunek dochodzi do nowych wymiarów w ćwierć sekundy, zamiast przeskakiwać.
function usePlynnie(cel: Ladunek): Ladunek {
  const [stan, setStan] = useState(cel);
  const teraz = useRef(cel);
  const { dl, szer, wys, masa } = cel;
  useEffect(() => {
    const doCelu = { dl, szer, wys, masa };
    const od = teraz.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      teraz.current = doCelu;
      setStan(doCelu);
      return;
    }
    let id = 0;
    const start = performance.now();
    const krok = (czas: number) => {
      const p = Math.min(1, Math.max(0, (czas - start) / 240));
      const e = 1 - (1 - p) ** 3;
      const x = (a: number, b: number) => a + (b - a) * e;
      teraz.current = p === 1 ? doCelu : { dl: x(od.dl, dl), szer: x(od.szer, szer), wys: x(od.wys, wys), masa: x(od.masa, masa) };
      setStan(teraz.current);
      if (p < 1) id = requestAnimationFrame(krok);
    };
    id = requestAnimationFrame(krok);
    return () => cancelAnimationFrame(id);
  }, [dl, szer, wys, masa]);
  return stan;
}

function Suwak({
  pole,
  nazwa,
  wartosc,
  j,
  mniej,
  wiecej,
  zmien,
}: {
  pole: Pole;
  nazwa: string;
  wartosc: number;
  j: Jezyk;
  mniej: string;
  wiecej: string;
  zmien: (n: number) => void;
}) {
  const g = GRANICE[pole];
  const [tekst, setTekst] = useState<string | null>(null); // to, co ktoś właśnie wpisuje; null pokazuje wartość
  const naSuwaku = Math.min(g.max, wartosc);
  const procent = ((naSuwaku - g.min) / (g.max - g.min)) * 100;

  return (
    <div className="suwak">
      <span className="suwak-nazwa">{nazwa}</span>
      <div className="suwak-liczba">
        <button type="button" aria-label={`${nazwa}: ${mniej}`} disabled={wartosc <= g.min} onClick={() => zmien(wGranicach(pole, wartosc - g.skok))}>
          <Minus className="ikona" aria-hidden="true" />
        </button>
        <label>
          <span className="czytnik">{nazwa}</span>
          <input
            inputMode="decimal"
            autoComplete="off"
            style={{ width: `${Math.max(1, (tekst ?? liczba(wartosc, j)).length)}ch` }}
            value={tekst ?? liczba(wartosc, j)}
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
              setTekst(e.target.value);
              const n = czytaj(e.target.value);
              if (n !== null && n >= g.min && n <= g.najw) zmien(n);
            }}
            onBlur={() => {
              const n = tekst === null ? null : czytaj(tekst);
              if (n !== null) zmien(wGranicach(pole, n));
              setTekst(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                e.currentTarget.blur();
              }
            }}
          />
          <span aria-hidden="true">{g.jedn}</span>
        </label>
        <button type="button" aria-label={`${nazwa}: ${wiecej}`} disabled={wartosc >= g.najw} onClick={() => zmien(wGranicach(pole, wartosc + g.skok))}>
          <Plus className="ikona" aria-hidden="true" />
        </button>
      </div>
      <input
        type="range"
        min={g.min}
        max={g.max}
        step={g.krok}
        value={naSuwaku}
        aria-label={nazwa}
        aria-valuetext={`${liczba(wartosc, j)} ${g.jedn}`}
        style={{ '--p': `${procent}%` } as React.CSSProperties}
        onChange={(e) => zmien(wGranicach(pole, Number(e.target.value)))}
      />
    </div>
  );
}

function PanelKonfiguratora({
  t,
  stan,
  zmien,
  children,
}: {
  t: SlownikDoboru;
  stan: Stan;
  zmien: (s: Stan) => void;
  children?: React.ReactNode;
}) {
  const k = t.konfigurator;
  const d = dobierz(stan);
  const plynnie = usePlynnie(stan);
  const n = nazwaNaczepy(d, t);

  return (
    <div className="konf">
      <div className="konf-gora">
        <div className="konf-rysunek">
          <div className="konf-naczepa" aria-live="polite">
            {!d.poza && d.rodzina && <span>{k.pojedzie}</span>}
            <b>{n.nazwa}</b>
            <span>{n.opis}</span>
          </div>
          <RysunekZestawu
            l={plynnie}
            napisDl={stan.dl}
            d={d}
            ksztalt={stan.ksztalt}
            jezyk={t.lang}
            opis={`${k.rysunek}: ${n.nazwa}`}
          />
        </div>
        <div className="konf-suwaki">
          <div className="przyklady" role="group" aria-label={k.przyklady}>
            <p>{k.przyklady}</p>
            <div>
              {k.listaPrzykladow.map((p, i) => {
                const s = przyklad(t, i);
                const wybrany = s.ksztalt === stan.ksztalt && POLA.every((x) => s[x] === stan[x]);
                return (
                  <button key={p.nazwa} type="button" aria-pressed={wybrany} onClick={() => zmien(s)}>
                    {p.nazwa}
                  </button>
                );
              })}
            </div>
          </div>
          {POLA.map((pole) => (
            <Suwak
              key={pole}
              pole={pole}
              nazwa={k.pola[pole]}
              wartosc={stan[pole]}
              j={t.lang}
              mniej={k.mniej}
              wiecej={k.wiecej}
              zmien={(x) => zmien({ ...stan, [pole]: x })}
            />
          ))}
        </div>
      </div>
      <div className="konf-dol">
        <Fakty d={d} t={t} />
        {children}
      </div>
    </div>
  );
}

// Wynik dla biura, zawsze po polsku.
function dlaBiura(s: Stan, polski: SlownikDoboru, zPrzykladu: boolean): Dane {
  const d = dobierz(s);
  const k = polski.konfigurator;
  const [dlugosc, szerokosc, wysokosc, waga] = POLA.map((x) => liczba(s[x], 'pl'));
  return {
    opis: `Prośba o telefon: ładunek ${dlugosc} × ${szerokosc} × ${wysokosc} m, ${waga} t`,
    dlugosc,
    szerokosc,
    wysokosc,
    waga,
    uwagi: [
      `Konfigurator (wstępnie): ${nazwaNaczepy(d, polski).nazwa}, wysokość na drodze ${liczba(d.wysokosc, 'pl')} m, zezwolenie: ${k.zezwolenia[d.zezwolenie]}, pilot: ${k.piloci[d.pilot]}`,
      zPrzykladu ? 'Uwaga: to wymiary z przykładu, klient ich nie zmienił. Warto dopytać.' : '',
    ]
      .filter(Boolean)
      .join('\n'),
  };
}

export function KonfiguratorStart({ t, polski, f, zadzwon }: { t: SlownikDoboru; polski: SlownikDoboru; f: Tresc['form']; zadzwon: string }) {
  const [stan, setStan] = useState<Stan>(() => przyklad(t, 0));
  const wzory = useRef<Ladunek[]>(t.konfigurator.listaPrzykladow);
  const poza = dobierz(stan).poza;

  // Wymiary przykładu z podstrony ładunku.
  useEffect(() => {
    const z = zAdresu(window.location.search);
    if (!z) return;
    wzory.current = [...wzory.current, z];
    setStan(z);
  }, []);

  return (
    <PanelKonfiguratora t={t} stan={stan} zmien={setStan}>
      <div className="konf-koniec">
        {poza && (
          <a className="p p--zolty" href={`tel:${TEL}`}>
            {zadzwon} {TEL_NAPIS}
          </a>
        )}
        {/* ukryty zamiast usunięty, żeby wpisany numer nie znikał przy przesuwaniu suwaków */}
        <div hidden={poza}>
          <FormularzTelefonu
            j={t.lang}
            f={f}
            etykieta={t.konfigurator.zostaw}
            dodatki={() => dlaBiura(stan, polski, wzory.current.some((w) => POLA.every((x) => w[x] === stan[x])))}
          />
        </div>
        <p className="konf-wstepnie">{t.konfigurator.wstepnie}</p>
      </div>
    </PanelKonfiguratora>
  );
}
