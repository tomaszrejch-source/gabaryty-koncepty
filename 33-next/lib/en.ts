// Treść strony nr 33 po angielsku (brytyjska odmiana). Te same pola co w pl.ts, pilnuje tego typ Tresc.
import type { Tresc } from './pl.ts';
import { PRZEJETE_EN } from './przejete-en.ts';

export const EN: Tresc = {
  lang: 'en',
  nazwa: 'Transport Gabarytowy',
  meta: {
    tytul: 'Transport Gabarytowy: abnormal load transport since 2007',
    opis: 'A transport company for abnormal loads: machinery, tanks, yachts, modular homes and wind turbine parts. We take up to 300 t and 6.5 m of width. Leave your number and we call back.',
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
      'Driving since 2007',
      'All of Poland and Europe',
      'We arrange permits and escorts ourselves',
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
    lead: 'We drive across Poland and all of Europe. Since 2007.',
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
    numerTekst: 'Give us your phone number. We will call back, establish the size, weight and route, and then quote the transport free of charge.',
    numerTelefon: 'Prefer to call right away?',
    wszystkiePytania: 'All questions',
    calyOpis: 'See all the steps',
    liczbyTytul: 'The company in numbers',
  },

  cta: {
    tytul: 'Need something big moved?',
    tekst: 'Give us your phone number. We will call and quote the transport free of charge.',
  },

  wycenaStrona: {
    tytul: 'Transport quote',
    lead: 'Tell us what needs moving and where to, and we will prepare a free quote. If you prefer, leave just a phone number.',
  },

  firmaStrona: {
    nazwa: 'About us',
    tytul: 'About us',
    lead: 'Since 2007 we have carried loads that do not fit the ordinary rules.',
    akapity: [
      'Transport Gabarytowy is a transport company. We handle abnormal loads: the things that are too big or too heavy for ordinary haulage.',
      'We take on the whole job and everything that comes with it: permits, a route survey, a police escort and bridge assessments.',
      'Large companies and private individuals hire us. We also team up with carriers from Poland and abroad.',
    ],
    foto: '83',
    fotoAlt: 'White and red bus on a red low trailer',
    wartosciTytul: 'What stands behind our work',
    wartosci: [
      { ikona: 'kalendarz', tytul: 'Experience', opis: 'On the road since 2007. No two oversize loads are alike, so we plan every job from scratch.' },
      { ikona: 'naczepa', tytul: 'Our own fleet', opis: 'We have been buying our own trailers for years: curtainsiders, tiefbett trailers and the Kesselbrücke.' },
      { ikona: 'kierownica', tytul: 'Oversize drivers', opis: 'Loads beyond the standard limits are their daily work.' },
      { ikona: 'dokument', tytul: 'We take care of the paperwork', opis: 'We arrange the permits, the route survey, the police escort and the bridge assessments. The customer does not have to visit any office.' },
      { ikona: 'rozmowa', tytul: 'Constant contact', opis: 'One person runs your job. From loading to unloading they keep you up to date.' },
      { ikona: 'swiat', tytul: 'Partner network', opis: 'It is what lets us operate all over Europe.' },
    ],
    liczbyTytul: 'The company in numbers',
    kierunkiTytul: 'Where we drive',
  },

  flotaStrona: {
    tytul: 'Fleet',
    lead: 'We have sixteen types of sets. Which one goes is decided by the weight, the size and the route.',
    skoki: 'Trailer groups',
    grupy: [
      { id: 'standardowe', nazwa: 'Standard trailers', opis: 'Three kinds of curtain trailer and an open flatbed. For loads within the limits and those that exceed them only slightly.', rodziny: ['firanka', 'mega', 'firanka-poszerzana', 'platforma'], zestawy: [] },
      { id: 'niskopodwozia', nazwa: 'Low loader sets', opis: 'A deck low above the road and ramps at the rear. The machine drives onto the trailer by itself.', rodziny: ['niskopodwozie'], zestawy: ['semi-2', 'nisko-3', 'nisko-4', 'semi-4', 'nisko-5', 'nisko-6'] },
      { id: 'vario', nazwa: 'Vario trailer sets', opis: 'A deck that extends sideways. For loads that are both heavy and wide.', rodziny: ['vario'], zestawy: ['vario-5', 'vario-6'] },
      { id: 'tiefbetty', nazwa: 'Tiefbett sets', opis: 'The loading well sits low between the axles. A trailer for tall loads, where centimetres matter.', rodziny: ['tiefbett'], zestawy: ['tief-4', 'tief-r', 'tief-w'] },
      { id: 'kesselbrucke', nazwa: 'Kesselbrücke', opis: 'The trailer beams hold the tank from both sides while it travels just above the tarmac.', rodziny: ['kesselbrucke'], zestawy: ['kessel'] },
    ],
    osie: 'Axles',
    uwaga: 'Heavier loads, all the way up to 300 t, get a separate quote.',
    nieWiesz: 'Hard to pick a trailer? Give us your number and we will match one to the load.',
  },

  uslugiStrona: {
    tytul: 'Services',
    lead: 'Every load gets a plan of its own, in which we settle the trailer, the route, the permits and the way of securing it.',
    ladunkiTytul: 'What we move',
    wKazdymTytul: 'Part of every job',
    wKazdym: [
      'A trailer chosen for the weight, the size and the access to the site',
      'A route checked for bridges, roundabouts and narrow sections',
      'Polish and foreign permits, for every country on the route',
      'Escort vehicles and, for the largest loads, a police escort as well',
      'Securing the load and help with loading',
      'One contact person',
    ],
    zezwolenia: { tytul: 'Permits and escort', tekst: 'Who files the applications, who checks the route and when an escort comes along. See how it works.' },
  },

  zezwoleniaStrona: {
    tytul: 'Permits and escort',
    lead: 'We file the applications ourselves, check the route ourselves, and book escorts and the police when they are needed.',
    akapity: [
      'The kind of permit follows from the size, the weight and the roads the set will use. We file every application ourselves, including in the countries along the route.',
      'A simpler trip can usually be arranged in a few days. The largest loads take longer, so it is best to contact us in advance.',
    ],
    coTytul: 'What we arrange',
    co: [
      'Applications and permits',
      'Route checked and surveyed',
      'Escort vehicles',
      'A police escort for the largest loads',
      'A bridge assessment, if the set is too heavy to cross without one',
    ],
    pilociTytul: 'When an escort drives with us',
    skokKategorie: 'Permit categories',
    pilociUwaga: 'What is taken into account is the size and weight of the whole set: tractor, trailer and load.',
    foto: '44',
    fotoAlt: 'Escort van following a set with a tank on a bend in the road',
  },

  ladunekStrona: {
    foto: 'Photos',
    naczepa: 'Trailer',
    inne: 'Other loads',
    sekcje: 'On this page',
    skoki: { co: 'Loads', jak: 'Process', naczepy: 'Trailers', zezwolenia: 'Permit', wycena: 'For a quote', zdjecia: 'Photos', pytania: 'Questions' },
    naczepyTytul: 'What it travels on',
    naczepyOsobno: 'For this load we choose the trailer separately each time. All our sets are described on the fleet page.',
    flota: 'See the whole fleet',
    wFlocie: 'Sets and payloads',
    zezwolenieTytul: 'Permit and escort',
    zezwolenieWiecej: 'Permit categories and escorting',
    wycenaTytul: 'What to give us for a quote',
    wycenaTekst: 'The more we know, the sooner we can name a price. If there is something you do not know, a phone number alone is enough.',
    wycenaPrzycisk: 'Get a quote for this transport',
  },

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
