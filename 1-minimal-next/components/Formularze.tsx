'use client';

// Formularz wyceny (strona Wycena). Telefon sprawdza ta sama zasada co w wersji z wspolne/wycena.js.
// Wysyłka idzie pod adres wycena.php; nazwy pól są te same co w $pola w tym pliku.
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

// Ikony przy etykietach, w stylu linii jak na gabaryty.net. Są ozdobne, więc czytniki je pomijają.
const IKONY = {
  osoba: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </>
  ),
  firma: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
    </>
  ),
  telefon: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </>
  ),
  pinezka: (
    <>
      <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  paczka: (
    <>
      <path d="M3 7l9-4 9 4v10l-9 4-9-4z" />
      <path d="M3 7l9 4 9-4M12 11v10" />
    </>
  ),
  waga: (
    <>
      <path d="M12 4v16M7 20h10M5 7h14" />
      <path d="M5 7l-2.5 6h5z" />
      <path d="M19 7l-2.5 6h5z" />
    </>
  ),
  wymiar: (
    <>
      <path d="M3 17L17 3l4 4L7 21z" />
      <path d="M7 13l2 2M10 10l2 2M13 7l2 2" />
    </>
  ),
  kalendarz: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  uwagi: <path d="M4 5h16v11H9l-5 4z" />,
};

type Ikonka = keyof typeof IKONY;

function WyIkona({ nazwa }: { nazwa: Ikonka }) {
  return (
    <svg className="wy-ikona" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {IKONY[nazwa]}
    </svg>
  );
}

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

// Zapytanie o wycenę: rodzaj ładunku, opis, wymiary i masa, trasa i kontakt. Wymagany jest tylko telefon.
// Link z podstrony usługi (wycena.html#rolnicze) od razu zaznacza rodzaj ładunku.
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
    <form id="formularz" className="w-form wy-form" onSubmit={wyslijFormularz} noValidate aria-label={f.aria}>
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
      </fieldset>

      <fieldset className="w-sekcja">
        <legend>{f.wymiaryTytul}</legend>
        <label>
          <span className="wy-lab">
            <WyIkona nazwa="paczka" />
            {f.opis}
          </span>
          <input name="opis" placeholder={f.opisPodp} />
        </label>
        <div className="w-siatka w-4">
          <label>
            <span className="wy-lab">
              <WyIkona nazwa="waga" />
              {f.waga}
            </span>
            <input name="waga" inputMode="decimal" placeholder={f.wymiarPodp} />
          </label>
          <label>
            <span className="wy-lab">
              <WyIkona nazwa="wymiar" />
              {f.dlugosc}
            </span>
            <input name="dlugosc" inputMode="decimal" placeholder={f.wymiarPodp} />
          </label>
          <label>
            <span className="wy-lab">
              <WyIkona nazwa="wymiar" />
              {f.szerokosc}
            </span>
            <input name="szerokosc" inputMode="decimal" placeholder={f.wymiarPodp} />
          </label>
          <label>
            <span className="wy-lab">
              <WyIkona nazwa="wymiar" />
              {f.wysokosc}
            </span>
            <input name="wysokosc" inputMode="decimal" placeholder={f.wymiarPodp} />
          </label>
        </div>
        <label>
          <span className="wy-lab">
            <WyIkona nazwa="uwagi" />
            {f.uwagi}
          </span>
          <textarea name="uwagi" rows={3} placeholder={f.uwagiPodp} />
        </label>
      </fieldset>

      <fieldset className="w-sekcja">
        <legend>{f.trasaTytul}</legend>
        <div className="w-siatka w-3">
          <label>
            <span className="wy-lab">
              <WyIkona nazwa="pinezka" />
              {f.zaladunek}
            </span>
            <input name="zaladunek" placeholder={f.miejscePodp} />
          </label>
          <label>
            <span className="wy-lab">
              <WyIkona nazwa="pinezka" />
              {f.rozladunek}
            </span>
            <input name="rozladunek" placeholder={f.miejscePodp} />
          </label>
          <label>
            <span className="wy-lab">
              <WyIkona nazwa="kalendarz" />
              {f.termin}
            </span>
            <input name="termin" placeholder={f.terminPodp} />
          </label>
        </div>
      </fieldset>

      <fieldset className="w-sekcja">
        <legend>{f.kontaktTytul}</legend>
        <div className="w-siatka">
          <label>
            <span className="wy-lab">
              <WyIkona nazwa="osoba" />
              {f.imie}
            </span>
            <input name="imie" autoComplete="name" placeholder={f.imiePodp} />
          </label>
          <label>
            <span className="wy-lab">
              <WyIkona nazwa="firma" />
              {f.firma}
            </span>
            <input name="firma" autoComplete="organization" placeholder={f.firmaPodp} />
          </label>
        </div>
        <div className="w-siatka">
          <div className="w-pole">
            <label htmlFor="k1-tel">
              <span className="wy-lab">
                <WyIkona nazwa="telefon" />
                {f.telefon} <span className="w-gw">*</span>
              </span>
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
            <span className="wy-lab">
              <WyIkona nazwa="mail" />
              {f.email}
            </span>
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
