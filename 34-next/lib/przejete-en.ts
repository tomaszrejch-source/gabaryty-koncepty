// Wersja angielska. Teksty strony nr 34: naczepy, kategorie zezwoleń, przebieg zlecenia, pytania, liczby, kontakt i formularze.
// Fakty i liczby pochodzą z transportgabarytowy.pl i są takie same na wszystkich stronach próbnych.
// Zdania są napisane osobno dla tej strony (1.01.2027), żeby strony 31–34 nie powtarzały tych samych tekstów.
export const PRZEJETE_EN = {
  "rodziny": {
    "firanka": {
      "nazwa": "Curtainsider / BDE",
      "plakietka": "2.48 × 2.7 m",
      "opis": "The classic curtainsider. It is all you need when your pallets, crates or machine fit the standard limits.",
      "dane": [
        "width 2.48 m",
        "height 2.7 m"
      ]
    },
    "mega": {
      "nazwa": "Mega",
      "plakietka": "2.48 × 3.0 m",
      "opis": "Thanks to the lower floor you get three metres of height inside.",
      "dane": [
        "width 2.48 m",
        "height 3.0 m"
      ]
    },
    "firanka-poszerzana": {
      "nazwa": "Extending curtainsider",
      "plakietka": "3.0 × 3.0 m",
      "opis": "We extend it sideways and your wide machine travels dry, sheltered by the tarpaulin.",
      "dane": [
        "width 3.0 m",
        "height 3.0 m"
      ]
    },
    "platforma": {
      "nazwa": "Flatbed 13.6 m",
      "plakietka": "13.6 m",
      "opis": "An open trailer without walls or a roof. Your load comes on from the side or is lifted on by crane.",
      "dane": [
        "length 13.6 m",
        "width 2.48 m"
      ]
    },
    "niskopodwozie": {
      "nazwa": "Low loader",
      "plakietka": "25–70 t",
      "opis": "A low trailer with ramps. Your excavator or tractor simply drives onto it.",
      "dane": [
        "width 2.5–3.4 m",
        "deck from 0.9 m"
      ]
    },
    "vario": {
      "nazwa": "Vario",
      "plakietka": "60–80 t",
      "opis": "For your heavy, wide load: an extending deck on five or six axles.",
      "dane": [
        "width 2.75–3.25 m",
        "deck from 0.94 m"
      ]
    },
    "tiefbett": {
      "nazwa": "Tiefbett",
      "plakietka": "48–75 t",
      "opis": "The deck drops low between the axles, so a tall load gains precious centimetres.",
      "dane": [
        "width 2.75–3.84 m",
        "deck from 0.9 m"
      ]
    },
    "kesselbrucke": {
      "nazwa": "Kesselbrücke",
      "plakietka": "up to 100 t",
      "opis": "The tank rides between the trailer beams, very low above the road.",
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
    "tytul": "Sets at a glance: lightest to heaviest",
    "kolumny": [
      "Set",
      "Payload",
      "Width",
      "Deck height"
    ],
    "pokladKrotko": "Deck",
    "uwaga": "Is your load heavier? Up to 300 t we price it separately."
  },
  "kategorie": {
    "tytul": "Five categories in Poland, one for your load",
    "sub": "Remember that it is about the size of the whole set, not just the load.",
    "etykiety": {
      "drogi": "Roads",
      "wydaje": "Issued by"
    },
    "lista": [
      {
        "nr": "I",
        "tytul": "When the load is only wide",
        "opis": "When the set is up to 3.5 m wide and its length, height and weight are within the limits.",
        "drogi": "public roads, but not motorways or expressways",
        "wydaje": "district office (starosta)"
      },
      {
        "nr": "II",
        "tytul": "When the set is slightly too big",
        "opis": "When the set is up to 3.2 m wide, up to 23 m long and up to 4.3 m high, and its weight is within the limit.",
        "drogi": "all public roads",
        "wydaje": "district office or customs and tax office"
      },
      {
        "nr": "III",
        "tytul": "A bigger load on national roads",
        "opis": "When the set is up to 3.4 m wide and up to 4.3 m high. Length is 23 m, or 30 m with steered axles. Weight is within the limit.",
        "drogi": "national roads",
        "wydaje": "GDDKiA or customs and tax office"
      },
      {
        "nr": "IV",
        "tytul": "When the set weighs up to 60 tonnes",
        "opis": "Dimensions as in category III, and on a dual-carriageway motorway or expressway you may be up to 4 m wide.",
        "drogi": "all public roads",
        "wydaje": "GDDKiA, the national road authority"
      },
      {
        "nr": "V",
        "tytul": "When the load goes beyond all of the above",
        "opis": "You get a permit for one strictly defined route. You have 14 days for the trip, or 30 days for several trips.",
        "drogi": "only the route stated in the permit",
        "wydaje": "GDDKiA or the city president"
      }
    ],
    "zrodlo": "These categories have been in force since 13 March 2021. Source:",
    "zrodloNazwa": "Polish Ministry of Infrastructure"
  },
  "piloci": {
    "jeden": {
      "tytul": "One vehicle",
      "opis": "You need one when the set exceeds any of these values:"
    },
    "dwa": {
      "tytul": "Two vehicles",
      "opis": "They drive ahead of the set and behind it when it exceeds any of these values:"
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
    "tytul": "How working with us goes",
    "lead": "From the first call to unloading in six steps, with one coordinator on your side.",
    "plakietki": [
      "A free quote",
      "Your single contact",
      "Permits off your plate",
      "In Poland and across Europe"
    ],
    "kroki": [
      {
        "tytul": "You get in touch",
        "opis": "You leave your number and we call to ask about the size, weight and route. Do not want to wait? Call right away."
      },
      {
        "tytul": "We choose your trailer",
        "opis": "We check the weight, the size and the access to your site. When a load is tall, we give it the lowest deck, because every centimetre matters."
      },
      {
        "tytul": "We plan the trip",
        "opis": "Before we set off we know where the bridges, roundabouts, narrow sections and axle load limits are. If there is an obstacle, we take the set around it."
      },
      {
        "tytul": "You get the price and date",
        "opis": "You learn a specific price. We work it out from the size, weight, distance, type of permit and whether you need an escort."
      },
      {
        "tytul": "We take on the paperwork",
        "opis": "You do not fill in a single form: we file them and book the escorts. Simple permits are usually ready within a few days, the largest loads need more time."
      },
      {
        "tytul": "Your load sets off",
        "opis": "We secure your load with straps, chains, wedges and pads and, when needed, arrange a crane. You know what is happening all the way."
      }
    ],
    "przygotuj": {
      "tytul": "Good to know before you call",
      "lista": [
        "What we are to move: name, model, photo",
        "Length, width and height of the load",
        "How much it weighs, attachments included",
        "Where from and where to",
        "When you need it done",
        "Whether you can take anything off or fold it"
      ],
      "uwaga": "Something missing? No worries, just call. We will get there on the phone."
    }
  },
  "pytaniaStrona": {
    "tytul": "Got a question? Check here",
    "lead": "Straight answers. Your question is not here? Give us a call.",
    "grupy": [
      {
        "nazwa": "Price",
        "lista": [
          {
            "p": "Do I have to pay for a quote?",
            "o": "No, not a penny. Call us, or leave your number and wait for our call."
          },
          {
            "p": "Why do transport prices differ?",
            "o": "Because every load is different. What counts is its size and weight, the length of the route, the type of permit and whether you need an escort."
          },
          {
            "p": "What should I prepare before the call?",
            "o": "Just your phone number. We will work out the rest together: the size, the weight, the date and where the load is going from and to. Do not know the dimensions? Tell us the model of the machine."
          },
          {
            "p": "I do not have a company. Can I order a transport?",
            "o": "Yes. We carry for private customers just as we do for large companies."
          }
        ]
      },
      {
        "nazwa": "Permits",
        "lista": [
          {
            "p": "Does my load have to have a permit?",
            "o": "We will check that for you. The size and weight of the whole set count, and you get the answer right on the call."
          },
          {
            "p": "When will I have the permit?",
            "o": "For a simple trip, usually within a few days. The largest loads need more time, so get in touch with us as early as possible."
          },
          {
            "p": "Do I have to go to any office?",
            "o": "No. In Poland the permit is issued, depending on the category, by the district office, the customs and tax office, the city president or GDDKiA, and we file the applications for you."
          },
          {
            "p": "Will my transport travel with an escort?",
            "o": "Yes, if the set exceeds 23 m in length, 3.2 m in width or 60 t. When it is over 30 m, 3.6 m or 80 t, two escort vehicles go with it."
          },
          {
            "p": "Oversize or abnormal? What should I call it?",
            "o": "You can say either. You will find “abnormal” in the regulations, and “oversize” is the word people use day to day."
          }
        ]
      },
      {
        "nazwa": "Transport",
        "lista": [
          {
            "p": "Is my load too big?",
            "o": "We carry loads of up to 300 tonnes and up to 6.5 m wide. Give us your dimensions and we will check the set and the route, because they decide in the end."
          },
          {
            "p": "Will my load be properly secured?",
            "o": "Yes. We fasten it with straps, chains, wedges and pads matched to its weight and shape. A yacht or a turbine blade rides on supports of its own."
          },
          {
            "p": "Will you help me with loading?",
            "o": "Yes. We will line up loading and unloading, and if you need a crane, we will arrange it."
          },
          {
            "p": "What will my load travel on?",
            "o": "On one of our trailers. We have curtainsiders and BDE, mega trailers, extending curtainsiders, flatbeds, low loaders, vario, tiefbett and Kesselbrücke, and we choose the one that suits your load and route."
          }
        ]
      },
      {
        "nazwa": "Abroad and the company",
        "lista": [
          {
            "p": "I have a machine bought abroad. Will you bring it over?",
            "o": "Yes. We carry regularly from England, Germany, Scandinavia and the East, and with our partner network we drive all over Europe."
          },
          {
            "p": "My machine is waiting after an auction. Will you collect it for me?",
            "o": "Yes. We will collect it from the auction or the dealer’s yard, anywhere in Europe."
          },
          {
            "p": "Do you have experience?",
            "o": "Yes, we have carried abnormal loads since 2007. We have our own fleet and a network of partners in Europe."
          }
        ]
      }
    ]
  },
  "dlaczego": [
    {
      "ikona": "kalendarz",
      "tytul": "In business since 2007",
      "opis": "Your transport gets a plan of its own, because every load of this kind is different."
    },
    {
      "ikona": "naczepa",
      "tytul": "A fleet we own",
      "opis": "For years we have invested in the trailers your load will travel on: from curtainsiders to tiefbett trailers."
    },
    {
      "ikona": "kierownica",
      "tytul": "Experienced drivers",
      "opis": "They know abnormal loads because they drive them every day."
    },
    {
      "ikona": "rozmowa",
      "tytul": "You always know how it is going",
      "opis": "From loading right through to unloading we tell you what is happening with your load."
    }
  ],
  "liczby": {
    "tytul": "What we can do, in numbers",
    "lista": [
      {
        "liczba": "300 t",
        "opis": "is how much your load may weigh"
      },
      {
        "liczba": "6.5 m",
        "opis": "is how wide it may be"
      },
      {
        "liczba": "16",
        "opis": "types of sets we choose from"
      },
      {
        "liczba": "2007",
        "opis": "the year we began carrying oversize loads"
      }
    ],
    "kierunkiTytul": "Where we will take your load",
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
    "tytul": "Tell us about your load",
    "lead": "Choose what suits you: a call, an e-mail, or your number and a call from us. You do not pay for the quote.",
    "dane": "Call us, it is the quickest way",
    "telefon": "Phone",
    "mail": "E-mail",
    "adres": "Head office",
    "kierunki": "We drive to",
    "kierunkiOpis": "Poland and all of Europe, including Germany, England, Scandinavia and the East"
  },
  "form": {
    "tytul": "Give us your number, we will call",
    "tekst": "Just give us your number. We will sort out the rest when we call.",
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
    "drobne": "Do not know all the details? Enter just your phone number and we will ask about the rest. The quote costs you nothing.",
    "oddzwonimy": "We will call you back on {tel} with the quote.",
    "jeszcze": "Send another request",
    "dalejTytul": "Three steps to a price",
    "dalej": [
      {
        "tytul": "You pick up the phone",
        "opis": "We ask about your load and where it is going from and to."
      },
      {
        "tytul": "We plan it for you",
        "opis": "We arrange the trailer, permits, escorts and route ourselves."
      },
      {
        "tytul": "You know the price",
        "opis": "You get a specific amount, and you do not pay for the quote itself."
      }
    ],
    "wolisz": "Or would you rather just call?",
    "linkWPasie": "Want to give the details straight away?",
    "linkWPasieNapis": "Fill in the quote form"
  },
  "usluga": {
    "skrot": "In a nutshell",
    "przewozimy": "What we can move for you",
    "kroki": "How we go about it",
    "pamietaj": "Good to know",
    "pytania": "You ask, we answer",
    "inne": "We also carry",
    "zdjecie": "Photo",
    "pytajTelefon": "Call us for advice"
  }
};
