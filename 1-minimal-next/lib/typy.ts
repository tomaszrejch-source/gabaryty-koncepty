// Kształt treści i usług. Słowniki PL i EN (tresc-pl.ts, tresc-en.ts, uslugi-pl.ts, uslugi-en.ts) muszą mieć tę samą strukturę.
import type { Jezyk, KluczUslugi, Zakladka } from './strony';

// Typy naczep w zakładce Tabor. Każdy ma ikonę w components/Ikony.tsx.
export type TypNaczepy = 'firanka' | 'mega' | 'firanka-poszerzana' | 'platforma' | 'modulowy-120' | 'modulowy-300';

export type Zdjecie = { plik: string; alt: string };

export type Usluga = {
  klucz: KluczUslugi;
  nazwa: string;
  kafel: string;
  kafelFoto: string;
  kafelAlt: string;
  lead: string;
  tloFoto: string;
  tloAlt: string;
  trescFoto: string | null;
  trescAlt: string;
  przewozimy: string[];
  jak: { tytul: string; opis: string }[];
  uwaga: string;
};

export type Tresc = {
  lang: Jezyk;
  tytulStrony: string;
  opisStrony: string;
  logo: string;
  telefon: string;
  email: string;
  pomin: string;
  nawZakladki: string;
  nawJezyk: string;
  zakladki: Record<Zakladka, string>;
  pasek: { zadzwon: string; wycena: string };
  wspolne: {
    okruch: string;
    zobaczWiecej: string;
    przewozimyTytul: string;
    jakTytul: string;
    uwagaTytul: string;
    coWyslac: { tytul: string; punkty: string[] };
    inneTytul: string;
    cta: { tytul: string; tekst: string };
    przyciskWycena: string;
    przyciskTel: string;
  };
  glowna: {
    h1: [string, string];
    lead: string;
    przyciskUslugi: string;
    przyciskWycena: string;
    liczby: [string, string][];
    pokaz: Zdjecie[];
    pokazEtykieta: string;
    uslugiTytul: string;
    uslugiSub: string;
    kierunkiTytul: string;
    kierunki: string[];
    dlaczegoTytul: string;
    dlaczegoSub: string;
    wartosci: { tytul: string; opis: string }[];
    krokiTytul: string;
    krokiSub: string;
    kroki: { tytul: string; opis: string }[];
  };
  uslugi: { tytul: string; sub: string; siatkaTytul: string; zdjecie: string; alt: string };
  realizacje: {
    tytul: string;
    sub: string;
    zdjecie: string;
    alt: string;
    zdjecia: { plik: string; alt: string; podpis: string }[];
  };
  tabor: {
    tytul: string;
    sub: string;
    zdjecie: string;
    alt: string;
    kartyTytul: string;
    karty: { typ: TypNaczepy; nazwa: string; dane: [string, string][] }[];
  };
  zezwolenia: {
    tytul: string;
    sub: string;
    zdjecie: string;
    alt: string;
    punktyTytul: string;
    punkty: { tytul: string; opis: string }[];
    linkTekst: string;
    uwaga2: string;
    zdjecie2: string;
    alt2: string;
  };
  pytania: { tytul: string; sub: string; pozycje: { pytanie: string; odpowiedz: string }[] };
  wycena: {
    tytul: string;
    sub: string;
    zdjecie: string;
    alt: string;
    formTytul: string;
    dalejTytul: string;
    dalej: [string, string][];
    dalejPytanie: string;
  };
  form: {
    aria: string;
    pulapka: string;
    rodzajEtykieta: string;
    rodzaje: { klucz: string; etykieta: string }[];
    trasaTytul: string;
    kontaktTytul: string;
    imie: string;
    imiePodp: string;
    firma: string;
    firmaPodp: string;
    opis: string;
    opisPodp: string;
    wymiaryTytul: string;
    waga: string;
    dlugosc: string;
    szerokosc: string;
    wysokosc: string;
    wagaPodp: string;
    wymiarPodp: string;
    szerPodp: string;
    termin: string;
    terminPodp: string;
    uwagi: string;
    uwagiPodp: string;
    zaladunek: string;
    rozladunek: string;
    miejscePodp: string;
    telefon: string;
    telefonPodp: string;
    email: string;
    emailPodp: string;
    wyslij: string;
    wysylam: string;
    drobne: string;
  };
  kontakt: {
    tytul: string;
    tekst: string;
    telefon: string;
    mail: string;
    adres: string;
    przycisk: string;
    podTelefon: string;
    podMail: string;
    podAdres: string;
  };
  sukces: { tytul: string; tekst: string; tekstKoniec: string; jeszcze: string };
  blad: { tekst: string; mail: string; albo: string };
  stopka: {
    haslo: string;
    usluga: string;
    strona: string;
    kontakt: string;
    wycena: string;
    wersje: string;
    wersjaPl: string;
    wersjaEn: string;
  };
};
