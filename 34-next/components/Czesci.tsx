// Wspólne części stron: góra strony ze zdjęciem, pasek stron w zakładce, nagłówek sekcji, liczby, ciemny panel,
// stos kart z ikoną, karty ze zdjęciem i kafle ładunków.
import type { ReactNode } from 'react';
import type { Tresc, Usluga } from '../lib/tresc.ts';
import { USLUGI } from '../lib/tresc.ts';
import { PLIKI, rodzenstwo, type Klucz } from '../lib/strony.ts';
import { Ikona } from './Ikona';
import { Obraz } from './Obraz';
import { Przewijany } from './Przewijany';

type Rzad = { ikona: string; tytul: string; opis: string };

// Nazwa strony na pasku pod górą strony, w stopce i w temacie prośby o telefon.
export function nazwaStrony(t: Tresc, uslugi: Usluga[], k: Klucz): string {
  if (k === 'firma') return t.firmaStrona.nazwa;
  if (k === 'jak') return t.jakStrona.tytul;
  if (k === 'pytania') return t.pytaniaStrona.tytul;
  if (k === 'zezwolenia') return t.zezwoleniaStrona.nazwa;
  if (k === 'wycena') return t.wycena.nazwa;
  if (k === 'home' || k === 'flota' || k === 'uslugi' || k === 'kontakt') return t.zakladki[k];
  const u = uslugi.find((x) => x.klucz === k);
  if (!u) throw new Error(`Brak nazwy strony ${k}`);
  return u.nazwa;
}

// Nagłówek w dwóch częściach: druga jest niebieska.
export function Akcent({ tytul }: { tytul: string | [string, string] }) {
  if (typeof tytul === 'string') return <>{tytul}</>;
  // Krótkie słowo na końcu pierwszej części („to, co”) trzyma się niebieskiej części, żeby nie zostało samo na końcu wiersza.
  const lacznik = /(^|\s)\S{1,2}$/.test(tytul[0]) ? '\u00a0' : ' ';
  return (
    <>
      {tytul[0]}
      {lacznik}
      <span className="akcent">{tytul[1]}</span>
    </>
  );
}

// Góra strony: ciemne tło, zdjęcie (albo sam granat), mały napis, tytuł i jedno zdanie. Nagłówek z menu leży na niej.
export function Hero({
  nadtytul,
  tytul,
  lead,
  foto,
  fotoAlt = '',
  duzy = false,
  children,
}: {
  nadtytul: string;
  tytul: string | [string, string];
  lead?: string;
  foto?: string;
  fotoAlt?: string;
  duzy?: boolean;
  children?: ReactNode;
}) {
  const klasy = ['hero', duzy && 'hero--duzy', !foto && 'hero--gladki'].filter(Boolean).join(' ');
  return (
    <section className={klasy}>
      {foto && <Obraz plik={foto} alt={fotoAlt} sizes="(max-width: 760px) 80vw, 100vw" className="hero-foto" priorytet />}
      <div className="w hero-in">
        <p className="nadtytul">{nadtytul}</p>
        <h1>
          <Akcent tytul={tytul} />
        </h1>
        {lead && <p className="hero-lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}

// Pasek stron w tej samej zakładce (trzy strony o firmie albo usługi z ośmioma ładunkami). Na telefonie przesuwa się palcem.
export function Podstrony({ t, klucz }: { t: Tresc; klucz: Klucz }) {
  const strony = rodzenstwo(klucz);
  if (strony.length === 0) return null;
  const j = t.lang;
  return (
    <nav className="podstrony" aria-label={t.podstrony}>
      <Przewijany className="w">
        {strony.map((k) => (
          <li key={k}>
            <a href={PLIKI[k][j]} aria-current={k === klucz ? 'page' : undefined}>
              {k === 'uslugi' ? t.uslugiStrona.wszystkie : nazwaStrony(t, USLUGI[j], k)}
            </a>
          </li>
        ))}
      </Przewijany>
    </nav>
  );
}

// Nagłówek sekcji: mały niebieski napis, tytuł z niebieską częścią i zdanie wstępu.
export function Naglowek({ id, nadtytul, tytul, tekst, poziom: H = 'h2' }: { id?: string; nadtytul: string; tytul: string | [string, string]; tekst?: string; poziom?: 'h2' | 'h3' }) {
  return (
    <div className="naglowek-sekcji">
      <p className="nadtytul">{nadtytul}</p>
      <H id={id} className="tytul">
        <Akcent tytul={tytul} />
      </H>
      {tekst && <p className="wstep">{tekst}</p>}
    </div>
  );
}

// Cztery liczby albo cztery krótkie fakty w jednej zaokrąglonej ramce.
export function Liczby({ pary, etykieta, slowa = false }: { pary: [string, string][]; etykieta?: string; slowa?: boolean }) {
  return (
    <dl className={slowa ? 'liczby liczby--slowa' : 'liczby'} aria-label={etykieta}>
      {pary.map(([wartosc, opis]) => (
        <div key={opis}>
          <dt>{opis}</dt>
          <dd>{wartosc}</dd>
        </div>
      ))}
    </dl>
  );
}

// Ciemny zaokrąglony panel: z lewej duży napis wersalikami, z prawej rzędy z ikoną albo numerem.
export function Panel({
  id,
  nadtytul,
  tytul,
  tekst,
  rzedy,
  numery = false,
  dwie = false,
  children,
}: {
  id: string;
  nadtytul: string;
  tytul: [string, string, string];
  tekst?: string;
  rzedy: Rzad[] | { tytul: string; opis: string }[];
  numery?: boolean; // kolejne kroki: numer zamiast ikony
  dwie?: boolean; // sześć rzędów w dwóch kolumnach
  children?: ReactNode; // przycisk pod tekstem
}) {
  const Lista = numery ? 'ol' : 'ul';
  return (
    <section className="blok" aria-labelledby={id}>
      <div className="w">
        <div className="panel">
          <div className="panel-lewa">
            <p className="nadtytul">{nadtytul}</p>
            <h2 id={id} className="panel-tytul">
              {tytul[0]} <span className="akcent">{tytul[1]}</span> {tytul[2]}
            </h2>
            {tekst && <p className="panel-tekst">{tekst}</p>}
            {children}
          </div>
          <Lista className={dwie ? 'panel-rzedy panel-rzedy--dwie' : 'panel-rzedy'}>
            {rzedy.map((r, nr) => (
              <li key={r.tytul}>
                <span className="znak" aria-hidden="true">
                  {numery || !('ikona' in r) ? nr + 1 : <Ikona nazwa={r.ikona} />}
                </span>
                <h3>{r.tytul}</h3>
                <p>{r.opis}</p>
              </li>
            ))}
          </Lista>
        </div>
      </div>
    </section>
  );
}

// Stos kart: ikona w niebieskim kwadracie, tytuł i jedno zdanie.
export function Stos({ lista }: { lista: Rzad[] }) {
  return (
    <ul className="stos">
      {lista.map((x) => (
        <li key={x.tytul}>
          <span className="znak" aria-hidden="true">
            <Ikona nazwa={x.ikona} />
          </span>
          <div>
            <h3>{x.tytul}</h3>
            <p>{x.opis}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

// Karta ze zdjęciem: zdjęcie z zaokrąglonymi rogami, tytuł, zdanie i „Więcej”. Cała karta jest linkiem.
export function Karta({ href, foto, tytul, opis, wiecej, poziom: H = 'h3', sizes = '(max-width: 700px) 100vw, (max-width: 1099px) 50vw, 400px' }: { href: string; foto: string; tytul: string; opis: string; wiecej: string; poziom?: 'h2' | 'h3'; sizes?: string }) {
  return (
    <a className="karta bez-tla" href={href}>
      <div className="karta-foto">
        <Obraz plik={foto} alt="" sizes={sizes} />
      </div>
      <div className="karta-opis">
        <H>{tytul}</H>
        <p>{opis}</p>
        <span className="karta-wiecej">
          {wiecej}
          <Ikona nazwa="strzalka" />
        </span>
      </div>
    </a>
  );
}

// Wysoki kafel ładunku do przesuwanego rzędu: zdjęcie na całej karcie i nazwa na dole.
export function Kafel({ t, u }: { t: Tresc; u: Usluga }) {
  return (
    <a className="kafel bez-tla" href={PLIKI[u.klucz][t.lang]}>
      <Obraz plik={u.zdjecia[0].plik} alt="" sizes="(max-width: 600px) 70vw, 300px" />
      <span className="kafel-nazwa">
        {u.nazwa}
        <Ikona nazwa="strzalka" />
      </span>
    </a>
  );
}

// Lista z niebieskimi ptaszkami.
export function Lista({ pozycje }: { pozycje: string[] }) {
  return (
    <ul className="lista">
      {pozycje.map((x) => (
        <li key={x}>
          <Ikona nazwa="ptaszek" />
          {x}
        </li>
      ))}
    </ul>
  );
}

// Pary „nazwa: wartość” jedna pod drugą.
export function Dane({ pary }: { pary: [string, string][] }) {
  return (
    <dl className="dane">
      {pary.map(([a, b]) => (
        <div key={a}>
          <dt>{a}</dt>
          <dd>{b}</dd>
        </div>
      ))}
    </dl>
  );
}

// Pytania z odpowiedziami na kartach, wszystkie od razu widoczne.
export function ListaPytan({ lista, poziom: H = 'h3' }: { lista: { p: string; o: string }[]; poziom?: 'h2' | 'h3' }) {
  return (
    <div className="pytania">
      {lista.map((x) => (
        <div key={x.p}>
          <H>{x.p}</H>
          <p>{x.o}</p>
        </div>
      ))}
    </div>
  );
}
