// Eight load-type pages in English. Figures (2.55 m, 4 m, 40 t, 16.5 m) match the Permits section.
// Draft copy: to be checked with the company and by a native speaker.
import type { Usluga } from './typy';

export const USLUGI_EN: Usluga[] = [
  {
    klucz: 'rolnicze',
    nazwa: 'Agricultural machinery',
    kafel: 'Combines, tractors, seeders and sprayers – safely and on time.',
    kafelFoto: '49',
    kafelAlt: 'Yellow agricultural machine on a red trailer',
    lead:
      'Combines, tractors and tillage machines are often moved in the busy season, so we set the date early. Many of them are wider than 2.55 m, so we check the route before we leave.',
    tloFoto: '63',
    tloAlt: 'Green combine harvester on a low-loader',
    trescFoto: '69',
    trescAlt: 'Yellow and blue combine harvester on a red truck',
    przewozimy: [
      'Grain and maize combines',
      'Tractors with attached machines',
      'Seeders, ploughs and harrows',
      'Balers and collecting trailers',
      'Sprayers and spreaders',
    ],
    jak: [
      {
        tytul: 'Date before the season',
        opis: 'At harvest or sowing time machines are needed right away. We confirm the date early so the permits are ready in time.',
      },
      {
        tytul: 'Route through villages and roads',
        opis: 'We check bridges, overpasses and narrow sections. If needed, we choose another road.',
      },
      {
        tytul: 'Loading and securing',
        opis: 'We set the machine on the trailer and secure it as its manual requires, then check that nothing has shifted after delivery.',
      },
    ],
    uwaga:
      'Give us the machine dimensions in transport, not only at work. Many machines fold up for the trip, and then they are smaller.',
  },
  {
    klucz: 'lesne',
    nazwa: 'Forestry machinery',
    kafel: 'Harvesters, forwarders and chippers on low-loaders.',
    kafelFoto: '37',
    kafelAlt: 'Green tracked tractor on a trailer behind a grey truck',
    lead:
      'Harvesters, forwarders and chippers travel on forest roads and rough ground. We match the trailer to the machine’s weight and the road’s load capacity, because not every route can take it.',
    tloFoto: '37',
    tloAlt: 'Green tracked tractor on a trailer behind a grey truck',
    trescFoto: null,
    trescAlt: '',
    przewozimy: [
      'Harvesters and forwarders',
      'Chippers and wood chippers',
      'Tracked and skidding tractors',
      'Harvester heads and attachments',
    ],
    jak: [
      {
        tytul: 'Axle load',
        opis: 'With heavy machines the load per axle matters. We check the route and bridges before we set the price.',
      },
      {
        tytul: 'Narrow access roads',
        opis: 'Before the move we check the road width and the turning radius. On winding sections we drive slowly, with a pilot car if needed.',
      },
      {
        tytul: 'Loading on a hardstanding',
        opis: 'Loading works best on a paved yard. If there is none, we agree the place and access with you before the set arrives.',
      },
    ],
    uwaga:
      'Give us the machine weight with its attachment. The bare machine weighs less, and that changes the set we need.',
  },
  {
    klucz: 'wiatraki',
    nazwa: 'Wind turbine parts',
    kafel: 'Blades, tower sections and nacelles for wind power plants.',
    kafelFoto: '14',
    kafelAlt: 'Wind turbine blade on a trailer by a stone house',
    lead:
      'Blades, tower sections and nacelles travel on long trailers with a steered rear axle. That makes it easier to take tight bends and pass through villages.',
    tloFoto: '19',
    tloAlt: 'Wind turbine blade on a red modular trailer by a brick building',
    trescFoto: '22',
    trescAlt: 'White wind turbine tower section against a blue sky',
    przewozimy: [
      'Rotor blades',
      'Tower sections',
      'Nacelles and hubs',
      'Service parts for wind power plants',
    ],
    jak: [
      {
        tytul: 'Long trailer and turning',
        opis: 'A blade is long, so the turning radius matters. We choose a trailer with a steered axle and check every bend on the route.',
      },
      {
        tytul: 'Support and fixing',
        opis: 'Blades and sections are fixed on supports shaped for them, so the surface is not damaged.',
      },
      {
        tytul: 'Through towns',
        opis: 'At roundabouts and narrow streets we choose a detour or plan the drive for quieter hours.',
      },
    ],
    uwaga:
      'A blade often sticks out well beyond the trailer, at the front or the back. Always give us the length of the whole load, not only the trailer.',
  },
  {
    klucz: 'zbiorniki',
    nazwa: 'Tanks and silos',
    kafel: 'Tanks, tankers and silos with large diameters.',
    kafelFoto: '76',
    kafelAlt: 'White silo on a trailer',
    lead:
      'Large-diameter tanks, tankers and silos travel on low-loaders and Kesselbrücke trailers. A diameter above 2.55 m needs a permit, and carrying dangerous goods needs extra certification.',
    tloFoto: '35',
    tloAlt: 'Large tank on a trailer at night',
    trescFoto: '6',
    trescAlt: 'Grey tank on a trailer behind a blue DAF truck',
    przewozimy: [
      'Steel and stainless tanks',
      'Tankers',
      'Silos and hoppers',
      'Columns and reactors',
      'Process containers',
    ],
    jak: [
      {
        tytul: 'Diameter and weight',
        opis: 'Give us the diameter, height and weight of the tank. These decide the trailer, the number of supports and whether a permit is needed.',
      },
      {
        tytul: 'Supports under the tank',
        opis: 'The tank rests on supports that spread the weight. We match their number to the length and weight.',
      },
      {
        tytul: 'Bridges and overpasses',
        opis: 'Tall tanks often need a detour. We check overpasses, roundabouts and power lines along the whole route.',
      },
    ],
    uwaga:
      'If the tank held dangerous goods, tell us before the quote. We cannot give a price without that information.',
  },
  {
    klucz: 'jachty',
    nazwa: 'Boats and yachts',
    kafel: 'Careful transport of yachts and boats within Poland and from abroad.',
    kafelFoto: '67',
    kafelAlt: 'White motorboat on a red trailer',
    lead:
      'Yachts, motorboats and small boats travel on trailers. The height with the mast decides which bridges and power lines the route can take, so we need the dimensions and ideally a photo.',
    tloFoto: '71',
    tloAlt: 'White sailing yacht on a trailer',
    trescFoto: '94',
    trescAlt: 'Red truck with a motorboat on a long trailer',
    przewozimy: [
      'Sailing yachts with masts',
      'Motorboats and fishing boats',
      'Boats imported from abroad',
      'Transport to a harbour, yard or winter storage',
    ],
    jak: [
      {
        tytul: 'Height with the mast',
        opis: 'We measure the height with the mast, because it decides the overpasses and the route. A boat can be low on its own and still exceed the limit with its mast.',
      },
      {
        tytul: 'Protecting the hull',
        opis: 'We strap and support the boat so the hull is not stressed while driving.',
      },
      {
        tytul: 'Pick-up and delivery',
        opis: 'We agree the pick-up time and the drop-off place with you, so the boat does not wait in the yard.',
      },
    ],
    uwaga:
      'A mast over 4 m is oversize. Give us the height with the mast, even if the boat is already on its trailer.',
  },
  {
    klucz: 'domy',
    nazwa: 'Modular houses',
    kafel: 'Modules for houses, containers and pavilions of non-standard width.',
    kafelFoto: '42',
    kafelAlt: 'White house module on a low-loader at sunset',
    lead:
      'We move house modules, containers and pavilions whole. A module wider than 2.55 m needs a permit and a route check. We plan the narrow access to the plot separately.',
    tloFoto: '26',
    tloAlt: 'Grey house module on a blue truck on the motorway',
    trescFoto: null,
    trescAlt: '',
    przewozimy: [
      'Residential modules with fittings',
      'Cabins and pavilions',
      'Containers and site offices',
      'Objects of non-standard width',
    ],
    jak: [
      {
        tytul: 'Dimensions of each module',
        opis: 'We need the size of each module separately. The width decides the permit and whether the route has to change.',
      },
      {
        tytul: 'Access to the plot',
        opis: 'We check that the road and the gate take the module. On narrow streets we agree the arrival time in advance.',
      },
      {
        tytul: 'Crane and installation',
        opis: 'We agree with the installation crew when the module arrives, so the crane is ready.',
      },
    ],
    uwaga:
      'Modules often have parts that stick out, such as a terrace or an eave. Give us the size with those parts, not only the box.',
  },
  {
    klucz: 'fabryki',
    nazwa: 'Factory relocation',
    kafel: 'Production lines and industrial machines, from dismantling to installation.',
    kafelFoto: '15',
    kafelAlt: 'Large transformer on a modular trailer',
    lead:
      'We move production lines and industrial machines from one plant to another. We start with dismantling and finish with the setup in the new place.',
    tloFoto: '15',
    tloAlt: 'Transformer on a modular trailer',
    trescFoto: '89',
    trescAlt: 'Large blue industrial ring on a modular trailer',
    przewozimy: [
      'Production lines and their parts',
      'Transformers and switchgear',
      'Presses, lathes and machine tools',
      'Steel structures and beams',
      'Fittings from halls and warehouses',
    ],
    jak: [
      {
        tytul: 'Moving plan',
        opis: 'We set the order of dismantling and the dates, so that production stops for as short a time as possible.',
      },
      {
        tytul: 'Dismantling and labelling',
        opis: 'We take machines apart, label and secure them. We record what stood where, so they are easier to reassemble.',
      },
      {
        tytul: 'Transport and setup',
        opis: 'Each part travels on a trailer matched to its size and weight. On site we help with the setup.',
      },
    ],
    uwaga:
      'Agree permits and transport dates before dismantling starts. Changes later cost time and money.',
  },
  {
    klucz: 'budowlane',
    nazwa: 'Construction machinery',
    kafel: 'Excavators, loaders, bulldozers, crushers, cranes and drilling rigs.',
    kafelFoto: '81',
    kafelAlt: 'Yellow tracked excavator on a low-loader',
    lead:
      'We move excavators, loaders, bulldozers, crushers, cranes and drilling rigs on low-loaders. The arm is folded for transport, and the height after folding decides whether the move needs a permit.',
    tloFoto: '81',
    tloAlt: 'Yellow tracked excavator on a low-loader',
    trescFoto: '91',
    trescAlt: 'Yellow articulated dump truck on a low-loader',
    przewozimy: [
      'Excavators and loaders',
      'Bulldozers and graders',
      'Self-propelled cranes',
      'Crushers and drilling rigs',
      'Rollers and road machines',
    ],
    jak: [
      {
        tytul: 'Height after folding',
        opis: 'We fold the arm and attachments for the trip. We check that the set stays within the height limit.',
      },
      {
        tytul: 'Loading up ramps',
        opis: 'Tracked machines drive onto the trailer up ramps. Wheels and protruding parts are secured against movement.',
      },
      {
        tytul: 'Weight and access',
        opis: 'A heavy machine needs a trailer with enough axles. We also check access to the building site.',
      },
    ],
    uwaga:
      'A height over 4 m and a weight over 40 t are oversize. Give us the dimensions after folding and the weight with attachments.',
  },
];
