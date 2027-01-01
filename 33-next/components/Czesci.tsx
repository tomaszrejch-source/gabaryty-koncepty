// Wspólne części stron: tytuł strony ze ścieżką, karty ładunków, listy, pary danych, kroki, pytania i liczby.
import type { ReactNode } from 'react';
import type { Tresc, Usluga } from '../lib/tresc.ts';
import { PLIKI, zakladkaDla, type Klucz } from '../lib/strony.ts';
import { Ikona } from './Ikona';
import { Obraz } from './Obraz';

// Nazwa strony w stopce, na pasku podzakładek i w temacie prośby o telefon.
export function nazwaStrony(t: Tresc, uslugi: Usluga[], k: Klucz): string {
  if (k === 'firma') return t.firmaStrona.nazwa;
  if (k === 'jak') return t.jakStrona.tytul;
  if (k === 'pytania') return t.pytaniaStrona.tytul;
  if (k === 'zezwolenia') return t.zezwoleniaStrona.tytul;
  if (k === 'home') return t.start;
  if (k === 'wycena') return t.wycenaStrona.tytul;
  if (k === 'flota' || k === 'uslugi' || k === 'galeria' || k === 'kontakt') return t.zakladki[k];
  const u = uslugi.find((x) => x.klucz === k);
  if (!u) throw new Error(`Brak nazwy strony ${k}`);
  return u.nazwa;
}

// Góra podstrony: ścieżka, tytuł i jedno zdanie wstępu.
export function Tytul({ t, klucz, tytul, lead }: { t: Tresc; klucz: Klucz; tytul: string; lead: string }) {
  const z = zakladkaDla(klucz);
  return (
    <div className="tytul">
      <div className="w">
        <nav className="okruchy" aria-label={t.sciezka}>
          <a href={PLIKI.home[t.lang]}>{t.start}</a>
          {z && z !== klucz && (
            <>
              <Ikona nazwa="dalej" />
              <a href={PLIKI[z][t.lang]}>{t.zakladki[z]}</a>
            </>
          )}
        </nav>
        <h1>{tytul}</h1>
        <p>{lead}</p>
      </div>
    </div>
  );
}

// Karta ładunku: tytuł, jedno zdanie i zdjęcie z czerwoną plakietką „Więcej”.
// Na telefonie karty stoją po dwie w rzędzie i zdjęcie ma około 170 px, więc wystarcza najmniejszy plik (480 px).
export function KartaLadunku({ t, u, naglowek: H = 'h3', sizes = '(max-width: 600px) 36vw, (max-width: 1099px) 50vw, 290px' }: { t: Tresc; u: Usluga; naglowek?: 'h2' | 'h3'; sizes?: string }) {
  return (
    <a className="ladunek bez-tla" href={PLIKI[u.klucz][t.lang]}>
      <div className="ladunek-opis">
        <H>{u.nazwa}</H>
        <p>{u.opis}</p>
      </div>
      <div className="ladunek-foto">
        <Obraz plik={u.zdjecia[0].plik} alt="" sizes={sizes} />
        <span className="kolko">{t.wiecej}</span>
      </div>
    </a>
  );
}

// Blok treści z nagłówkiem.
export function Blok({ id, tytul, wstep, klasa, kotwica, children }: { id: string; tytul: string; wstep?: string; klasa?: string; kotwica?: string; children: ReactNode }) {
  return (
    <section id={kotwica} className={klasa ? `blok ${klasa}` : 'blok'} aria-labelledby={id}>
      <div className="w">
        <h2 id={id}>{tytul}</h2>
        {wstep && <p className="blok-wstep">{wstep}</p>}
        {children}
      </div>
    </section>
  );
}

// Lista z czerwonymi znacznikami.
export function Lista({ pozycje }: { pozycje: string[] }) {
  return (
    <ul className="lista">
      {pozycje.map((x) => (
        <li key={x}>{x}</li>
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

// Kroki po kolei: numer w czerwonym polu, tytuł i zdanie albo dwa.
export function Kroki({ lista, naglowek: H = 'h3' }: { lista: { tytul: string; opis: string }[]; naglowek?: 'h2' | 'h3' }) {
  return (
    <ol className="kroki">
      {lista.map((k, nr) => (
        <li key={k.tytul}>
          <i aria-hidden="true">{nr + 1}</i>
          <H>{k.tytul}</H>
          <p>{k.opis}</p>
        </li>
      ))}
    </ol>
  );
}

// Pytania z odpowiedziami, wszystkie od razu widoczne.
export function ListaPytan({ lista, naglowek: H = 'h3' }: { lista: { p: string; o: string }[]; naglowek?: 'h2' | 'h3' }) {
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

// Cztery liczby o firmie.
export function Liczby({ t }: { t: Tresc }) {
  return (
    <dl className="liczby">
      {t.liczby.lista.map((x) => (
        <div key={x.liczba}>
          <dt>{x.liczba}</dt>
          <dd>{x.opis}</dd>
        </div>
      ))}
    </dl>
  );
}
