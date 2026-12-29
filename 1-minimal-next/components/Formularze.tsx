'use client';

// Formularze: zapytanie o wycenę (na stronie Wycena) i prośba o oddzwonienie (pas na dole każdej strony).
// Telefon sprawdza ta sama zasada co w wersji z wspolne/wycena.js. Wysyłka idzie pod adres wycena.php.
import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Tresc } from '../lib/typy';
import {
  bladTekst,
  formatuj,
  mailto,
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

function Sukces({ t, telefon, onJeszcze }: { t: Tresc; telefon: string; onJeszcze: () => void }) {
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

// Zapytanie o wycenę: rodzaj ładunku, opis, trasa i telefon. Link z podstrony usługi (wycena.html#rolnicze)
// od razu zaznacza rodzaj ładunku.
export function FormularzWyceny({ t }: { t: Tresc }) {
  const en = t.lang === 'en';
  const f = t.form;
  const tel = useTelefon(en);
  const [rodzaj, setRodzaj] = useState('');
  const [wysylanie, setWysylanie] = useState(false);
  const [wyslanyTel, setWyslanyTel] = useState<string | null>(null);
  const [blad, setBlad] = useState<Dane | null>(null);

  useEffect(() => {
    const klucz = window.location.hash.replace('#', '');
    if (f.rodzaje.some((r) => r.klucz === klucz)) setRodzaj(klucz);
  }, [f.rodzaje]);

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
          setRodzaj('');
          tel.reset();
        }}
      />
    );
  }

  return (
    <form id="formularz" className="w-form" onSubmit={wyslijFormularz} noValidate aria-label={f.aria}>
      <label className="w-pulapka" aria-hidden="true">
        {f.pulapka}
        <input name="www" tabIndex={-1} autoComplete="off" />
      </label>

      <fieldset className="w-sekcja">
        <legend>{f.rodzajEtykieta}</legend>
        <div className="w-chipy">
          {f.rodzaje.map((r) => (
            <label className="w-chip" key={r.klucz}>
              <input
                type="radio"
                name="rodzaj"
                value={r.etykieta}
                checked={rodzaj === r.klucz}
                onChange={() => setRodzaj(r.klucz)}
              />
              <span>{r.etykieta}</span>
            </label>
          ))}
        </div>
        <label>
          {f.uwagi}
          <textarea name="uwagi" rows={4} placeholder={f.uwagiPodp} />
        </label>
      </fieldset>

      <fieldset className="w-sekcja">
        <legend>{f.trasaTytul}</legend>
        <div className="w-siatka">
          <label>
            {f.zaladunek}
            <input name="zaladunek" placeholder={f.miejscePodp} />
          </label>
          <label>
            {f.rozladunek}
            <input name="rozladunek" placeholder={f.miejscePodp} />
          </label>
        </div>
      </fieldset>

      <fieldset className="w-sekcja">
        <legend>{f.kontaktTytul}</legend>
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
      </fieldset>

      <button className="w-wyslij" type="submit" disabled={wysylanie}>
        {wysylanie ? f.wysylam : f.wyslij}
      </button>
      <p className="w-drobne">{f.drobne}</p>
      {blad && <Wynik t={t} o={blad} en={en} />}
    </form>
  );
}

// Prośba o oddzwonienie: sam numer telefonu.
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
    <form className="w-form w-numer" onSubmit={wyslijOddzwon} noValidate aria-label={o.aria}>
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

// Pas „Wolisz rozmowę?” pod każdą stroną (poza wyceną). Zawsze widać kontakt.
export function CzyNumer({ t }: { t: Tresc }) {
  return (
    <section className="pas-numer" aria-label={t.oddzwon.aria}>
      <div className="wrap">
        <FormularzOddzwon t={t} />
      </div>
    </section>
  );
}
