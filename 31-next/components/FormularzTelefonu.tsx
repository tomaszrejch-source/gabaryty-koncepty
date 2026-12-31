'use client';

// „Zadzwonimy do Ciebie”: jedno pole na numer i przycisk. Ten sam formularz jest w pasie pod startem, w wyniku konfiguratora,
// w pasie kontaktu na końcu zakładek, na stronie Kontakt i w okienku (OknoNumeru).
import { useState, type FormEvent } from 'react';
import type { Tresc } from '../lib/tresc.ts';
import type { Jezyk } from '../lib/strony.ts';
import { wyslij } from '../lib/kontakt.ts';
import { BladWysylki, Dzieki, PoleTelefonu, Pulapka, useTelefon, zrodlo, type Dane } from './Telefon';

export function FormularzTelefonu({
  j,
  f,
  temat,
  etykieta = f.telefon,
  dodatki,
}: {
  j: Jezyk;
  f: Tresc['form'];
  temat?: string; // czego dotyczy prośba; trafia do tematu wiadomości
  etykieta?: string; // napis nad polem
  dodatki?: () => Dane; // pola wysyłane razem z numerem, np. wymiary z konfiguratora
}) {
  const en = j === 'en';
  const tel = useTelefon(en);
  const [wysylanie, setWysylanie] = useState(false);
  const [wyslany, setWyslany] = useState<string | null>(null);
  const [blad, setBlad] = useState<Dane | null>(null);

  async function wyslijFormularz(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!tel.waliduj()) return;
    const d = dodatki?.() ?? {};
    const o: Dane = {
      opis: temat ? `Prośba o telefon: ${temat}` : 'Prośba o telefon',
      ...d,
      jezyk: j,
      telefon: tel.wartosc,
      www: String(new FormData(e.currentTarget).get('www') ?? ''),
      uwagi: [d.uwagi, zrodlo()].filter(Boolean).join('\n'),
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
    <form className="formularz" onSubmit={wyslijFormularz} noValidate>
      <Pulapka f={f} />
      <PoleTelefonu tel={tel} etykieta={etykieta} podp={f.telefonPodp} />
      <button className="p p--zolty" type="submit" disabled={wysylanie}>
        {wysylanie ? f.wysylam : f.wyslij}
      </button>
      {blad && <BladWysylki f={f} dane={blad} en={en} />}
    </form>
  );
}
