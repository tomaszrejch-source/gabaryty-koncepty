'use client';

// Zapytanie o wycenę: ładunek, trasa i kontakt. Obowiązkowy jest tylko numer telefonu.
// Nazwy pól są takie same jak w wycena.php na transportgabarytowy.pl, które przesyła zapytanie do biura.
import { useId, useState, type FormEvent } from 'react';
import type { Tresc } from '../lib/tresc.ts';
import { wyslij } from '../lib/kontakt.ts';
import { BladWysylki, Dzieki, PoleTelefonu, Pulapka, useTelefon, zrodlo, type Dane } from './Telefon';

const POLA = ['opis', 'waga', 'dlugosc', 'szerokosc', 'wysokosc', 'zaladunek', 'rozladunek', 'termin', 'imie', 'firma', 'email'] as const;
type NazwaPola = (typeof POLA)[number];

export function FormularzWyceny({ t }: { t: Tresc }) {
  const j = t.lang;
  const en = j === 'en';
  const w = t.wycena;
  const f = t.form;
  const id = useId();
  const tel = useTelefon(en);
  const [wysylanie, setWysylanie] = useState(false);
  const [wyslany, setWyslany] = useState<string | null>(null);
  const [blad, setBlad] = useState<Dane | null>(null);

  async function wyslijFormularz(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!tel.waliduj()) return;
    const dane = new FormData(e.currentTarget);
    const wartosc = (n: string) => String(dane.get(n) ?? '').trim();
    const o: Dane = { jezyk: j, telefon: tel.wartosc, www: wartosc('www') };
    for (const n of POLA) o[n] = wartosc(n);
    o.uwagi = [wartosc('uwagi'), zrodlo()].filter(Boolean).join('\n');
    setBlad(null);
    setWysylanie(true);
    const ok = await wyslij(o);
    setWysylanie(false);
    if (ok) setWyslany(o.telefon);
    else setBlad(o);
  }

  if (wyslany !== null) {
    return (
      <Dzieki
        f={{ ...f, oddzwonimy: w.oddzwonimy, jeszcze: w.jeszcze }}
        telefon={wyslany}
        onJeszcze={() => {
          setWyslany(null);
          tel.reset();
        }}
      />
    );
  }

  const pole = (nazwa: NazwaPola, etykieta: string, podp: string | undefined, opcje: { liczba?: boolean; auto?: string; typ?: string; cale?: boolean } = {}) => (
    <div className={opcje.cale ? 'pole pole--cale' : 'pole'}>
      <label htmlFor={`${id}-${nazwa}`}>{etykieta}</label>
      <input
        id={`${id}-${nazwa}`}
        name={nazwa}
        type={opcje.typ ?? 'text'}
        inputMode={opcje.liczba ? 'decimal' : undefined}
        autoComplete={opcje.auto ?? 'off'}
        placeholder={podp}
      />
    </div>
  );

  return (
    <form className="wycena" onSubmit={wyslijFormularz} noValidate aria-label={w.formTytul}>
      <Pulapka f={f} />

      {/* z lewej ładunek i trasa, z prawej kontakt i przycisk; na telefonie jedno pod drugim */}
      <div className="wycena-lewa">
        <fieldset>
          <legend>{w.ladunekTytul}</legend>
          <div className="pola pola--cztery">
            {pole('opis', w.opis, w.opisPodp, { cale: true })}
            {pole('waga', w.waga, w.wagaPodp, { liczba: true })}
            {pole('dlugosc', w.dlugosc, w.dlugoscPodp, { liczba: true })}
            {pole('szerokosc', w.szerokosc, w.szerokoscPodp, { liczba: true })}
            {pole('wysokosc', w.wysokosc, w.wysokoscPodp, { liczba: true })}
          </div>
        </fieldset>

        <fieldset>
          <legend>{w.trasaTytul}</legend>
          <div className="pola pola--trzy">
            {pole('zaladunek', w.zaladunek, w.miejscePodp)}
            {pole('rozladunek', w.rozladunek, w.miejscePodp)}
            {pole('termin', w.termin, w.terminPodp)}
          </div>
        </fieldset>
      </div>

      <div className="wycena-prawa">
        <fieldset>
          <legend>{w.kontaktTytul}</legend>
          <div className="pola pola--dwie">
            <PoleTelefonu tel={tel} etykieta={f.telefon} dopisek={w.wymagany} podp={f.telefonPodp} />
            {pole('imie', w.imie, undefined, { auto: 'name' })}
            {pole('firma', w.firma, undefined, { auto: 'organization' })}
            {pole('email', w.email, undefined, { auto: 'email', typ: 'email' })}
            <div className="pole pole--cale">
              <label htmlFor={`${id}-uwagi`}>{w.uwagi}</label>
              <textarea id={`${id}-uwagi`} name="uwagi" rows={3} placeholder={w.uwagiPodp} />
            </div>
          </div>
        </fieldset>

        <div className="wycena-koniec">
          <button className="p p--pelny" type="submit" disabled={wysylanie}>
            {wysylanie ? f.wysylam : w.wyslij}
          </button>
          <p className="drobne">{w.drobne}</p>
        </div>
        {blad && <BladWysylki f={f} dane={blad} en={en} />}
      </div>
    </form>
  );
}
