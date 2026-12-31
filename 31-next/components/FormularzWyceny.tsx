'use client';

// Wycena w trzech krokach: ładunek (konfigurator), trasa, kontakt. Obowiązkowy jest tylko numer telefonu.
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { Tresc } from '../lib/tresc.ts';
import { dobierz } from '../lib/dobor.ts';
import { zHasha, type Stan } from '../lib/link.ts';
import { liczba, wstaw } from '../lib/liczby.ts';
import { TEL, TEL_NAPIS, wyslij } from '../lib/wycena.ts';
import { nazwaNaczepy, type SlownikDoboru } from './Fakty';
import { PanelKonfiguratora, przyklad } from './Konfigurator';
import { BladWysylki, Dzieki, PoleTelefonu, Pulapka, useTelefon, zrodlo, type Dane } from './Telefon';

export type SlownikWyceny = Pick<Tresc, 'lang' | 'konfigurator' | 'rodziny' | 'zestawy' | 'wycenaStrona' | 'form'>;

const PUSTA_TRASA = { zaladunek: '', rozladunek: '', termin: '', opis: '' };

// Opis wyniku dla biura, zawsze po polsku.
function wynikDlaBiura(s: Stan, polski: SlownikDoboru): string {
  const d = dobierz(s);
  const n = nazwaNaczepy(d, polski);
  const k = polski.konfigurator;
  return `Konfigurator (wstępnie): ${n.nazwa}, wysokość na drodze ${liczba(d.wysokosc, 'pl')} m, zezwolenie: ${k.zezwolenia[d.zezwolenie]}, pilot: ${k.piloci[d.pilot]}`;
}

export function FormularzWyceny({ t, polski }: { t: SlownikWyceny; polski: SlownikDoboru }) {
  const w = t.wycenaStrona;
  const en = t.lang === 'en';
  const id = useId();
  const karta = useRef<HTMLDivElement>(null);
  const [krok, setKrok] = useState(0);
  const [stan, setStan] = useState<Stan>(() => przyklad(t, 0));
  const [znane, setZnane] = useState(true); // false, gdy ktoś pominął wymiary
  const [ruszone, setRuszone] = useState(false); // czy wymiary podał klient, czy to jeszcze przykład
  const [trasa, setTrasa] = useState(PUSTA_TRASA);
  const tel = useTelefon(en);
  const [wysylanie, setWysylanie] = useState(false);
  const [wyslany, setWyslany] = useState<string | null>(null);
  const [blad, setBlad] = useState<Dane | null>(null);

  // Wymiary z konfiguratora na innej stronie.
  useEffect(() => {
    const z = zHasha(window.location.hash);
    if (z) {
      setStan(z);
      setRuszone(true);
    }
  }, []);

  function idz(n: number, zWymiarami = znane) {
    setKrok(n);
    setZnane(zWymiarami);
    requestAnimationFrame(() => {
      const el = karta.current;
      if (!el) return;
      const naglowek = document.querySelector('.naglowek')?.getBoundingClientRect().height ?? 0;
      const gora = el.getBoundingClientRect().top;
      if (gora < naglowek || gora > window.innerHeight * 0.5) window.scrollBy({ top: gora - naglowek - 14, behavior: 'smooth' });
      el.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    });
  }

  async function wyslijFormularz(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (krok < 2) {
      idz(krok + 1, krok === 0 ? true : znane);
      return;
    }
    if (!tel.waliduj()) return;
    const pola = new FormData(e.currentTarget);
    const pole = (n: string) => String(pola.get(n) ?? '').trim();
    const o: Dane = {
      jezyk: t.lang,
      telefon: tel.wartosc,
      www: pole('www'),
      imie: pole('imie'),
      firma: pole('firma'),
      email: pole('email'),
      ...trasa,
      ...(znane && {
        dlugosc: liczba(stan.dl, 'pl'),
        szerokosc: liczba(stan.szer, 'pl'),
        wysokosc: liczba(stan.wys, 'pl'),
        waga: liczba(stan.masa, 'pl'),
      }),
      uwagi: [
        pole('uwagi'),
        znane ? wynikDlaBiura(stan, polski) : 'Klient nie podał wymiarów.',
        znane && !ruszone ? 'Uwaga: klient nie zmienił wymiarów z przykładu (koparka), warto dopytać.' : '',
        zrodlo(),
      ]
        .filter(Boolean)
        .join('\n'),
    };
    setBlad(null);
    setWysylanie(true);
    const ok = await wyslij(o);
    setWysylanie(false);
    if (ok) setWyslany(o.telefon);
    else setBlad(o);
  }

  if (wyslany !== null) {
    return (
      <div className="wycena-karta">
        <Dzieki
          f={t.form}
          telefon={wyslany}
          onJeszcze={() => {
            setWyslany(null);
            setKrok(0);
            setZnane(true);
            setRuszone(false);
            setTrasa(PUSTA_TRASA);
            tel.reset();
          }}
        />
      </div>
    );
  }

  const naczepa = nazwaNaczepy(dobierz(stan), t).nazwa;
  const poleTrasy = (n: keyof typeof PUSTA_TRASA, etykieta: string, podp: string, auto = 'off') => (
    <div className="pole">
      <label htmlFor={`${id}-${n}`}>{etykieta}</label>
      <input
        id={`${id}-${n}`}
        name={n}
        value={trasa[n]}
        placeholder={podp}
        autoComplete={auto}
        onChange={(e) => setTrasa({ ...trasa, [n]: e.target.value })}
      />
    </div>
  );

  return (
    <form id="formularz" className="wycena" onSubmit={wyslijFormularz} noValidate aria-label={w.tytul}>
      <Pulapka f={t.form} />
      <ol className="kroki-pasek">
        {w.kroki.map((nazwa, i) => (
          <li key={nazwa} className={i < krok ? 'zrobiony' : i === krok ? 'teraz' : undefined} aria-current={i === krok ? 'step' : undefined}>
            <button type="button" onClick={() => idz(i)} disabled={i === krok}>
              <i aria-hidden="true">{i < krok ? <Check className="ikona" /> : i + 1}</i>
              {nazwa}
            </button>
          </li>
        ))}
      </ol>

      <div ref={karta} className="wycena-karta">
        {krok > 0 && (
          <Podsumowanie
            tytul={w.podsumowanie}
            zmien={w.zmien}
            wiersze={[
              {
                krok: 0,
                tresc: znane ? (
                  <>
                    <b>{naczepa}</b>
                    <span>
                      {[stan.dl, stan.szer, stan.wys].map((x) => liczba(x, t.lang)).join(' × ')} m, {liczba(stan.masa, t.lang)} t
                    </span>
                  </>
                ) : (
                  <span>{w.brakWymiarow}</span>
                ),
              },
              ...(krok > 1 && (trasa.zaladunek || trasa.rozladunek)
                ? [
                    {
                      krok: 1,
                      tresc: (
                        <>
                          <b className="podsumowanie-trasa">
                            {trasa.zaladunek || '…'} <ArrowRight className="ikona" aria-label={en ? 'to' : 'do'} /> {trasa.rozladunek || '…'}
                          </b>
                          {trasa.termin && <span>{trasa.termin}</span>}
                        </>
                      ),
                    },
                  ]
                : []),
            ]}
            idz={idz}
          />
        )}

        <section hidden={krok !== 0}>
          <Naglowek krok={wstaw(w.krok, { n: 1 })} tytul={w.ladunek.tytul} />
          <PanelKonfiguratora
            t={t}
            stan={stan}
            zmien={(s) => {
              setStan(s);
              setZnane(true);
              setRuszone(true);
            }}
          />
          <div className="wycena-przyciski">
            <button type="button" className="p p--kontur" onClick={() => idz(1, false)}>
              {w.ladunek.pomin}
            </button>
            <button type="button" className="p p--zolty" onClick={() => idz(1, true)}>
              {w.ladunek.dalej}
            </button>
          </div>
        </section>

        <section hidden={krok !== 1}>
          <Naglowek krok={wstaw(w.krok, { n: 2 })} tytul={w.trasa.tytul} />
          <div className="pola">
            {poleTrasy('zaladunek', w.trasa.skad, w.trasa.podp)}
            {poleTrasy('rozladunek', w.trasa.dokad, w.trasa.podp)}
            {poleTrasy('opis', w.trasa.opis, w.trasa.opisPodp)}
            {poleTrasy('termin', w.trasa.termin, w.trasa.terminPodp)}
          </div>
          <div className="wycena-przyciski">
            <button type="button" className="p p--kontur" onClick={() => idz(0)}>
              {w.wstecz}
            </button>
            <button type="button" className="p p--zolty" onClick={() => idz(2)}>
              {w.trasa.dalej}
            </button>
          </div>
        </section>

        <section hidden={krok !== 2}>
          <Naglowek krok={wstaw(w.krok, { n: 3 })} tytul={w.kontakt.tytul} />
          <div className="pola">
            <PoleTelefonu tel={tel} f={t.form} />
            <Pole id={`${id}-email`} name="email" type="email" etykieta={w.kontakt.email} dopisek={w.kontakt.nieobowiazkowo} auto="email" />
            <Pole id={`${id}-imie`} name="imie" etykieta={w.kontakt.imie} dopisek={w.kontakt.nieobowiazkowo} auto="name" />
            <Pole id={`${id}-firma`} name="firma" etykieta={w.kontakt.firma} dopisek={w.kontakt.nieobowiazkowo} auto="organization" />
            <div className="pole pole--cale">
              <label htmlFor={`${id}-uwagi`}>
                {w.kontakt.uwagi} <i>{w.kontakt.nieobowiazkowo}</i>
              </label>
              <textarea id={`${id}-uwagi`} name="uwagi" rows={3} placeholder={w.kontakt.uwagiPodp} />
            </div>
          </div>
          <div className="wycena-przyciski">
            <button type="button" className="p p--kontur" onClick={() => idz(1)}>
              {w.wstecz}
            </button>
            <button type="submit" className="p p--zolty" disabled={wysylanie}>
              {wysylanie ? t.form.wysylam : w.kontakt.wyslij}
            </button>
          </div>
          {blad && <BladWysylki f={t.form} dane={blad} en={en} />}
          <p className="drobne">{w.dane}</p>
        </section>
      </div>

      <p className="wolisz">
        {w.wolisz} <a href={`tel:${TEL}`}>{TEL_NAPIS}</a>
      </p>
    </form>
  );
}

function Naglowek({ krok, tytul }: { krok: string; tytul: string }) {
  return (
    <div className="wycena-nag">
      <p>{krok}</p>
      <h2 tabIndex={-1}>{tytul}</h2>
    </div>
  );
}

function Pole({ id, name, etykieta, dopisek, auto, type = 'text' }: { id: string; name: string; etykieta: string; dopisek: string; auto: string; type?: string }) {
  return (
    <div className="pole">
      <label htmlFor={id}>
        {etykieta} <i>{dopisek}</i>
      </label>
      <input id={id} name={name} type={type} autoComplete={auto} />
    </div>
  );
}

function Podsumowanie({
  tytul,
  zmien,
  wiersze,
  idz,
}: {
  tytul: string;
  zmien: string;
  wiersze: { krok: number; tresc: ReactNode }[];
  idz: (n: number) => void;
}) {
  return (
    <div className="podsumowanie" aria-label={tytul} role="group">
      {wiersze.map((x) => (
        <div key={x.krok}>
          <p>{x.tresc}</p>
          <button type="button" onClick={() => idz(x.krok)}>
            {zmien}
          </button>
        </div>
      ))}
    </div>
  );
}
