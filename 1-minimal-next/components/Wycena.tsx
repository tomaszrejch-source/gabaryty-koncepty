'use client';

// Blok „Wycena transportu i kontakt”. Jest pod każdą zakładką, więc zawsze widać wycenę i kontakt.
import { useRef, useState, type FormEvent } from 'react';
import type { Tresc } from '../lib/tresc';
import {
  bladTekst,
  formatuj,
  mailto,
  MAIL,
  podpowiedz,
  sprawdzTelefon,
  TEL,
  wyslij,
} from '../lib/wycena';

type Dane = Record<string, string>;

function przewinDoPola(el: HTMLInputElement | null) {
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  window.setTimeout(() => {
    try {
      el.focus({ preventScroll: true });
    } catch {
      el.focus();
    }
  }, 250);
}

// Stan pola telefonu: błąd pokazuje się po wyjściu z pola albo przy wysyłce; podpowiedź w pozostałych przypadkach.
function useTelefon(en: boolean) {
  const ref = useRef<HTMLInputElement>(null);
  const [wartosc, setWartosc] = useState('');
  const [blad, setBlad] = useState('');
  const podp = podpowiedz(wartosc, en);
  return {
    ref,
    wartosc,
    blad,
    podp,
    zmien(v: string) {
      setWartosc(v);
      if (blad) {
        const st = sprawdzTelefon(v);
        setBlad(st.ok ? '' : bladTekst(st, en));
      }
    },
    opusc() {
      const f = formatuj(wartosc);
      setWartosc(f);
      const st = sprawdzTelefon(f);
      setBlad(f && !st.ok ? bladTekst(st, en) : '');
    },
    waliduj(): boolean {
      const st = sprawdzTelefon(wartosc);
      if (st.ok) {
        setBlad('');
        return true;
      }
      setBlad(bladTekst(st, en));
      przewinDoPola(ref.current);
      return false;
    },
    reset() {
      setWartosc('');
      setBlad('');
    },
  };
}

type Telefon = ReturnType<typeof useTelefon>;

function Komunikat({ id, tel }: { id: string; tel: Telefon }) {
  if (tel.blad) {
    return (
      <p id={id} className="w-info w-info--blad" role="alert">
        {tel.blad}
      </p>
    );
  }
  return (
    <p id={id} className={tel.podp.ok ? 'w-info w-info--ok' : 'w-info'} aria-live="polite">
      {tel.podp.tekst}
    </p>
  );
}

function Sukces({
  t,
  telefon,
  onJeszcze,
}: {
  t: Tresc;
  telefon: string;
  onJeszcze: () => void;
}) {
  return (
    <div className="w-dzieki" role="status">
      <b>{t.sukces.tytul}</b>
      <p>
        {t.sukces.tekst} <strong>{telefon}</strong> {t.sukces.tekstKoniec}
      </p>
      <button type="button" className="w-jeszcze" onClick={onJeszcze}>
        {t.sukces.jeszcze}
      </button>
    </div>
  );
}

function Wynik({ t, o, en }: { t: Tresc; o: Dane; en: boolean }) {
  return (
    <p className="w-wynik" role="alert">
      {t.blad.tekst} <a href={mailto(o, en)}>{t.blad.mail}</a> {t.blad.albo}{' '}
      <a href={'tel:' + TEL}>781 654 698</a>.
    </p>
  );
}

function FormularzWyceny({
  t,
  opis,
  onOpis,
}: {
  t: Tresc;
  opis: string;
  onOpis: (v: string) => void;
}) {
  const en = t.lang === 'en';
  const f = t.form;
  const tel = useTelefon(en);
  const [wysylanie, setWysylanie] = useState(false);
  const [wyslanyTel, setWyslanyTel] = useState<string | null>(null);
  const [blad, setBlad] = useState<Dane | null>(null);

  async function wyslijFormularz(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!tel.waliduj()) return;
    const o: Dane = { jezyk: en ? 'en' : 'pl', zrodlo: t.tytulStrony };
    new FormData(e.currentTarget).forEach((v, k) => {
      if (typeof v === 'string' && k !== 'submit') o[k] = v;
    });
    o.telefon = tel.wartosc;
    setBlad(null);
    setWysylanie(true);
    const ok = await wyslij(o);
    setWysylanie(false);
    if (ok) setWyslanyTel(o.telefon);
    else setBlad(o);
  }

  if (wyslanyTel !== null) {
    return (
      <Sukces
        t={t}
        telefon={wyslanyTel}
        onJeszcze={() => {
          setWyslanyTel(null);
          tel.reset();
          onOpis('');
        }}
      />
    );
  }

  return (
    <form className="w-form" onSubmit={wyslijFormularz} noValidate aria-label={f.aria}>
      <label className="w-pulapka" aria-hidden="true">
        {f.pulapka}
        <input name="www" tabIndex={-1} autoComplete="off" />
      </label>

      <fieldset className="w-sekcja">
        <legend>{f.czescLadunek}</legend>
        <p className="w-etykieta">{f.rodzajEtykieta}</p>
        <div className="w-chipy" role="group" aria-label={f.rodzajEtykieta}>
          {f.rodzaje.map((r) => (
            <label className="w-chip" key={r}>
              <input type="radio" name="rodzaj" value={r} />
              <span>{r}</span>
            </label>
          ))}
        </div>
        <div className="w-siatka">
          <label>
            {f.opis}
            <input
              name="opis"
              value={opis}
              onChange={(e) => onOpis(e.target.value)}
              placeholder={f.opisPodp}
            />
          </label>
        </div>
        <div className="w-siatka w-4">
          <label>
            {f.dlugosc}
            <input name="dlugosc" inputMode="decimal" placeholder={f.dlugoscPodp} />
          </label>
          <label>
            {f.szerokosc}
            <input name="szerokosc" inputMode="decimal" placeholder={f.szerokoscPodp} />
          </label>
          <label>
            {f.wysokosc}
            <input name="wysokosc" inputMode="decimal" placeholder={f.wysokoscPodp} />
          </label>
          <label>
            {f.masa}
            <input name="waga" inputMode="decimal" placeholder={f.masaPodp} />
          </label>
        </div>
      </fieldset>

      <fieldset className="w-sekcja">
        <legend>{f.czescTrasa}</legend>
        <div className="w-siatka">
          <label>
            {f.skad}
            <input name="zaladunek" placeholder={f.miejscePodp} />
          </label>
          <label>
            {f.dokad}
            <input name="rozladunek" placeholder={f.miejscePodp} />
          </label>
        </div>
        <label>
          {f.termin}
          <input name="termin" placeholder={f.terminPodp} />
        </label>
      </fieldset>

      <fieldset className="w-sekcja">
        <legend>{f.czescKontakt}</legend>
        <div className="w-siatka">
          <div className="w-pole">
            <label htmlFor="k1-tel">
              {f.telefon} <span className="w-gw">*</span>
            </label>
            <input
              id="k1-tel"
              ref={tel.ref}
              name="telefon"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={tel.wartosc}
              onChange={(e) => tel.zmien(e.target.value)}
              onBlur={tel.opusc}
              placeholder={f.telefonPodp}
              className={tel.blad ? 'zle' : undefined}
              aria-invalid={tel.blad ? true : undefined}
              aria-describedby="k1-tel-info"
            />
            <Komunikat id="k1-tel-info" tel={tel} />
          </div>
          <label>
            {f.email}
            <input name="email" type="email" autoComplete="email" placeholder={f.emailPodp} />
          </label>
        </div>
        <label>
          {f.imie}
          <input name="imie" autoComplete="name" />
        </label>
        <label>
          {f.uwagi}
          <textarea name="uwagi" placeholder={f.uwagiPodp} />
        </label>
      </fieldset>

      <button className="w-wyslij" type="submit" disabled={wysylanie}>
        {wysylanie ? f.wysylam : f.wyslij}
      </button>
      <p className="w-drobne">{f.drobne}</p>
      {blad && <Wynik t={t} o={blad} en={en} />}
    </form>
  );
}

function FormularzOddzwon({ t }: { t: Tresc }) {
  const en = t.lang === 'en';
  const o = t.oddzwon;
  const tel = useTelefon(en);
  const [wysylanie, setWysylanie] = useState(false);
  const [wyslanyTel, setWyslanyTel] = useState<string | null>(null);
  const [blad, setBlad] = useState<Dane | null>(null);

  async function wyslijOddzwon(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!tel.waliduj()) return;
    const dane: Dane = { jezyk: en ? 'en' : 'pl', zrodlo: t.tytulStrony };
    new FormData(e.currentTarget).forEach((v, k) => {
      if (typeof v === 'string' && k !== 'submit') dane[k] = v;
    });
    dane.telefon = tel.wartosc;
    setBlad(null);
    setWysylanie(true);
    const ok = await wyslij(dane);
    setWysylanie(false);
    if (ok) setWyslanyTel(dane.telefon);
    else setBlad(dane);
  }

  if (wyslanyTel !== null) {
    return (
      <Sukces
        t={t}
        telefon={wyslanyTel}
        onJeszcze={() => {
          setWyslanyTel(null);
          tel.reset();
        }}
      />
    );
  }

  return (
    <form
      className="w-form w-numer"
      onSubmit={wyslijOddzwon}
      noValidate
      aria-label={o.aria}
    >
      <p className="w-numer-tyt">{o.tekst}</p>
      <input type="hidden" name="opis" value={o.opis} />
      <label className="w-pulapka" aria-hidden="true">
        {t.form.pulapka}
        <input name="www" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="w-ukryj" htmlFor="k-tel">
        {o.etykieta}
      </label>
      <div className="w-wiersz">
        <input
          id="k-tel"
          ref={tel.ref}
          name="telefon"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          value={tel.wartosc}
          onChange={(e) => tel.zmien(e.target.value)}
          onBlur={tel.opusc}
          placeholder={o.etykieta}
          className={tel.blad ? 'zle' : undefined}
          aria-invalid={tel.blad ? true : undefined}
          aria-describedby="k-tel-info"
        />
        <button className="w-wyslij" type="submit" disabled={wysylanie}>
          {wysylanie ? t.form.wysylam : o.przycisk}
        </button>
      </div>
      <Komunikat id="k-tel-info" tel={tel} />
      {blad && <Wynik t={t} o={blad} en={en} />}
    </form>
  );
}

export function BlokWycena({
  t,
  baza,
  opis,
  onOpis,
}: {
  t: Tresc;
  baza: string;
  opis: string;
  onOpis: (v: string) => void;
}) {
  return (
    <section id="wycena" className="blok-wycena" aria-labelledby="h-wyc">
      <div className="pasmo">
        <img src={`${baza}img/23.jpg`} alt={t.wycena.pasmoAlt} loading="lazy" />
      </div>
      <div className="pas">
        <div className="wrap">
          <div className="naglowek">
            <h2 id="h-wyc">{t.wycena.tytul}</h2>
            <p className="sub">{t.wycena.sub}</p>
          </div>
          <div className="w-uklad">
            <FormularzWyceny t={t} opis={opis} onOpis={onOpis} />
            <aside className="w-bok">
              <h3>{t.wycena.dalejTytul}</h3>
              <ol>
                {t.wycena.dalej.map(([b, s]) => (
                  <li key={b}>
                    <div>
                      <b>{b}</b>
                      <span>{s}</span>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="w-dalej">{t.wycena.dalejPytanie}</p>
              <a className="w-tel" href={'tel:' + TEL}>
                {t.telefon}
              </a>
              <a className="w-mail" href={'mailto:' + MAIL}>
                {t.email}
              </a>
              <FormularzOddzwon t={t} />
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
