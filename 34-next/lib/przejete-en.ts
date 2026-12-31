// Teksty przejęte bez zmian ze strony nr 31 (dane naczep, kategorie zezwoleń, pytania, formularz).
// Fakty pochodzą z transportgabarytowy.pl. Progi pilotów są tu bez wysokości, tak jak na stronie nr 31.
import type { PRZEJETE_PL } from './przejete-pl.ts';
export const PRZEJETE_EN: typeof PRZEJETE_PL = {
  "rodziny": {
    "firanka": {
      "nazwa": "Curtainsider / BDE",
      "plakietka": "2.48 × 2.7 m",
      "opis": "An ordinary tarpaulin trailer. For pallets, crates and machines within the standard limits.",
      "dane": [
        "width 2.48 m",
        "height 2.7 m"
      ]
    },
    "mega": {
      "nazwa": "Mega",
      "plakietka": "2.48 × 3.0 m",
      "opis": "A lower floor and three metres of height inside.",
      "dane": [
        "width 2.48 m",
        "height 3.0 m"
      ]
    },
    "firanka-poszerzana": {
      "nazwa": "Extending curtainsider",
      "plakietka": "3.0 × 3.0 m",
      "opis": "It extends sideways. A wide machine travels under the tarpaulin, dry and out of sight.",
      "dane": [
        "width 3.0 m",
        "height 3.0 m"
      ]
    },
    "platforma": {
      "nazwa": "Flatbed 13.6 m",
      "plakietka": "13.6 m",
      "opis": "Open, with no roof or walls. We load it from the side or by crane from above.",
      "dane": [
        "length 13.6 m",
        "width 2.48 m"
      ]
    },
    "niskopodwozie": {
      "nazwa": "Low loader",
      "plakietka": "25–70 t",
      "opis": "A low deck and ramps. An excavator or a tractor drives on under its own power.",
      "dane": [
        "width 2.5–3.4 m",
        "deck from 0.9 m"
      ]
    },
    "vario": {
      "nazwa": "Vario",
      "plakietka": "60–80 t",
      "opis": "A wide, extending deck on five or six axles. For heavy and wide loads.",
      "dane": [
        "width 2.75–3.25 m",
        "deck from 0.94 m"
      ]
    },
    "tiefbett": {
      "nazwa": "Tiefbett",
      "plakietka": "48–75 t",
      "opis": "The deck drops between the axles. For tall loads, when every centimetre counts.",
      "dane": [
        "width 2.75–3.84 m",
        "deck from 0.9 m"
      ]
    },
    "kesselbrucke": {
      "nazwa": "Kesselbrücke",
      "plakietka": "up to 100 t",
      "opis": "The tank sits between the beams of the trailer, just above the road.",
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
    "tytul": "Sets from the lightest to the heaviest",
    "kolumny": [
      "Set",
      "Payload",
      "Width",
      "Deck height"
    ],
    "pokladKrotko": "Deck",
    "uwaga": "Heavier loads, up to 300 t, are priced individually."
  },
  "kategorie": {
    "tytul": "Five permit categories in Poland",
    "sub": "What counts is the size of the whole set, including the trailer.",
    "etykiety": {
      "drogi": "Roads",
      "wydaje": "Issued by"
    },
    "lista": [
      {
        "nr": "I",
        "tytul": "Wide but light",
        "opis": "Up to 3.5 m wide. Length, height and weight within the standard limits.",
        "drogi": "public roads except motorways and expressways",
        "wydaje": "district office (starosta)"
      },
      {
        "nr": "II",
        "tytul": "Slightly too big",
        "opis": "Up to 3.2 m wide, 23 m long and 4.3 m high. Weight within the standard limit.",
        "drogi": "all public roads",
        "wydaje": "district office or customs and tax office"
      },
      {
        "nr": "III",
        "tytul": "Bigger, on national roads",
        "opis": "Up to 3.4 m wide and 4.3 m high. Up to 23 m long, or 30 m with steered axles. Weight within the standard limit.",
        "drogi": "national roads",
        "wydaje": "GDDKiA or customs and tax office"
      },
      {
        "nr": "IV",
        "tytul": "Heavier, up to 60 tonnes",
        "opis": "Dimensions as in category III. On dual-carriageway motorways and expressways up to 4 m wide.",
        "drogi": "all public roads",
        "wydaje": "GDDKiA, the national road authority"
      },
      {
        "nr": "V",
        "tytul": "Everything bigger",
        "opis": "One precisely defined route. The permit is valid for 14 days, or 30 days for several trips.",
        "drogi": "only the route in the permit",
        "wydaje": "GDDKiA or the city president"
      }
    ],
    "zrodlo": "These categories have applied since 13 March 2021. Source:",
    "zrodloNazwa": "Polish Ministry of Infrastructure"
  },
  "piloci": {
    "jeden": {
      "tytul": "One vehicle",
      "opis": "When the set exceeds any one of these values:"
    },
    "dwa": {
      "tytul": "Two vehicles",
      "opis": "In front and behind, when the set exceeds any one of these values:"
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
    "tytul": "How we work",
    "lead": "Six steps and one person who looks after all of them.",
    "plakietki": [
      "Free quote",
      "One contact person",
      "Permits on us",
      "Poland and all of Europe"
    ],
    "kroki": [
      {
        "tytul": "You leave your number",
        "opis": "We call back and ask about the size, the weight and the route. You can also call us right away."
      },
      {
        "tytul": "Choosing the trailer",
        "opis": "We look at the weight, the size and the access. With tall loads every centimetre counts, so we pick the lowest deck."
      },
      {
        "tytul": "Checking the route",
        "opis": "Bridges, roundabouts, narrow sections and axle load limits. If something is in the way, we plan a detour."
      },
      {
        "tytul": "Price and date",
        "opis": "You get a specific price. It depends on the size, weight, distance, type of permit and whether an escort is needed."
      },
      {
        "tytul": "Permits and escorts",
        "opis": "We file the applications and book the escorts. Simple permits usually take a few days, the largest loads need more time."
      },
      {
        "tytul": "Loading, driving, unloading",
        "opis": "We secure the load with straps, chains, wedges and pads. If needed, we arrange a crane. We keep you posted at every stage."
      }
    ],
    "przygotuj": {
      "tytul": "What to have at hand",
      "lista": [
        "What you are moving: name, model and a photo",
        "Length, width and height",
        "Weight including attachments",
        "Loading and unloading places",
        "The date, if you know it",
        "Whether anything can be taken off"
      ],
      "uwaga": "Missing something? No problem. Call us and we will help you work it out."
    }
  },
  "pytaniaStrona": {
    "tytul": "Questions and answers",
    "lead": "Short and to the point. If something is missing, give us a call.",
    "grupy": [
      {
        "nazwa": "Price",
        "lista": [
          {
            "p": "How much does a quote cost?",
            "o": "Nothing. Call us, or leave your number and we will call you back."
          },
          {
            "p": "What does the price depend on?",
            "o": "On the size and weight of the load, the length of the route, the type of permit and whether an escort is needed."
          },
          {
            "p": "What details do you need?",
            "o": "To start with, your phone number is enough. On the phone we will ask about the size, the weight, the loading and unloading places and the date. If you do not know them, tell us the model of the machine."
          },
          {
            "p": "Do you work with private customers?",
            "o": "Yes. We drive for large companies and for individual customers."
          }
        ]
      },
      {
        "nazwa": "Permits",
        "lista": [
          {
            "p": "Does my load need a permit?",
            "o": "It depends on the size and weight of the whole set. We check it for every job and tell you straight away on the phone."
          },
          {
            "p": "How long does a permit take?",
            "o": "For simpler jobs usually a few days. For the largest loads allow more time, so it pays to get in touch early."
          },
          {
            "p": "Who issues the permit?",
            "o": "In Poland, depending on the category, the district office, the customs and tax office, the city president or GDDKiA. We file the applications for you."
          },
          {
            "p": "When is an escort needed?",
            "o": "When the set exceeds 23 m in length, 3.2 m in width or 60 t. Above 30 m, 3.6 m or 80 t there are two escort vehicles."
          },
          {
            "p": "Is an oversize load the same as an abnormal load?",
            "o": "In practice, yes. “Abnormal” is the word used in regulations, “oversize” is what people say."
          }
        ]
      },
      {
        "nazwa": "Transport",
        "lista": [
          {
            "p": "How large a load can you take?",
            "o": "Up to 300 tonnes and 6.5 m wide. The set and the route decide in the end, so send us the size and we will check."
          },
          {
            "p": "How do you secure the load?",
            "o": "With straps, chains, wedges and pads, depending on the weight and shape. Yachts and turbine blades get their own supports."
          },
          {
            "p": "Do you help with loading?",
            "o": "Yes, we coordinate loading and unloading and, if needed, arrange a crane."
          },
          {
            "p": "What trailers do you have?",
            "o": "Curtainsiders and BDE, mega trailers, extending curtainsiders, flatbeds, low loaders, vario, tiefbett and Kesselbrücke. We match them to the load and the route."
          }
        ]
      },
      {
        "nazwa": "Abroad and the company",
        "lista": [
          {
            "p": "Do you bring machines from abroad?",
            "o": "Yes, regularly from England, Germany, Scandinavia and the East. With our network of partners we drive all over Europe."
          },
          {
            "p": "Can you collect a machine from an auction?",
            "o": "Yes, we collect machines from auctions and dealers all over Europe."
          },
          {
            "p": "How long have you been in business?",
            "o": "Since 2007. Over that time we have built our own fleet and a network of partners in Europe."
          }
        ]
      }
    ]
  },
  "dlaczego": [
    {
      "ikona": "kalendarz",
      "tytul": "Since 2007",
      "opis": "Every job like this is different, so each one gets its own plan."
    },
    {
      "ikona": "naczepa",
      "tytul": "Our own trailers",
      "opis": "We have been investing in our own fleet for years, from curtainsiders to tiefbett trailers."
    },
    {
      "ikona": "kierownica",
      "tytul": "Oversize drivers",
      "opis": "They specialise in loads that go beyond the standard limits."
    },
    {
      "ikona": "rozmowa",
      "tytul": "Always in touch",
      "opis": "You know what is happening at every stage, from loading to unloading."
    }
  ],
  "liczby": {
    "tytul": "The company in numbers",
    "lista": [
      {
        "liczba": "300 t",
        "opis": "carried by our largest set"
      },
      {
        "liczba": "6.5 m",
        "opis": "is how wide a load can be"
      },
      {
        "liczba": "16",
        "opis": "types of sets to choose from"
      },
      {
        "liczba": "2007",
        "opis": "is the year we hit the road"
      }
    ],
    "kierunkiTytul": "Where we drive",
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
    "tytul": "Let’s talk about your load",
    "lead": "Call, write or leave your number. The quote is free.",
    "dane": "The phone is fastest",
    "telefon": "Phone",
    "mail": "E-mail",
    "adres": "Head office",
    "kierunki": "We drive to",
    "kierunkiOpis": "Poland, Germany, England, Scandinavia, the East and all of Europe"
  },
  "form": {
    "tytul": "We will call you",
    "tekst": "Leave your number and we will ask about the rest.",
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
    "drobne": "Your phone number is enough. We will settle the details on the call. The quote is free.",
    "oddzwonimy": "We will call you back on {tel} with the quote.",
    "jeszcze": "Send another request",
    "dalejTytul": "What happens next?",
    "dalej": [
      {
        "tytul": "We call back",
        "opis": "We ask about the load and the route."
      },
      {
        "tytul": "We choose the set",
        "opis": "Trailer, permits, escort and route."
      },
      {
        "tytul": "We give the price",
        "opis": "A specific amount. The quote costs nothing."
      }
    ],
    "wolisz": "Prefer to talk right away?",
    "linkWPasie": "Prefer to give dimensions and the route?",
    "linkWPasieNapis": "Fill in the quote form"
  },
  "usluga": {
    "skrot": "At a glance",
    "przewozimy": "What we carry",
    "kroki": "How we do it",
    "pamietaj": "Keep in mind",
    "pytania": "Questions about this transport",
    "inne": "Other loads",
    "zdjecie": "Photo",
    "pytajTelefon": "Call and ask"
  }
};
