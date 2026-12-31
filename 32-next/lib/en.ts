// Treść strony nr 32 po angielsku (brytyjska odmiana). Te same pola co w pl.ts, pilnuje tego typ Tresc.
import type { Tresc } from './pl.ts';
import { PRZEJETE_EN } from './przejete-en.ts';

export const EN: Tresc = {
  lang: 'en',
  nazwa: 'Transport Gabarytowy',
  meta: {
    tytul: 'Transport Gabarytowy: oversize transport in Poland and Europe',
    opis: 'We move machinery, tanks, yachts and modular homes. Our own fleet for up to 300 t, permits and escorts on us. Leave your number and we will call back with a price.',
  },
  pomin: 'Skip to content',
  doGory: 'Back to top',
  menu: 'Menu',
  menuOtworz: 'Open the menu',
  menuZamknij: 'Close the menu',
  jezyk: { etykieta: 'Wersja polska', skrot: 'PL' },
  zakladki: {
    transport: 'Transport',
    ladunki: 'Loads',
    serwis: 'Service',
    firma: 'Company',
    wycena: 'Quote',
    kontakt: 'Contact',
  },
  start: 'Home',
  przeglad: 'Overview',
  podzakladki: 'Pages in this section',
  zadzwon: 'Call us',
  zostawNumer: 'Request a call',
  sciezka: 'Breadcrumb',

  home: {
    h1: 'Oversize transport',
    lead: 'Machines, tanks, yachts and whole houses. In Poland and all over Europe, since 2007.',
    foto: '23',
    alt: 'Wind turbine tower section on a narrow road between fields',
    punkt: '40% 62%',
    panele: [
      {
        sekcja: 'transport',
        tytul: 'A fleet for every weight',
        tekst: 'From a curtainsider to a Kesselbrücke. Sixteen types of sets, up to 300 t and 6.5 m wide.',
        przycisk: 'See the trailers',
        foto: '29',
        punkt: '55% 50%',
      },
      {
        sekcja: 'ladunki',
        tytul: 'From excavators to turbine blades',
        tekst: 'Machines, tanks, yachts, houses and whole production lines. Every load gets its own plan.',
        przycisk: 'See the loads',
        foto: '13',
        punkt: '60% 55%',
      },
      {
        sekcja: 'serwis',
        tytul: 'Permits, route and escorts',
        tekst: 'We handle the paperwork in Poland and in every country along the route. You do not visit a single office.',
        przycisk: 'See the service',
        foto: '33',
        punkt: '45% 45%',
      },
      {
        sekcja: 'firma',
        tytul: 'On the road since 2007',
        tekst: 'Our own fleet, oversize drivers and one person who looks after your job, from the first call to unloading.',
        przycisk: 'Meet the company',
        foto: '41',
        punkt: '35% 50%',
      },
    ],
  },

  cta: {
    tytul: 'Got something big to move?',
    tekst: 'Leave your number. We will call back, ask for the details and price the transport for free.',
    foto: '103',
  },

  wycenaStrona: {
    tytul: 'Transport quote',
    haslo: 'Describe the load and the route. We will price the transport for free.',
    foto: '90',
    punkt: '50% 55%',
  },

  sekcje: {
    transport: {
      tytul: 'Heavy transport',
      haslo: 'Heavy loads, a clear road.',
      akapity: [
        'We move what will not fit on an ordinary trailer: too wide, too tall, too long or too heavy. What matters is that it arrives whole, safely and on time.',
        'We have our own fleet and drivers who work with oversize loads every day. We match the trailer to the weight, the size and the route, so you do not have to choose it yourself.',
      ],
      listy: [
        {
          tytul: 'The right trailer for your load',
          pozycje: [
            'Standard trailers: curtainsider, mega, extending curtainsider and flatbed',
            'Low loaders: 25–70 t',
            'Vario: 60–80 t',
            'Tiefbett trailers: 48–75 t',
            'Kesselbrücke: up to 100 t',
            'Heavier loads, up to 300 t, are priced individually',
          ],
        },
        {
          tytul: 'Part of every job',
          pozycje: ['Choosing the trailer', 'Permits and escorts', 'Checking the route', 'Securing the load', 'One contact person'],
        },
      ],
      kafle: 'Choose a trailer',
      foto: '29',
      punkt: '55% 50%',
    },
    ladunki: {
      tytul: 'Loads',
      haslo: 'Every centimetre accounted for.',
      akapity: [
        'Every job like this is different, so each one gets its own plan: the trailer, the route, the permits and the way we secure the load.',
        'With tall and wide loads every centimetre counts. We check bridges, roundabouts and narrow sections before the set leaves.',
        'Our drivers specialise in loads that go beyond the standard limits. You know what is happening at every stage.',
      ],
      listy: [
        {
          tytul: 'How we secure the load',
          pozycje: ['Straps and chains', 'Wedges and pads', 'Separate supports for yachts and turbine blades', 'A crane when it is needed: we arrange it'],
        },
      ],
      kafle: 'Choose a load',
      foto: '13',
      punkt: '62% 50%',
    },
    serwis: {
      tytul: 'Service',
      haslo: 'The drive itself is only half the job.',
      akapity: [
        'Before the set moves, someone has to pick the trailer, check the route and get the permits. We do that for you.',
        'One person looks after your job, from the first call to unloading. We keep you posted at every stage.',
      ],
      listy: [
        {
          tytul: 'Before every job',
          pozycje: [
            'A trailer matched to the weight, the size and the access',
            'A route check: bridges, roundabouts and narrow sections',
            'Applications and permits in Poland and in every country along the route',
            'Escorts and, for the largest loads, a police escort',
            'A bridge assessment when the set is too heavy for an ordinary crossing',
          ],
        },
      ],
      kafle: 'What we do for you',
      foto: '33',
      punkt: '45% 45%',
    },
    firma: {
      tytul: 'Company',
      haslo: 'We have the power to be the best.',
      akapity: [
        'We are a transport company. Since 2007 we have carried what will not fit on an ordinary trailer.',
        'We have been investing in our own fleet for years, from curtainsiders to tiefbett trailers. With our network of partners we drive all over Europe.',
        'We drive for large companies and for individual customers.',
      ],
      listy: [],
      kafle: 'Find out more',
      foto: '41',
      punkt: '35% 50%',
    },
  },

  naczepy: {
    standardowe: {
      nazwa: 'Standard trailers',
      znak: '4 types',
      tytul: 'Standard trailers',
      haslo: 'When the load fits the standard limits or sticks out only a little.',
      akapit: 'Three curtain trailers and an open flatbed. Under the curtain there is room for a load up to 3 m wide and 3 m tall.',
      rodziny: ['firanka', 'mega', 'firanka-poszerzana', 'platforma'],
      zestawy: [],
      ladunki: [],
    },
    niskopodwozia: {
      nazwa: 'Low loaders',
      znak: '25–70 t',
      tytul: 'Low loaders',
      haslo: 'A low deck and ramps. The machine drives on under its own power.',
      akapit: 'Six sets from 25 to 70 tonnes, on two to six axles. We match them to the weight and width of the machine.',
      rodziny: ['niskopodwozie'],
      zestawy: ['semi-2', 'nisko-3', 'nisko-4', 'semi-4', 'nisko-5', 'nisko-6'],
      ladunki: ['budowlane', 'rolnicze', 'lesne', 'jachty', 'domy'],
    },
    vario: {
      nazwa: 'Vario',
      znak: '60–80 t',
      tytul: 'Vario trailers',
      haslo: 'A wide, extending deck for heavy and wide loads.',
      akapit: 'Two sets, for 60 and for 80 tonnes, on five or six axles.',
      rodziny: ['vario'],
      zestawy: ['vario-5', 'vario-6'],
      ladunki: [],
    },
    tiefbetty: {
      nazwa: 'Tiefbett',
      znak: '48–75 t',
      tytul: 'Tiefbett trailers',
      haslo: 'A deck lowered between the axles. For tall loads, when every centimetre counts.',
      akapit: 'Three sets from 48 to 75 tonnes. The deck sits a metre above the road or lower.',
      rodziny: ['tiefbett'],
      zestawy: ['tief-4', 'tief-r', 'tief-w'],
      ladunki: ['budowlane', 'rolnicze', 'zbiorniki', 'jachty', 'domy', 'lesne'],
    },
    kesselbrucke: {
      nazwa: 'Kesselbrücke',
      znak: 'up to 100 t',
      tytul: 'Kesselbrücke trailer',
      haslo: 'The tank sits between the beams of the trailer, just above the road.',
      akapit: 'A set on eight axles, for up to 100 tonnes. Width from 3 to 4.8 m.',
      rodziny: ['kesselbrucke'],
      zestawy: ['kessel'],
      ladunki: ['zbiorniki'],
    },
  },
  naczepyWspolne: {
    tabela: 'Sets and payloads',
    typy: 'Trailer types',
    osie: 'Axles',
    ladunki: 'What travels on it',
    inne: 'Other trailers',
    ciezsze: 'Heavier loads, up to 300 t, are priced individually.',
  },

  serwis: {
    doradztwo: {
      nazwa: 'Consulting',
      tytul: 'Consulting and quote',
      haslo: 'Start with your phone number. We will agree the rest on the phone.',
      akapity: [
        'We call back and ask about the size, the weight and the route. If you do not know them, the model of the machine is enough.',
        'We pick the trailer, check the route and name a price. The quote costs nothing.',
      ],
      listy: [
        { tytul: 'What to have at hand', pozycje: PRZEJETE_EN.jakStrona.przygotuj.lista },
        { tytul: 'What the price depends on', pozycje: ['The size and weight of the load', 'The length of the route', 'The type of permit', 'Whether an escort is needed'] },
      ],
      foto: '10',
      punkt: '50% 50%',
    },
    zezwolenia: {
      nazwa: 'Permits',
      tytul: 'We arrange the permits for you',
      haslo: 'Applications, route, escorts and police escort. You do not visit a single office.',
      akapity: [
        'We match the permit to the size, the weight and the roads on the route. We file all the applications, also in every country the set drives through.',
        'For simpler jobs it usually takes a few days. The largest loads need more time, so it pays to get in touch early.',
      ],
      listy: [],
      foto: '8',
      punkt: '40% 50%',
    },
    trasa: {
      nazwa: 'Route',
      tytul: 'We check the route before we leave',
      haslo: 'We know the bridges, roundabouts and narrow sections before the set moves.',
      akapity: [
        'We check bridges, roundabouts, narrow sections and axle load limits. If something is in the way, we plan a detour.',
        'With tall loads every centimetre counts, so we pick the lowest deck.',
      ],
      listy: [
        { tytul: 'What we look at', pozycje: ['Bridges and viaducts', 'Roundabouts and narrow sections', 'Axle load limits', 'Access to the loading and unloading places'] },
        {
          tytul: 'When the set is too heavy or too large',
          pozycje: ['We order a bridge assessment', 'We plan a detour', 'The largest loads follow one precisely defined route'],
        },
      ],
      foto: '52',
      punkt: '45% 55%',
    },
    pilotaz: {
      nazwa: 'Escort',
      tytul: 'An escort drives with us',
      haslo: 'We provide escort vehicles and, for the largest loads, a police escort.',
      akapity: ['Whether an escort is needed depends on the size and weight of the whole set, trailer included. We check it for every job.'],
      listy: [],
      foto: '29',
      punkt: '55% 50%',
    },
    zaladunek: {
      nazwa: 'Loading',
      tytul: 'Loading and securing',
      haslo: 'We coordinate loading and unloading. If needed, we arrange a crane.',
      akapity: [
        'Wheeled and tracked machines drive onto a low trailer over ramps. An open flatbed is loaded from the side or by crane from above.',
        'We secure the load according to its weight and shape. We keep you posted at every stage.',
      ],
      listy: [{ tytul: 'What we secure with', pozycje: ['Straps', 'Chains', 'Wedges', 'Pads', 'Separate supports for yachts and turbine blades'] }],
      foto: '46',
      punkt: '50% 55%',
    },
  },
  pilociTytul: 'When an escort drives with us',
  serwisInne: 'Other services',
  kategorieUwaga: 'What counts is the size of the whole set, trailer included.',

  firmaStrona: {
    dlaczegoTytul: 'Why us',
    kierunkiTytul: 'Where we drive',
    liczbyTytul: 'The company in numbers',
    jak: { nazwa: 'How we work', foto: '63', punkt: '55% 55%' },
    pytania: { nazwa: 'FAQ', foto: '39', punkt: '55% 50%' },
  },

  ladunekStrona: { foto: 'Photos', naczepa: 'Trailers for this load' },
  ladunkiKrotko: {
    budowlane: 'Construction',
    rolnicze: 'Farming',
    zbiorniki: 'Tanks',
    wiatraki: 'Wind',
    jachty: 'Boats',
    domy: 'Homes',
    fabryki: 'Factories',
    lesne: 'Forestry',
  },

  stopka: {
    haslo: 'We have the power to be the best.',
    kontakt: 'Contact',
    prawa: 'Trial site no. 32.',
  },

  ...PRZEJETE_EN,
};
