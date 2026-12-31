'use client';

// Konfigurator naczepy: suwaki, rysunek na żywo i wynik. Panel jest sterowany z zewnątrz, więc ten sam działa
// na stronie głównej (KonfiguratorStart) i w pierwszym kroku wyceny (FormularzWyceny).
import { useEffect, useRef, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { dobierz, type Ladunek } from '../lib/dobor.ts';
import { czytaj, doHasha, GRANICE, POLA, wGranicach, type Pole, type Stan } from '../lib/link.ts';
import { liczba } from '../lib/liczby.ts';
import type { Jezyk } from '../lib/strony.ts';
import { TEL, TEL_NAPIS } from '../lib/wycena.ts';
import { RysunekZestawu } from './rysunki/Zestaw';
import type { Ksztalt } from './rysunki/Ladunki';
import { Fakty, nazwaNaczepy, type SlownikDoboru } from './Fakty';

// Kolejność jak w listaPrzykladow w tekstach.
const KSZTALTY_PRZYKLADOW: Ksztalt[] = ['koparka', 'ciagnik', 'kombajn', 'dom', 'zbiornik'];

export function przyklad(t: SlownikDoboru, i: number): Stan {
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

export function PanelKonfiguratora({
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

// Konfigurator na stronie głównej: wynik prowadzi do wyceny z tymi samymi wymiarami.
export function KonfiguratorStart({ t, adresWyceny, zadzwon }: { t: SlownikDoboru; adresWyceny: string; zadzwon: string }) {
  const [stan, setStan] = useState<Stan>(() => przyklad(t, 0));
  const poza = dobierz(stan).poza;
  return (
    <PanelKonfiguratora t={t} stan={stan} zmien={setStan}>
      <div className="konf-koniec">
        {poza ? (
          <a className="p p--zolty" href={`tel:${TEL}`}>
            {zadzwon} {TEL_NAPIS}
          </a>
        ) : (
          <a className="p p--zolty" href={adresWyceny + doHasha(stan)}>
            {t.konfigurator.wycen}
          </a>
        )}
        <p>{t.konfigurator.wstepnie}</p>
      </div>
    </PanelKonfiguratora>
  );
}
