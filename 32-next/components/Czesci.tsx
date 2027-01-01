// Wspólne części stron: góra ze zdjęciem i zieloną tablicą, rząd ze zdjęciem, pasek podzakładek, kafle, listy i liczby.
import type { CSSProperties, ReactNode } from 'react';
import type { Tresc, Usluga } from '../lib/tresc.ts';
import { PLIKI, PODSTRONY, type Klucz, type KluczNaczep, type Sekcja } from '../lib/strony.ts';
import type { Rodzina } from '../lib/zestawy.ts';
import { Ikona } from './Ikona';
import { Obraz } from './Obraz';
import { Pasek } from './Pasek';
import { RysunekNaczepy } from './rysunki/Naczepy';

const punkt = (p?: string) => (p ? ({ '--punkt': p } as CSSProperties) : undefined);
// Zdjęcie na górze strony startowej zajmuje całą szerokość okna.
const TLO = '100vw';
// Góra podstrony: zdjęcie na całą szerokość okna.
const TLO_PODSTRONY = '100vw';

// Nazwa podstrony w stopce, na kaflu i w temacie prośby o telefon. Krótka wersja idzie na pasek podzakładek.
export function nazwaPodstrony(t: Tresc, uslugi: Usluga[], k: Klucz, krotko = false): string {
  if (k in t.naczepy) return t.naczepy[k as keyof Tresc['naczepy']].nazwa;
  if (k in t.serwis) return t.serwis[k as keyof Tresc['serwis']].nazwa;
  if (k === 'jak' || k === 'pytania') return t.firmaStrona[k].nazwa;
  if (krotko && k in t.ladunkiKrotko) return t.ladunkiKrotko[k as keyof Tresc['ladunkiKrotko']];
  const u = uslugi.find((x) => x.klucz === k);
  if (!u) throw new Error(`Brak nazwy podstrony ${k}`);
  return u.nazwa;
}

// Góra strony startowej: duże zdjęcie, a na nim zielona tablica z tytułem i przyciskami.
export function Panel({
  foto,
  alt = '',
  punkt: p,
  pierwszy = false,
  children,
}: {
  foto: string;
  alt?: string;
  punkt?: string;
  pierwszy?: boolean; // pierwszy ekran strony: zdjęcie startuje od razu
  children: ReactNode;
}) {
  return (
    <section className={pierwszy ? 'panel panel--start' : 'panel'} style={punkt(p)}>
      <Obraz plik={foto} alt={alt} sizes={TLO} priorytet={pierwszy} className="tlo" />
      <div className="w panel-in">
        <div className="tablica">{children}</div>
      </div>
    </section>
  );
}

// Rząd na stronie startowej: zdjęcie i obok tekst z jednym przyciskiem. Strony zamieniają się co drugi rząd.
export function Rzad({ foto, punkt: p, children }: { foto: string; punkt?: string; children: ReactNode }) {
  return (
    <section className="panel panel--rzad" style={punkt(p)}>
      <div className="w rzad">
        <Obraz plik={foto} alt="" sizes="(max-width: 899px) 100vw, 620px" className="rzad-foto" />
        <div className="rzad-tekst">{children}</div>
      </div>
    </section>
  );
}

// Góra podstrony: zdjęcie i zielona tablica ze ścieżką, tytułem i hasłem. Strony naczep mają zamiast zdjęcia rysunek obok tablicy.
export function Hero({
  t,
  tytul,
  haslo,
  foto,
  punkt: p,
  sekcja,
  obok,
  children,
}: {
  t: Tresc;
  tytul: string;
  haslo: string;
  foto?: string;
  punkt?: string;
  sekcja?: Sekcja; // zakładka, do której należy podstrona; trafia na ścieżkę
  obok?: ReactNode; // rysunek po prawej stronie
  children?: ReactNode;
}) {
  return (
    <section className={foto ? 'hero' : 'hero hero--rysunek'} style={punkt(p)}>
      {foto && <Obraz plik={foto} alt="" sizes={TLO_PODSTRONY} priorytet className="tlo" />}
      <div className="w hero-in">
        <div className="hero-tekst tablica">
          <nav className="okruchy" aria-label={t.sciezka}>
            <a href={PLIKI.home[t.lang]}>{t.start}</a>
            {sekcja && (
              <>
                <Ikona nazwa="dalej" />
                <a href={PLIKI[sekcja][t.lang]}>{t.zakladki[sekcja]}</a>
              </>
            )}
          </nav>
          <h1>{tytul}</h1>
          <p className="hero-haslo">{haslo}</p>
          {children}
        </div>
        {obok && <div className="hero-obok">{obok}</div>}
      </div>
    </section>
  );
}

// Pasek podzakładek: „Przegląd” i podstrony zakładki. Przykleja się pod nagłówkiem.
export function Podzakladki({ t, uslugi, sekcja, klucz }: { t: Tresc; uslugi: Usluga[]; sekcja: Sekcja; klucz: Klucz }) {
  const pozycje: { k: Klucz; nazwa: string }[] = [
    { k: sekcja, nazwa: t.przeglad },
    ...PODSTRONY[sekcja].map((k) => ({ k: k as Klucz, nazwa: nazwaPodstrony(t, uslugi, k, true) })),
  ];
  return (
    <Pasek etykieta={t.podzakladki}>
      {pozycje.map(({ k, nazwa }) => (
        <li key={k}>
          <a href={PLIKI[k][t.lang]} aria-current={k === klucz ? 'page' : undefined}>
            {nazwa}
          </a>
        </li>
      ))}
    </Pasek>
  );
}

export type Kafel = { adres: string; nazwa: string; opis?: string; foto: string; punkt?: string };

// Kafle prowadzące do podstron: zdjęcie u góry, pod nim nazwa, krótki opis i strzałka.
export function Kafle({ pozycje, naglowek: H = 'h3' }: { pozycje: Kafel[]; naglowek?: 'h2' | 'h3' }) {
  const n = pozycje.length;
  // Szerokość kafla zależy od tego, ile ich jest w rzędzie.
  const sizes =
    n <= 2
      ? '(max-width: 760px) 100vw, 590px'
      : n === 5
        ? '(max-width: 1099px) 50vw, 230px'
        : '(max-width: 899px) 50vw, 290px';
  return (
    <div className={`kafle kafle--${n}`}>
      {pozycje.map((x) => (
        <a key={x.adres} className="ladunek bez-tla" href={x.adres} style={punkt(x.punkt)}>
          <Obraz plik={x.foto} alt="" sizes={sizes} />
          <div className="ladunek-opis">
            <div>
              <H>{x.nazwa}</H>
              {x.opis && <p>{x.opis}</p>}
            </div>
            <span className="kolko">
              <Ikona nazwa="strzalka" />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}

// Lista naczep: rysunek, nazwa, jedno zdanie i ładowność. Każdy wiersz prowadzi do strony naczepy.
export function ListaNaczep({ t, klucze, naglowek: H = 'h3' }: { t: Tresc; klucze: readonly KluczNaczep[]; naglowek?: 'h2' | 'h3' }) {
  return (
    <ul className="naczepy">
      {klucze.map((k) => {
        const n = t.naczepy[k];
        return (
          <li key={k}>
            <a className="naczepa bez-tla" href={PLIKI[k][t.lang]}>
              <RysunekNaczepy typ={n.rodziny[0] as Rodzina} />
              <div className="naczepa-opis">
                <H>{n.nazwa}</H>
                <p>{n.haslo}</p>
              </div>
              <b>{n.znak}</b>
              <span className="kolko">
                <Ikona nazwa="strzalka" />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

// Lista z cienkimi liniami między pozycjami.
export function Linie({ tytul, pozycje, naglowek: H = 'h2' }: { tytul: string; pozycje: string[]; naglowek?: 'h2' | 'h3' }) {
  return (
    <div className="linie">
      <H>{tytul}</H>
      <ul>
        {pozycje.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </div>
  );
}

// Pary „nazwa: wartość” jedna pod drugą, rozdzielone cienkimi liniami.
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

// Kroki po kolei: duża cyfra, tytuł i zdanie albo dwa.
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

// Blok treści z nagłówkiem nad cienką linią.
export function Blok({ id, tytul, wstep, children, klasa }: { id: string; tytul: string; wstep?: string; children: ReactNode; klasa?: string }) {
  return (
    <section className={klasa ? `blok ${klasa}` : 'blok'} aria-labelledby={id}>
      <div className="w">
        <div className="blok-nag">
          <h2 id={id}>{tytul}</h2>
          {wstep && <p>{wstep}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
