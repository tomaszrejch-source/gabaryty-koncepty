// Wersja angielska. Teksty strony nr 32: naczepy, kategorie zezwoleń, przebieg zlecenia, pytania, liczby, kontakt i formularze.
// Fakty i liczby pochodzą z transportgabarytowy.pl i są takie same na wszystkich stronach próbnych.
// Zdania są napisane osobno dla tej strony (1.01.2027), żeby strony 31–34 nie powtarzały tych samych tekstów.
export const PRZEJETE_EN = {
  "rodziny": {
    "firanka": {
      "nazwa": "Curtainsider / BDE",
      "plakietka": "2.48 × 2.7 m",
      "opis": "A standard tarpaulin trailer. It takes pallets, crates and machines of standard size.",
      "dane": [
        "width 2.48 m",
        "height 2.7 m"
      ]
    },
    "mega": {
      "nazwa": "Mega",
      "plakietka": "2.48 × 3.0 m",
      "opis": "A lowered floor and three metres of headroom inside.",
      "dane": [
        "width 2.48 m",
        "height 3.0 m"
      ]
    },
    "firanka-poszerzana": {
      "nazwa": "Extending curtainsider",
      "plakietka": "3.0 × 3.0 m",
      "opis": "It widens to the sides. A wide machine stays under the tarpaulin: dry and out of view.",
      "dane": [
        "width 3.0 m",
        "height 3.0 m"
      ]
    },
    "platforma": {
      "nazwa": "Flatbed 13.6 m",
      "plakietka": "13.6 m",
      "opis": "No roof and no walls. Loading from the side or by crane from above.",
      "dane": [
        "length 13.6 m",
        "width 2.48 m"
      ]
    },
    "niskopodwozie": {
      "nazwa": "Low loader",
      "plakietka": "25–70 t",
      "opis": "A low deck with ramps at the rear. An excavator or tractor drives on unaided.",
      "dane": [
        "width 2.5–3.4 m",
        "deck from 0.9 m"
      ]
    },
    "vario": {
      "nazwa": "Vario",
      "plakietka": "60–80 t",
      "opis": "An extending wide deck on five or six axles. Built for heavy, wide loads.",
      "dane": [
        "width 2.75–3.25 m",
        "deck from 0.94 m"
      ]
    },
    "tiefbett": {
      "nazwa": "Tiefbett",
      "plakietka": "48–75 t",
      "opis": "A deck dropped between the axles. Chosen when centimetres of height decide whether the load gets through.",
      "dane": [
        "width 2.75–3.84 m",
        "deck from 0.9 m"
      ]
    },
    "kesselbrucke": {
      "nazwa": "Kesselbrücke",
      "plakietka": "up to 100 t",
      "opis": "The tank rests between the trailer beams, low above the roadway.",
      "dane": [
        "width 3.0–4.8 m",
        "deck from 0.8 m"
      ]
    }
  },
  "zestawy": {
    "semi-2": "Two-axle semi low loader",
    "nisko-3": "Three-axle low loader",
    "nisko-4": "Four-axle low loader",
    "semi-4": "Four-axle semi, high deck",
    "tief-4": "Four-axle tiefbett",
    "tief-r": "Extending tiefbett",
    "nisko-5": "Five-axle low loader",
    "vario-5": "Five-axle vario, extending width",
    "nisko-6": "Six-axle low loader",
    "tief-w": "Tiefbett with dolly",
    "vario-6": "Six-axle Vario Max",
    "kessel": "Kesselbrücke"
  },
  "tabela": {
    "tytul": "Sets by payload, ascending",
    "kolumny": [
      "Set",
      "Payload",
      "Width",
      "Deck height"
    ],
    "pokladKrotko": "Deck",
    "uwaga": "Heavier loads, up to 300 t, are quoted case by case."
  },
  "kategorie": {
    "tytul": "Permit categories in Poland: I to V",
    "sub": "The category is decided by the size of the whole set, trailer included.",
    "etykiety": {
      "drogi": "Roads",
      "wydaje": "Issued by"
    },
    "lista": [
      {
        "nr": "I",
        "tytul": "Width only",
        "opis": "Width up to 3.5 m. Length, height and weight without any excess.",
        "drogi": "public roads, motorways and expressways excluded",
        "wydaje": "district office (starosta)"
      },
      {
        "nr": "II",
        "tytul": "Minor excess",
        "opis": "Width up to 3.2 m, length up to 23 m, height up to 4.3 m. Weight without any excess.",
        "drogi": "all public roads",
        "wydaje": "district office or customs and tax office"
      },
      {
        "nr": "III",
        "tytul": "Larger size, national roads",
        "opis": "Width up to 3.4 m, height up to 4.3 m. Length up to 23 m, or 30 m with steered axles. Weight without any excess.",
        "drogi": "national roads",
        "wydaje": "GDDKiA or customs and tax office"
      },
      {
        "nr": "IV",
        "tytul": "Weight up to 60 tonnes",
        "opis": "Dimensions identical to category III. On dual-carriageway motorways and expressways, width up to 4 m.",
        "drogi": "all public roads",
        "wydaje": "GDDKiA, the national road authority"
      },
      {
        "nr": "V",
        "tytul": "Above all thresholds",
        "opis": "One route, fixed section by section. Permit validity: 14 days, or 30 days for several trips.",
        "drogi": "solely the route in the permit",
        "wydaje": "GDDKiA or the city president"
      }
    ],
    "zrodlo": "This division into categories has applied since 13 March 2021. Source:",
    "zrodloNazwa": "Polish Ministry of Infrastructure"
  },
  "piloci": {
    "jeden": {
      "tytul": "One vehicle",
      "opis": "Required when the set exceeds at least one of these values:"
    },
    "dwa": {
      "tytul": "Two vehicles",
      "opis": "Ahead of the set and behind it, when at least one of these values is exceeded:"
    },
    "nazwy": [
      "length",
      "width",
      "total weight"
    ],
    "progi1": [
      "23 m",
      "3.2 m",
      "60 t"
    ],
    "progi2": [
      "30 m",
      "3.6 m",
      "80 t"
    ]
  },
  "jakStrona": {
    "tytul": "How a job runs",
    "lead": "Six stages. One coordinator watches over all of them.",
    "plakietki": [
      "No-charge quote",
      "One coordinator",
      "We handle the permits",
      "Poland and the rest of Europe"
    ],
    "kroki": [
      {
        "tytul": "Enquiry",
        "opis": "We call with questions about the size, weight and route. You can also ring us straight away."
      },
      {
        "tytul": "Trailer",
        "opis": "Weight, size and access decide. A tall load goes on the lowest deck, because centimetres count here."
      },
      {
        "tytul": "Route",
        "opis": "We check bridges, roundabouts, narrow sections and permitted axle loads. An obstacle means a detour."
      },
      {
        "tytul": "Quote and date",
        "opis": "We give one specific amount. It is made up of the size, weight, distance, type of permit and an escort, if needed."
      },
      {
        "tytul": "Permits, escorts",
        "opis": "We file the applications and we book the escorts. A simple permit: usually a few days. The largest loads: longer."
      },
      {
        "tytul": "Loading, transit, unloading",
        "opis": "Straps, chains, wedges and pads hold the load. We arrange a crane when one is needed. We report on every stage as it happens."
      }
    ],
    "przygotuj": {
      "tytul": "Details needed for a quote",
      "lista": [
        "Type of load: name, model, photo",
        "Dimensions: length, width, height",
        "Weight with attachments",
        "Loading address and unloading address",
        "Date, if known",
        "Parts that can be removed"
      ],
      "uwaga": "Some details missing? A phone call is enough, we will work out the rest together."
    }
  },
  "pytaniaStrona": {
    "tytul": "Frequent questions",
    "lead": "Brief answers to the most common questions. For the rest, call us.",
    "grupy": [
      {
        "nazwa": "Price",
        "lista": [
          {
            "p": "Is the quote paid?",
            "o": "No. The quote is free: a call or a number left with us is enough."
          },
          {
            "p": "What makes up the price?",
            "o": "The size and weight of the load, the length of the route, the type of permit and an escort, if one is required."
          },
          {
            "p": "What details are needed?",
            "o": "To begin with: a phone number. On the call we establish the size, the weight, the loading and unloading addresses and the date. Without dimensions, the model of the machine will do."
          },
          {
            "p": "Do you serve private customers?",
            "o": "Yes. We carry loads for large companies and for private individuals alike."
          }
        ]
      },
      {
        "nazwa": "Permits",
        "lista": [
          {
            "p": "When does a load need a permit?",
            "o": "The size and weight of the whole set settle it. We verify them for every job, and the answer comes in the very first call."
          },
          {
            "p": "How long is the wait for a permit?",
            "o": "Simpler trips: usually a few days. The largest loads: longer, so it is worth sending the enquiry in advance."
          },
          {
            "p": "Which office issues the permit?",
            "o": "In Poland it depends on the category: the district office, the customs and tax office, the city president or GDDKiA. We file the applications."
          },
          {
            "p": "When does a set travel with an escort?",
            "o": "Above 23 m in length, 3.2 m in width or 60 t: one escort. Above 30 m, 3.6 m or 80 t: two escort vehicles."
          },
          {
            "p": "Oversize load and abnormal load: what is the difference?",
            "o": "Practically none. “Abnormal” is the term from the regulations, “oversize” is the everyday word."
          }
        ]
      },
      {
        "nazwa": "Transport",
        "lista": [
          {
            "p": "What are the maximum size and weight of a load?",
            "o": "Up to 300 tonnes and up to 6.5 m wide. In the end the set and the route decide whether it can go, so we check every load by its dimensions."
          },
          {
            "p": "What do you secure the load with?",
            "o": "Straps, chains, wedges and pads: the choice depends on weight and shape. Yachts and turbine blades go on supports of their own."
          },
          {
            "p": "Do you organise loading?",
            "o": "Yes. We coordinate loading and unloading and, where needed, arrange for a crane as well."
          },
          {
            "p": "What trailers do you run?",
            "o": "Curtainsiders and BDE, mega trailers, extending curtainsiders, flatbeds, low loaders, vario, tiefbett and Kesselbrücke. The choice depends on the load and the route."
          }
        ]
      },
      {
        "nazwa": "Abroad and the company",
        "lista": [
          {
            "p": "Do you bring in machines from abroad?",
            "o": "Yes. Our regular directions are England, Germany, Scandinavia and the East, and a network of partners lets us drive all over Europe."
          },
          {
            "p": "Do you collect machines from auctions?",
            "o": "Yes. We handle collection from auctions and dealers’ yards all over Europe."
          },
          {
            "p": "How long has the company been operating?",
            "o": "Since 2007. In that time we have built up our own fleet and a network of partners in Europe."
          }
        ]
      }
    ]
  },
  "dlaczego": [
    {
      "ikona": "kalendarz",
      "tytul": "On the road since 2007",
      "opis": "No abnormal load is typical. Each has its own plan."
    },
    {
      "ikona": "naczepa",
      "tytul": "Our own fleet",
      "opis": "We have been expanding the fleet for years: from curtainsiders to tiefbett trailers."
    },
    {
      "ikona": "kierownica",
      "tytul": "Practised drivers",
      "opis": "Day in, day out they carry loads bigger than the standard allows."
    },
    {
      "ikona": "rozmowa",
      "tytul": "Running updates",
      "opis": "From loading to unloading it is clear what stage the transport is at."
    }
  ],
  "liczby": {
    "tytul": "The numbers",
    "lista": [
      {
        "liczba": "300 t",
        "opis": "payload of the largest set"
      },
      {
        "liczba": "6.5 m",
        "opis": "maximum load width"
      },
      {
        "liczba": "16",
        "opis": "types of sets"
      },
      {
        "liczba": "2007",
        "opis": "the year we started driving"
      }
    ],
    "kierunkiTytul": "Destinations",
    "kierunki": [
      "Poland",
      "Germany",
      "England",
      "Scandinavia",
      "the East",
      "all of Europe"
    ]
  },
  "kontaktStrona": {
    "tytul": "Contact us about a transport",
    "lead": "Phone, e-mail or the number form. The quote costs nothing.",
    "dane": "Contact details",
    "telefon": "Phone",
    "mail": "E-mail",
    "adres": "Head office",
    "kierunki": "We drive to",
    "kierunkiOpis": "Poland, Germany, England, Scandinavia, the East and the rest of Europe"
  },
  "form": {
    "tytul": "We call back",
    "tekst": "A number is enough. We will ask for the details on the call.",
    "wyslij": "Call me back",
    "zamknij": "Close",
    "telefon": "Phone number",
    "telefonPodp": "+44 7700 900123",
    "pulapka": "Leave this empty",
    "wysylam": "Sending…",
    "dziekujemy": "Thank you!",
    "oddzwonimy": "We will call you back on {tel}.",
    "jeszcze": "Enter a different number",
    "blad": "It could not be sent. Check your internet connection and try again or",
    "bladMail": "send it by e-mail"
  },
  "wycena": {
    "zakladka": "Quote",
    "nazwa": "Transport quote",
    "przycisk": "Free quote",
    "formTytul": "Quote request",
    "ladunekTytul": "Load",
    "trasaTytul": "Route",
    "kontaktTytul": "Contact",
    "opis": "Cargo",
    "opisPodp": "e.g. excavator, tank, yacht",
    "waga": "Weight (t)",
    "wagaPodp": "e.g. 20",
    "dlugosc": "Length (m)",
    "dlugoscPodp": "e.g. 12.5",
    "szerokosc": "Width (m)",
    "szerokoscPodp": "e.g. 3",
    "wysokosc": "Height (m)",
    "wysokoscPodp": "e.g. 3.2",
    "zaladunek": "From",
    "rozladunek": "To",
    "miejscePodp": "country, postcode, city",
    "termin": "Loading date",
    "terminPodp": "e.g. 15.01.2027",
    "imie": "Full name",
    "firma": "Company",
    "email": "E-mail",
    "wymagany": "required",
    "uwagi": "Additional notes",
    "uwagiPodp": "e.g. difficult access, loading hours",
    "wyslij": "Send request",
    "drobne": "Only the phone number is mandatory. The other details can be filled in on the call. The quote is free.",
    "oddzwonimy": "We will call you back on {tel} with the quote.",
    "jeszcze": "Send another request",
    "dalejTytul": "After you send it",
    "dalej": [
      {
        "tytul": "A call from us",
        "opis": "We complete the details of the load and the route."
      },
      {
        "tytul": "Choosing the set",
        "opis": "We settle the trailer, permits, escorts and route."
      },
      {
        "tytul": "Price",
        "opis": "One specific amount. The quote itself is free."
      }
    ],
    "wolisz": "Quicker by phone?",
    "linkWPasie": "Have the dimensions and the route?",
    "linkWPasieNapis": "Fill in the quote form"
  },
  "usluga": {
    "skrot": "Transport data",
    "przewozimy": "What we transport",
    "kroki": "How the transport runs",
    "pamietaj": "Important",
    "pytania": "Common questions about this load",
    "inne": "Other cargo",
    "zdjecie": "Photo",
    "pytajTelefon": "Ask by phone"
  }
};
