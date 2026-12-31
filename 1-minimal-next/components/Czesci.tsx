// Wspólne kawałki stron: nagłówki podstron, kafle usług i żółty pas z wyceną. Tylko komponenty serwerowe.
import type { ReactNode } from 'react';
import type { Tresc } from '../lib/typy';
import { PLIKI } from '../lib/strony';
import { USLUGI } from '../lib/uslugi';
import { Obraz } from './Obraz';
import { TEL } from '../lib/wycena';

// Nagłówek podstrony: zdjęcie na całą szerokość, tytuł i opis. Okruszki są opcjonalne.
export function PhStrony({
  t,
  tytul,
  sub,
  plik,
  alt,
  okruch,
  children,
}: {
  t: Tresc;
  tytul: string;
  sub: string;
  plik: string;
  alt: string;
  okruch?: { tekst: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="ph">
      <Obraz className="ph-tlo" plik={plik} alt={alt} sizes="(max-width: 760px) 60vw, 100vw" priorytet />
      <div className="ph-in wrap">
        {okruch && (
          <nav aria-label={t.wspolne.okruch}>
            <ol className="okruch">
              {okruch.map((o, i) => (
                <li key={i}>
                  {o.href ? <a href={o.href}>{o.tekst}</a> : <span aria-current="page">{o.tekst}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1>{tytul}</h1>
        <p className="lead">{sub}</p>
        {children}
      </div>
    </section>
  );
}

// Nagłówek bez zdjęcia: granatowy pas z tytułem.
export function PhProsty({ tytul, sub }: { tytul: string; sub: string }) {
  return (
    <section className="ph-prosty">
      <div className="wrap">
        <h1>{tytul}</h1>
        <p className="lead">{sub}</p>
      </div>
    </section>
  );
}

// Osiem kafli z rodzajami ładunków: na stronie głównej i w indeksie usług.
export function Kafle({ t }: { t: Tresc }) {
  const jezyk = t.lang;
  return (
    <div className="kafle">
      {USLUGI[jezyk].map((u) => (
        <a className="kafel" key={u.klucz} href={PLIKI[u.klucz][jezyk]}>
          <div className="foto">
            <Obraz plik={u.kafelFoto} alt={u.kafelAlt} sizes="(max-width: 760px) 50vw, 25vw" />
            <h3>{u.nazwa}</h3>
          </div>
          <p>{u.kafel}</p>
          <span className="wiecej">{t.wspolne.zobaczWiecej}</span>
        </a>
      ))}
    </div>
  );
}

// Żółty pas z wezwaniem do wyceny i numerem telefonu. Jest na każdej podstronie oprócz samej wyceny.
export function Cta({ t }: { t: Tresc }) {
  return (
    <section className="cta" aria-labelledby="h-cta">
      <div className="wrap cta-in">
        <div>
          <h2 id="h-cta">{t.wspolne.cta.tytul}</h2>
          <p>{t.wspolne.cta.tekst}</p>
        </div>
        <div className="przyciski">
          <a className="przycisk ciemny" href={PLIKI.wycena[t.lang]}>
            {t.wspolne.przyciskWycena}
          </a>
          <a className="przycisk kontur-ciemny" href={`tel:${TEL}`}>
            {t.telefon}
          </a>
        </div>
      </div>
    </section>
  );
}
