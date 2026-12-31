// Małe wspólne części stron: baner podstrony, nagłówek sekcji, karta ładunku, karta naczepy, karta pytania.
import type { ReactNode } from 'react';
import type { Tresc, Usluga } from '../lib/tresc.ts';
import { PLIKI } from '../lib/strony.ts';
import type { Rodzina } from '../lib/zestawy.ts';
import { Ikona } from './Ikona';
import { Obraz } from './Obraz';
import { RysunekNaczepy } from './rysunki/Naczepy';

export function Baner({
  t,
  tytul,
  lead,
  foto,
  punkt = '50% 50%',
  rodzic,
  children,
}: {
  t: Tresc;
  tytul: string;
  lead: string;
  foto: string;
  punkt?: string;
  rodzic?: { nazwa: string; adres: string };
  children?: ReactNode;
}) {
  return (
    <section className="baner" style={{ '--punkt': punkt } as React.CSSProperties}>
      {/* pod ciemną zasłoną na telefonie wystarcza mniejszy plik */}
      <Obraz plik={foto} alt="" sizes="(max-width: 760px) 60vw, 100vw" priorytet className="baner-zdjecie" />
      <div className="w baner-in">
        <nav className="okruchy" aria-label={t.sciezka}>
          <a href={PLIKI.home[t.lang]}>{t.start}</a>
          {rodzic && (
            <>
              <Ikona nazwa="dalej" />
              <a href={rodzic.adres}>{rodzic.nazwa}</a>
            </>
          )}
        </nav>
        <h1>{tytul}</h1>
        <p className="baner-lead">{lead}</p>
        {children}
      </div>
    </section>
  );
}

export function Nag({ znacznik, tytul, tekst, srodek = false, id }: { znacznik?: string; tytul: string; tekst?: string; srodek?: boolean; id?: string }) {
  return (
    <div className={srodek ? 'nag nag--srodek' : 'nag'}>
      {znacznik && <p className="znacznik">{znacznik}</p>}
      <h2 id={id}>{tytul}</h2>
      {tekst && <p>{tekst}</p>}
    </div>
  );
}

export function KartaLadunku({ t, u, sizes, naglowek: H = 'h3' }: { t: Tresc; u: Usluga; sizes: string; naglowek?: 'h2' | 'h3' }) {
  const z = u.zdjecia[0];
  return (
    <a className="ladunek bez-tla" href={PLIKI[u.klucz][t.lang]}>
      <div className="ladunek-zdjecie">
        <Obraz plik={z.plik} alt={z.alt} sizes={sizes} />
      </div>
      <div className="ladunek-opis">
        <H>{u.nazwa}</H>
        <p>{u.opis}</p>
      </div>
      <div className="kolko">
        <Ikona nazwa="strzalka" />
      </div>
    </a>
  );
}

// Na stronie głównej karta prowadzi do tej samej naczepy w zakładce Naczepy.
export function KartaNaczepy({ t, typ, link = false }: { t: Tresc; typ: Rodzina; link?: boolean }) {
  const r = t.rodziny[typ];
  const Rama = link ? 'a' : 'article';
  return (
    <Rama {...(link ? { className: 'naczepa bez-tla', href: `${PLIKI.naczepy[t.lang]}#${typ}` } : { className: 'naczepa', id: typ })}>
      <div className="naczepa-rysunek">
        <RysunekNaczepy typ={typ} />
      </div>
      <div className="naczepa-opis">
        <div className="naczepa-nag">
          <h3>{r.nazwa}</h3>
          <b>{r.plakietka}</b>
        </div>
        <p>{r.opis}</p>
        <ul>
          {r.dane.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </div>
    </Rama>
  );
}

export function KartaPytania({ p, o }: { p: string; o: string }) {
  return (
    <article className="pytanie">
      <h3>{p}</h3>
      <p>{o}</p>
    </article>
  );
}

export function Ptaszki({ lista, className = '' }: { lista: string[]; className?: string }) {
  return (
    <ul className={`ptaszki ${className}`.trim()}>
      {lista.map((x) => (
        <li key={x}>
          <span className="ptaszek">
            <Ikona nazwa="ptaszek" />
          </span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

// Pasek, który prowadzi do konfiguratora na stronie głównej.
export function Zacheta({ tytul, tekst, przycisk, adres }: { tytul: string; tekst: string; przycisk: string; adres: string }) {
  return (
    <div className="zacheta">
      <div>
        <h2>{tytul}</h2>
        <p>{tekst}</p>
      </div>
      <a className="p p--zolty" href={adres}>
        {przycisk}
      </a>
    </div>
  );
}
