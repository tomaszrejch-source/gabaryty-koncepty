// Treść strony nr 33 po angielsku (brytyjska odmiana). Te same pola co w pl.ts, pilnuje tego typ Tresc.
import type { Tresc } from './pl.ts';
import { PRZEJETE_EN } from './przejete-en.ts';

export const EN: Tresc = {
  lang: 'en',
  nazwa: 'Transport Gabarytowy',
  meta: {
    tytul: 'Transport Gabarytowy: abnormal load transport since 2007',
    opis: 'We move machinery, tanks, yachts, modular homes and wind turbine parts. Sets for up to 300 t, permits and escorts on us. Leave your number and we will call back.',
  },
  pomin: 'Skip to content',
  doGory: 'Back to top',
  menu: 'Menu',
  menuOtworz: 'Open the menu',
  menuZamknij: 'Close the menu',
  jezyki: 'Site language',
  jezyk: { etykieta: 'Wersja polska', skrot: 'PL', ten: 'EN', tenEtykieta: 'English version' },
  zakladki: {
    firma: 'Company',
    flota: 'Fleet',
    uslugi: 'Services',
    galeria: 'Gallery',
    wycena: 'Quote',
    kontakt: 'Contact',
  },
  start: 'Home',
  zadzwon: 'Call us',
  zostawNumer: 'Request a call',
  sciezka: 'Breadcrumb',
  wiecej: 'More',

  pasek: {
    etykieta: 'In short',
    zatrzymaj: 'Pause the ticker',
    wznow: 'Start the ticker',
    pozycje: [
      'Sets for up to 300 t',
      'Loads up to 6.5 m wide',
      '16 types of sets',
      'On the road since 2007',
      'Poland and all of Europe',
      'Permits and escorts on us',
      'Free quote',
    ],
  },

  pasekUslug: {
    etykieta: 'What we move',
    nazwy: {
      budowlane: ['Construction', 'machinery'],
      rolnicze: ['Agricultural', 'machinery'],
      zbiorniki: ['Tanks', 'and silos'],
      wiatraki: ['Wind turbine', 'parts'],
      jachty: ['Boats', 'and yachts'],
      domy: ['Modular', 'homes'],
      fabryki: ['Factory', 'relocation'],
      lesne: ['Forestry', 'machinery'],
      zezwolenia: ['Permits', 'and escort'],
    },
  },

  home: {
    h1: 'Abnormal load transport',
    lead: 'In Poland and all over Europe, since 2007.',
    pokaz: 'Photo',
    poprzednie: 'Previous photo',
    nastepne: 'Next photo',
    zdjecia: [
      { plik: '44', alt: 'Escort van following a set with a tank on a bend in the road', punkt: '60% 50%' },
      { plik: '14', alt: 'Long turbine blade passing between stone houses', punkt: '50% 60%' },
      { plik: '4', alt: 'Steam locomotive on a low trailer behind a green and blue truck', punkt: '55% 55%' },
      { plik: '51', alt: 'Yellow excavator on a low trailer behind a green truck', punkt: '50% 60%' },
      { plik: '67', alt: 'White and navy motor yacht on a red trailer', punkt: '50% 45%' },
    ],
    zakladki: {
      etykieta: 'The main things',
      wozimy: 'What we move',
      jak: 'How we work',
      numer: 'Quick contact',
      pytania: 'FAQ',
    },
    numerTytul: 'We will call you',
    numerTekst: 'Leave your number. We will call back, ask about the size, the weight and the route, and price the transport for free.',
    numerTelefon: 'Prefer to call right away?',
    wszystkiePytania: 'All questions',
    calyOpis: 'See all the steps',
    liczbyTytul: 'The company in numbers',
  },

  cta: {
    tytul: 'Got something big to move?',
    tekst: 'Leave your number. We will call back and price the transport for free.',
  },

  wycenaStrona: {
    tytul: 'Transport quote',
    lead: 'Describe the load and the route and we will price the transport for free. A phone number is enough.',
  },

  firmaStrona: {
    nazwa: 'About us',
    tytul: 'About us',
    lead: 'Since 2007 we have carried loads that do not fit the ordinary rules.',
    akapity: [
      'Transport Gabarytowy is a transport company. Our speciality is abnormal loads: larger or heavier than the ordinary rules allow.',
      'We plan the transport from start to finish, together with the paperwork: permits, a route survey, a police escort and bridge assessments.',
      'We work for large companies and for individual customers. We also work with carriers in Poland and abroad.',
    ],
    foto: '83',
    fotoAlt: 'White and red bus on a red low trailer',
    wartosciTytul: 'What we rely on',
    wartosci: [
      { ikona: 'kalendarz', tytul: 'Experience', opis: 'Since 2007. Every job like this is different, so each one gets its own plan.' },
      { ikona: 'naczepa', tytul: 'Our own fleet', opis: 'We have been investing in our own trailers for years, from curtainsiders to tiefbett trailers and the Kesselbrücke.' },
      { ikona: 'kierownica', tytul: 'Oversize drivers', opis: 'They specialise in loads that go beyond the standard limits.' },
      { ikona: 'dokument', tytul: 'Paperwork on us', opis: 'Permits, a route survey, a police escort and bridge assessments. You do not visit a single office.' },
      { ikona: 'rozmowa', tytul: 'Constant contact', opis: 'One person looks after your job. You know what is happening, from loading to unloading.' },
      { ikona: 'swiat', tytul: 'Partner network', opis: 'It lets us drive all over Europe.' },
    ],
    liczbyTytul: 'The company in numbers',
    kierunkiTytul: 'Where we drive',
  },

  flotaStrona: {
    tytul: 'Fleet',
    lead: 'Sixteen types of sets. We match the trailer to the weight, the size and the route.',
    skoki: 'Trailer groups',
    grupy: [
      { id: 'standardowe', nazwa: 'Standard trailers', opis: 'Three curtain trailers and an open flatbed. When the load fits the standard limits or sticks out only a little.', rodziny: ['firanka', 'mega', 'firanka-poszerzana', 'platforma'], zestawy: [] },
      { id: 'niskopodwozia', nazwa: 'Low loader sets', opis: 'A low deck and ramps. The machine drives on under its own power.', rodziny: ['niskopodwozie'], zestawy: ['semi-2', 'nisko-3', 'nisko-4', 'semi-4', 'nisko-5', 'nisko-6'] },
      { id: 'vario', nazwa: 'Vario trailer sets', opis: 'A wide, extending deck for heavy and wide loads.', rodziny: ['vario'], zestawy: ['vario-5', 'vario-6'] },
      { id: 'tiefbetty', nazwa: 'Tiefbett sets', opis: 'A deck lowered between the axles. For tall loads, when every centimetre counts.', rodziny: ['tiefbett'], zestawy: ['tief-4', 'tief-r', 'tief-w'] },
      { id: 'kesselbrucke', nazwa: 'Kesselbrücke', opis: 'The tank sits between the beams of the trailer, just above the road.', rodziny: ['kesselbrucke'], zestawy: ['kessel'] },
    ],
    osie: 'Axles',
    uwaga: 'Heavier loads, up to 300 t, are priced individually.',
    nieWiesz: 'Not sure which trailer fits? Leave your number and we will choose it for you.',
  },

  uslugiStrona: {
    tytul: 'Services',
    lead: 'Every load gets its own plan: the trailer, the route, the permits and the way we secure it.',
    ladunkiTytul: 'What we move',
    wKazdymTytul: 'Part of every job',
    wKazdym: [
      'A trailer matched to the weight, the size and the access',
      'A route check: bridges, roundabouts and narrow sections',
      'Permits in Poland and in every country along the route',
      'Escorts and, for the largest loads, a police escort',
      'Securing the load and help with loading',
      'One contact person',
    ],
    zezwolenia: { tytul: 'Permits and escort', tekst: 'Applications, route, escorts and police escort. See how it works.' },
  },

  zezwoleniaStrona: {
    tytul: 'Permits and escort',
    lead: 'Applications, the route, escorts and a police escort are on us.',
    akapity: [
      'We match the permit to the size, the weight and the roads on the route. We file all the applications, also in every country the set drives through.',
      'For simpler jobs it usually takes a few days. The largest loads need more time, so it pays to get in touch early.',
    ],
    coTytul: 'What we arrange',
    co: [
      'Applications and permits',
      'A route check and survey',
      'Escort vehicles',
      'A police escort for the largest loads',
      'A bridge assessment when the set is too heavy for an ordinary crossing',
    ],
    pilociTytul: 'When an escort drives with us',
    pilociUwaga: 'What counts is the size and weight of the whole set, trailer included.',
    foto: '44',
    fotoAlt: 'Escort van following a set with a tank on a bend in the road',
  },

  ladunekStrona: { foto: 'Photos', naczepa: 'Trailer', inne: 'Other loads' },

  galeriaStrona: {
    tytul: 'Gallery',
    lead: 'Photos from our jobs. Choose a type of load or see them all.',
    filtry: 'Type of load',
    wszystkie: 'All',
    powieksz: 'Enlarge the photo',
    poprzednie: 'Previous photo',
    nastepne: 'Next photo',
    zamknij: 'Close',
    licznik: '{nr} of {ile}',
    doStrony: 'See the page for this load',
  },

  stopka: {
    dane: 'Abnormal load transport. On the road since 2007.',
    kontakt: 'Contact',
    nawFirma: 'Footer: company',
    nawUslugi: 'Footer: services',
    prawa: 'Trial site no. 33.',
  },

  ...PRZEJETE_EN,
};
