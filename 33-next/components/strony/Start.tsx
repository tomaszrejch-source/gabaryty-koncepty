// Strona startowa: pokaz zdjęć (StartPokaz), a pod paskami cztery kolorowe zakładki i firma w liczbach.
import type { Tresc } from '../../lib/tresc.ts';
import { USLUGI } from '../../lib/tresc.ts';
import { PLIKI } from '../../lib/strony.ts';
import { TEL, TEL_NAPIS } from '../../lib/kontakt.ts';
import { obraz } from '../../lib/zdjecia';
import { Blok, KartaLadunku, Kroki, Liczby, ListaPytan } from '../Czesci';
import { FormularzTelefonu } from '../FormularzTelefonu';
import { Ikona } from '../Ikona';
import { Pokaz } from '../Pokaz';
import { Zakladki } from '../Zakladki';

// Zdjęcia na całą szerokość ze strzałkami i kropkami, z nazwą tego, co robimy, i przyciskiem do wyceny.
export function StartPokaz({ t }: { t: Tresc }) {
  const h = t.home;
  return (
    <Pokaz zdjecia={h.zdjecia.map((z) => ({ ...obraz(z.plik), alt: z.alt, punkt: z.punkt }))} etykieta={h.pokaz} poprzednie={h.poprzednie} nastepne={h.nastepne}>
      <div className="w">
        <h1>{h.h1}</h1>
        <p>{h.lead}</p>
        <a className="p p--pelny" href={PLIKI.wycena[t.lang]}>
          {t.wycena.przycisk}
          <Ikona nazwa="dalej" />
        </a>
      </div>
    </Pokaz>
  );
}

export function Start({ t }: { t: Tresc }) {
  const j = t.lang;
  const h = t.home;
  const z = h.zakladki;
  // Na start po jednym pytaniu z każdej grupy i dwa o cenie.
  const pytania = [t.pytaniaStrona.grupy[0].lista[0], t.pytaniaStrona.grupy[0].lista[1], ...t.pytaniaStrona.grupy.slice(1).map((g) => g.lista[0])];

  return (
    <>
      <Zakladki
        etykieta={z.etykieta}
        nazwy={[
          { id: 'wozimy', nazwa: z.wozimy },
          { id: 'jak', nazwa: z.jak },
          { id: 'numer', nazwa: z.numer },
          { id: 'pytania', nazwa: z.pytania },
        ]}
      >
        <div className="ladunki">
          {USLUGI[j].map((u) => (
            <KartaLadunku key={u.klucz} t={t} u={u} naglowek="h2" />
          ))}
        </div>
        <>
          <Kroki lista={t.jakStrona.kroki} naglowek="h2" />
          <a className="p p--kontur" href={PLIKI.jak[j]}>
            {h.calyOpis}
          </a>
        </>
        <div className="szybki">
          <div>
            <h2>{h.numerTytul}</h2>
            <p>{h.numerTekst}</p>
            <p className="szybki-tel">
              {h.numerTelefon}{' '}
              <a href={`tel:${TEL}`}>
                <Ikona nazwa="telefon" />
                {TEL_NAPIS}
              </a>
            </p>
            <p className="szybki-wycena">
              {t.wycena.linkWPasie} <a href={PLIKI.wycena[j]}>{t.wycena.linkWPasieNapis}</a>
            </p>
          </div>
          <div className="karta-formularza numer-karta">
            <FormularzTelefonu j={j} f={t.form} />
          </div>
        </div>
        <>
          <ListaPytan lista={pytania} naglowek="h2" />
          <a className="p p--kontur" href={PLIKI.pytania[j]}>
            {h.wszystkiePytania}
          </a>
        </>
      </Zakladki>

      <Blok id="h-liczby" tytul={h.liczbyTytul} klasa="blok--jasny">
        <Liczby t={t} />
      </Blok>
    </>
  );
}
