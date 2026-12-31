'use client';

// „Zadzwońcie do mnie”: sam numer w pasie kontaktu na każdej stronie, a na stronie Kontakt także pora i temat.
import { useId, useState, type FormEvent } from 'react';
import type { Tresc } from '../lib/tresc.ts';
import type { Jezyk } from '../lib/strony.ts';
import { wyslij } from '../lib/wycena.ts';
import { BladWysylki, Dzieki, PoleTelefonu, Pulapka, useTelefon, zrodlo, type Dane } from './Telefon';

export function FormularzTelefonu({
  j,
  f,
  k,
  pelny = false,
}: {
  j: Jezyk;
  f: Tresc['form'];
  k: Tresc['kontaktStrona'];
  pelny?: boolean;
}) {
  const en = j === 'en';
  const id = useId();
  const tel = useTelefon(en);
  const [pora, setPora] = useState(0);
  const [wysylanie, setWysylanie] = useState(false);
  const [wyslany, setWyslany] = useState<string | null>(null);
  const [blad, setBlad] = useState<Dane | null>(null);

  async function wyslijFormularz(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!tel.waliduj()) return;
    const pola = new FormData(e.currentTarget);
    const temat = String(pola.get('temat') ?? '').trim();
    const o: Dane = {
      jezyk: j,
      telefon: tel.wartosc,
      www: String(pola.get('www') ?? ''),
      opis: temat ? `Prośba o telefon: ${temat}` : 'Prośba o telefon',
      uwagi: [pelny ? `Kiedy zadzwonić: ${k.pory[pora]}` : '', zrodlo()].filter(Boolean).join('\n'),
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
      <Dzieki
        f={f}
        telefon={wyslany}
        onJeszcze={() => {
          setWyslany(null);
          tel.reset();
        }}
      />
    );
  }

  return (
    <form className="formularz" onSubmit={wyslijFormularz} noValidate aria-label={k.formTytul}>
      <Pulapka f={f} />
      <PoleTelefonu tel={tel} f={f} />
      {pelny && (
        <>
          <fieldset className="pory">
            <legend>{k.kiedy}</legend>
            <div>
              {k.pory.map((p, i) => (
                <label key={p}>
                  <input type="radio" name="pora" checked={pora === i} onChange={() => setPora(i)} />
                  <span>{p}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="pole">
            <label htmlFor={`${id}-temat`}>{k.temat}</label>
            <input id={`${id}-temat`} name="temat" placeholder={k.tematPodp} autoComplete="off" />
          </div>
        </>
      )}
      <button className="p p--zolty" type="submit" disabled={wysylanie}>
        {wysylanie ? f.wysylam : k.wyslij}
      </button>
      {blad && <BladWysylki f={f} dane={blad} en={en} />}
    </form>
  );
}
