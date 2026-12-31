// Treść strony po angielsku. Struktura zgodna z typem Tresc (lib/typy.ts).
// Tłumaczenie wymaga sprawdzenia przez native speakera przed wdrożeniem.
import type { Tresc } from './typy';

export const EN: Tresc = {
  lang: 'en',
  tytulStrony: 'Transport Gabarytowy – oversize transport in Poland and Europe',
  opisStrony:
    'Oversize and non-standard transport in Poland and across Europe. Operating since 2007. Free quote.',
  logo: 'Transport Gabarytowy',
  telefon: '+48 781 654 698',
  email: 'biuro@transportgabarytowy.pl',
  pomin: 'Skip to content',
  doGory: 'Back to top',
  nawZakladki: 'Page sections',
  nawJezyk: 'Language',
  zakladki: {
    uslugi: 'Services',
    tabor: 'Fleet',
    zezwolenia: 'Permits',
    pytania: 'Questions',
    wycena: 'Quote',
    kontakt: 'Contact',
  },
  pasek: { zadzwon: 'Call', wycena: 'Free quote' },
  wspolne: {
    okruch: 'Breadcrumb',
    zobaczWiecej: 'See more',
    przewozimyTytul: 'What we move',
    jakTytul: 'How we organise it',
    uwagaTytul: 'What to watch for',
    coWyslac: {
      tytul: 'What to include in the enquiry',
      punkty: [
        'What we move: name, model and a photo',
        'Dimensions: length, width and height',
        'Total weight',
        'Loading and unloading addresses',
        'Date, and the times if you know them',
        'Whether the load can be dismantled',
      ],
    },
    inneTytul: 'Other types of loads',
    cta: {
      tytul: 'Have a load that does not fit a standard trailer?',
      tekst: 'Send us the dimensions and weight. We will check the route and choose the set. The quote is free.',
    },
    przyciskWycena: 'Free quote',
    przyciskTel: 'Call',
  },
  glowna: {
    h1: ['Oversize?', 'We’ll move it.'],
    lead:
      'Transport of oversize and non-standard loads across Poland and throughout Europe. Operating since 2007.',
    przyciskUslugi: 'What we move',
    przyciskWycena: 'Free quote',
    liczby: [
      ['load capacity of a set', '300 t'],
      ['load width', '6.5 m'],
      ['types of sets', '16'],
      ['in business since', '2007'],
    ],
    pokaz: [
      { plik: '22', alt: 'White wind turbine tower section against a blue sky' },
      { plik: '28', alt: 'Column of sets with a nacelle and tower sections in a green field' },
      { plik: '40', alt: 'Green combine harvester on a low-loader against the sky' },
    ],
    pokazEtykieta: 'Background photos',
    uslugiTytul: 'What we move',
    uslugiSub: 'From an excavator to a wind turbine blade. We plan each move from the first enquiry to delivery.',
    kierunkiTytul: 'Routes we run',
    kierunki: ['Poland', 'Germany', 'England', 'Scandinavia', 'Eastern Europe', 'All of Europe'],
    dlaczegoTytul: 'Why us',
    dlaczegoSub: 'We move loads that don’t fit on a regular trailer.',
    wartosci: [
      {
        tytul: 'Experience',
        opis: 'Since 2007. Every non-standard transport is different, so we approach each one individually and end to end.',
      },
      {
        tytul: 'Specialised fleet',
        opis: 'For years we have invested in our own fleet, from curtain-siders and flatbeds to low-loaders and Tiefbett trailers.',
      },
      {
        tytul: 'Skilled crew',
        opis: 'Experienced drivers who specialise in non-standard loads.',
      },
      {
        tytul: 'Paperwork on our side',
        opis: 'Permits, route surveys, police escort, bridge assessments – we arrange it all.',
      },
      {
        tytul: 'Steady contact',
        opis: 'One account manager and updates at every stage, from loading to unloading.',
      },
      {
        tytul: 'Network of contacts',
        opis: 'Over a decade in the industry and a partner network that lets us act quickly across Europe.',
      },
    ],
    krokiTytul: 'From enquiry to delivery',
    krokiSub: 'Four steps, from the first call to unloading.',
    kroki: [
      {
        tytul: 'Enquiry',
        opis: 'Call or fill in the form: dimensions, weight and route. You can leave just your number and we will call back.',
      },
      {
        tytul: 'Free quote',
        opis: 'We choose the trailer, plan the move and give you a specific price, with no fees.',
      },
      {
        tytul: 'Permits and escort',
        opis: 'We arrange permits, route surveys, police escort and bridge assessments.',
      },
      {
        tytul: 'Loading and delivery',
        opis: 'We organise loading, transport and unloading – on time and safely.',
      },
    ],
  },
  uslugi: {
    tytul: 'What we move',
    sub: 'Eight types of load. For each one we explain what we move and what to watch for.',
    siatkaTytul: 'Choose a type of load',
    zdjecie: '74',
    alt: 'White city bus on a red trailer',
  },
  tabor: {
    tytul: 'A trailer for every load',
    sub: 'Standard trailers, low-loaders and Tiefbett trailers. We match them to the weight, dimensions and route.',
    zdjecie: '57',
    alt: 'Folded crane on a low trailer',
    kartyTytul: 'Our fleet',
    karty: [
      {
        typ: 'firanka',
        nazwa: 'Curtain-sider / BDE',
        dane: [
          ['Width', '2.48 m'],
          ['Height', '2.7 m'],
        ],
      },
      {
        typ: 'mega',
        nazwa: 'Mega',
        dane: [
          ['Width', '2.48 m'],
          ['Height', '3.0 m'],
        ],
      },
      {
        typ: 'firanka-poszerzana',
        nazwa: 'Widened curtain-sider',
        dane: [
          ['Width', '3.0 m'],
          ['Height', '3.0 m'],
        ],
      },
      {
        typ: 'platforma',
        nazwa: 'Flatbed 13.6 m',
        dane: [['Width', '2.48 m']],
      },
      {
        typ: 'niskopodwozie',
        nazwa: 'Low-loader',
        dane: [
          ['Capacity', '32–70 t'],
          ['Width', '2.5–3.0 m'],
          ['Deck height', '0.9–1.25 m'],
        ],
      },
      {
        typ: 'tiefbett',
        nazwa: 'Tiefbett',
        dane: [
          ['Capacity', '48–75 t'],
          ['Width', '2.75–3.84 m'],
          ['Deck height', '0.9–1.0 m'],
        ],
      },
    ],
  },
  zezwolenia: {
    tytul: 'We handle the permits',
    sub: 'From the first route survey to the move itself. We take the paperwork and the escort on ourselves.',
    zdjecie: '26',
    alt: 'Grey house behind a blue truck on a motorway, with an escort van alongside',
    punktyTytul: 'What we arrange',
    punkty: [
      {
        tytul: 'Permits, categories I–VII',
        opis: 'Permits for moving non-standard vehicles come in categories I to VII. The category depends on the dimensions and weight of the set and on the roads along the route. We choose the right one and prepare the full set of applications.',
      },
      {
        tytul: 'Route survey and analysis',
        opis: 'We check the route step by step: overpasses, bridges, roundabouts, narrow sections and axle load limits. If there is an obstacle on the road, we plan a detour.',
      },
      {
        tytul: 'Pilot vehicles and escort',
        opis: 'Where the rules require it, we provide pilot vehicles. For the largest loads we arrange a police escort.',
      },
      {
        tytul: 'Loading and securing the load',
        opis: 'We secure each load according to its weight and shape – with straps, chains, wedges and dunnage. Delicate parts, such as yachts or wind turbine blades, are secured separately.',
      },
      {
        tytul: 'Poland and all of Europe',
        opis: 'We arrange permits and moves in Poland and across Europe. Abroad we work through our network of partners.',
      },
    ],
    linkTekst: 'Enter the dimensions in the form',
    uwaga2: ' and we will check whether your load needs a permit.',
    zdjecie2: '105',
    alt2: 'Machines wrapped in white film on a red multi-axle trailer',
  },
  pytania: {
    tytul: 'Frequently asked questions',
    sub: 'Short answers. For a price, write to us or call.',
    pozycje: [
      {
        pytanie: 'What do you carry?',
        odpowiedz:
          'Construction, agricultural, forestry, production and industrial machines, vehicles heavier than the usual limits, yachts and boats, wind power plant parts, tanks and whole factory equipment.',
      },
      {
        pytanie: 'Do you arrange permits and paperwork?',
        odpowiedz:
          'Yes. We plan the move from start to finish, including permits, route surveys, police escort and bridge assessments.',
      },
      {
        pytanie: 'Do you transport machines from abroad?',
        odpowiedz:
          'Yes – regularly from England, Germany, Scandinavia and the East, and thanks to our partner network we operate across Europe.',
      },
      {
        pytanie: 'How much does a quote cost?',
        odpowiedz: 'Nothing. Fill in the form or call, and we will give you a preliminary quote for the job.',
      },
      {
        pytanie: 'Do you work with private customers?',
        odpowiedz: 'Yes. Both large companies and private customers work with us.',
      },
      {
        pytanie: 'How long have you been operating?',
        odpowiedz:
          'Since 2007. Over these years we have built our own fleet and a partner network that lets us work across Europe.',
      },
      {
        pytanie: 'What details should an enquiry include?',
        odpowiedz:
          'What you are moving (name, model and a photo), its dimensions (length, width and height), the total weight, the loading and unloading addresses, and the date if you know it. Your phone number alone is enough – we will settle the rest on the call.',
      },
      {
        pytanie: 'Does my load need a permit?',
        odpowiedz:
          'It depends on the dimensions and weight. Enter them in the form and we will check whether your load needs a permit.',
      },
      {
        pytanie: 'What permit categories are there?',
        odpowiedz:
          'Permits for moving non-standard vehicles come in categories I to VII. The category depends on the dimensions and weight of the set and on the roads along the route. We choose the right one and prepare the full set of applications.',
      },
      {
        pytanie: 'How do you secure the load?',
        odpowiedz:
          'We secure it according to its weight and shape – with straps, chains, wedges and dunnage. Delicate parts, such as yachts or wind turbine blades, are secured separately.',
      },
      {
        pytanie: 'Do you arrange an escort?',
        odpowiedz:
          'Where the rules require it, we provide pilot vehicles. For the largest loads we arrange a police escort.',
      },
      {
        pytanie: 'Which trailers and sets do you have?',
        odpowiedz:
          'Curtain-siders and BDE trailers, Mega trailers, widened curtain-siders, 13.6 m flatbeds, low-loaders and Tiefbett trailers. We match them to the weight, dimensions and route.',
      },
    ],
  },
  wycena: {
    tytul: 'Transport quote and contact',
    sub: 'We start with the dimensions and weight of the load and the loading and unloading addresses. Your phone number is enough.',
    zdjecie: '57',
    alt: 'Technical drawing: an excavator on a low-loader with length and height marked',
    wymiary: { dlugosc: 'length', wysokosc: 'height' },
    formTytul: 'Quote request',
    dalejTytul: 'What happens next?',
    dalej: [
      ['We call back', 'We ask about the load and the route.'],
      ['We choose the set', 'Trailer, permits, escort and route.'],
      ['We give the price', 'A specific quote, with no fees.'],
    ],
    dalejPytanie: 'Prefer to talk right away?',
  },
  form: {
    aria: 'Free quote form',
    pulapka: 'Leave this empty',
    trasaTytul: 'Route',
    kontaktTytul: 'Contact',
    imie: 'Full name',
    imiePodp: 'John Smith',
    firma: 'Company',
    firmaPodp: 'company name (optional)',
    opis: 'Cargo',
    opisPodp: 'e.g. agricultural machine, wind turbine blade, tank',
    wymiaryTytul: 'Dimensions and weight',
    waga: 'Weight (t)',
    dlugosc: 'Length (m)',
    szerokosc: 'Width (m)',
    wysokosc: 'Height (m)',
    wagaPodp: 'e.g. 20',
    wymiarPodp: 'e.g. 12.5',
    szerPodp: 'e.g. 3',
    termin: 'Loading date',
    terminPodp: 'e.g. 15.01.2027',
    uwagi: 'Additional notes',
    uwagiPodp: 'e.g. difficult access, escort needed, loading hours.',
    zaladunek: 'From',
    rozladunek: 'To',
    miejscePodp: 'country, postcode, city',
    telefon: 'Phone',
    telefonPodp: '600 100 200',
    email: 'E-mail (optional)',
    emailPodp: 'name@company.com',
    wyslij: 'Send request',
    wysylam: 'Sending…',
    drobne: 'Your phone number is enough. We will settle the details on the call. The quote is free.',
  },
  kontakt: {
    tytul: 'Contact',
    tekst: 'Call or write to us. The quote is free.',
    telefon: 'Phone',
    mail: 'E-mail',
    adres: 'Address',
    przycisk: 'Free quote',
    podTelefon: 'Call if you want to talk through the load and the route.',
    podMail: 'Write what you move and where. Put the dimensions and weight in the message.',
    podAdres: 'Head office of the company.',
  },
  sukces: {
    tytul: 'Thank you!',
    tekst: 'We will call you back on',
    tekstKoniec: 'with the quote.',
    jeszcze: 'Send another request',
  },
  blad: { tekst: 'Could not send the request.', mail: 'Send by e-mail', albo: 'or call:' },
  stopka: {
    haslo: 'We have what it takes to be the best.',
    usluga: 'Services',
    strona: 'Site',
    kontakt: 'Contact',
    wycena: 'Free quote',
    wersje: 'Versions',
    wersjaPl: 'Polish version',
    wersjaEn: 'English version',
  },
};
