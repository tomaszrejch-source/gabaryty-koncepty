// Wersja angielska. Teksty strony nr 33: naczepy, kategorie zezwoleń, przebieg zlecenia, pytania, liczby, kontakt i formularze.
// Fakty i liczby pochodzą z transportgabarytowy.pl i są takie same na wszystkich stronach próbnych.
// Zdania są napisane osobno dla tej strony (1.01.2027), żeby strony 31–34 nie powtarzały tych samych tekstów.
export const PRZEJETE_EN = {
  "rodziny": {
    "firanka": {
      "nazwa": "Curtainsider / BDE",
      "plakietka": "2.48 × 2.7 m",
      "opis": "The tarpaulin trailer you see on every road. It carries pallets, crates and machines that stay within the limits.",
      "dane": [
        "width 2.48 m",
        "height 2.7 m"
      ]
    },
    "mega": {
      "nazwa": "Mega",
      "plakietka": "2.48 × 3.0 m",
      "opis": "The floor is lower than in an ordinary curtainsider, so three metres of height fit inside.",
      "dane": [
        "width 2.48 m",
        "height 3.0 m"
      ]
    },
    "firanka-poszerzana": {
      "nazwa": "Extending curtainsider",
      "plakietka": "3.0 × 3.0 m",
      "opis": "Its sides slide out, so even a wide machine travels covered by the tarpaulin and stays dry.",
      "dane": [
        "width 3.0 m",
        "height 3.0 m"
      ]
    },
    "platforma": {
      "nazwa": "Flatbed 13.6 m",
      "plakietka": "13.6 m",
      "opis": "A fully open trailer with neither walls nor a roof. The load goes on from the side or is lowered by crane.",
      "dane": [
        "length 13.6 m",
        "width 2.48 m"
      ]
    },
    "niskopodwozie": {
      "nazwa": "Low loader",
      "plakietka": "25–70 t",
      "opis": "The deck is low and there are ramps at the back, so an excavator or tractor drives onto the trailer by itself.",
      "dane": [
        "width 2.5–3.4 m",
        "deck from 0.9 m"
      ]
    },
    "vario": {
      "nazwa": "Vario",
      "plakietka": "60–80 t",
      "opis": "Five or six axles and a deck that can be widened. We use it when a load is heavy and wide at the same time.",
      "dane": [
        "width 2.75–3.25 m",
        "deck from 0.94 m"
      ]
    },
    "tiefbett": {
      "nazwa": "Tiefbett",
      "plakietka": "48–75 t",
      "opis": "The loading well sits low between the axles. A trailer for tall loads, where centimetres matter.",
      "dane": [
        "width 2.75–3.84 m",
        "deck from 0.9 m"
      ]
    },
    "kesselbrucke": {
      "nazwa": "Kesselbrücke",
      "plakietka": "up to 100 t",
      "opis": "The trailer beams hold the tank from both sides while it travels just above the tarmac.",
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
    "tytul": "All sets, from light to the heaviest",
    "kolumny": [
      "Set",
      "Payload",
      "Width",
      "Deck height"
    ],
    "pokladKrotko": "Deck",
    "uwaga": "Heavier loads, all the way up to 300 t, get a separate quote."
  },
  "kategorie": {
    "tytul": "Polish permits fall into five categories",
    "sub": "The whole set with its trailer is measured, not the load alone.",
    "etykiety": {
      "drogi": "Roads",
      "wydaje": "Issued by"
    },
    "lista": [
      {
        "nr": "I",
        "tytul": "Too wide, the rest within limits",
        "opis": "No more than 3.5 m wide, with length, height and weight within the limits.",
        "drogi": "public roads other than motorways and expressways",
        "wydaje": "district office (starosta)"
      },
      {
        "nr": "II",
        "tytul": "A little longer, wider or taller",
        "opis": "At most 3.2 m wide, 23 m long and 4.3 m high, with weight inside the limit.",
        "drogi": "all public roads",
        "wydaje": "district office or customs and tax office"
      },
      {
        "nr": "III",
        "tytul": "A bigger set on national roads",
        "opis": "At most 3.4 m wide and 4.3 m high. Up to 23 m long, or 30 m when the trailer has steered axles. Weight stays within the limit.",
        "drogi": "national roads",
        "wydaje": "GDDKiA or customs and tax office"
      },
      {
        "nr": "IV",
        "tytul": "Heavier sets, up to 60 tonnes",
        "opis": "The same dimensions as in category III, with one exception: on dual-carriageway motorways and expressways up to 4 m of width is allowed.",
        "drogi": "all public roads",
        "wydaje": "GDDKiA, the national road authority"
      },
      {
        "nr": "V",
        "tytul": "The largest and heaviest loads",
        "opis": "The permit names one specific route. It is valid for 14 days or, if there are to be several trips, for 30 days.",
        "drogi": "only the route written in the permit",
        "wydaje": "GDDKiA or the city president"
      }
    ],
    "zrodlo": "Poland has had these permit categories since 13 March 2021. Source:",
    "zrodloNazwa": "Polish Ministry of Infrastructure"
  },
  "piloci": {
    "jeden": {
      "tytul": "One vehicle",
      "opis": "It is enough for the set to exceed one of the values below:"
    },
    "dwa": {
      "tytul": "Two vehicles",
      "opis": "One drives in front, one behind. It is enough to exceed one of the values below:"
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
    "tytul": "The transport step by step",
    "lead": "We split the job into six steps, and one person runs the whole of it.",
    "plakietki": [
      "Quote free of charge",
      "One person runs the job",
      "We deal with the permits ourselves",
      "All of Poland and Europe"
    ],
    "kroki": [
      {
        "tytul": "The first call",
        "opis": "Once you leave your number, we call and establish the size, weight and route. If you prefer, simply call us without waiting."
      },
      {
        "tytul": "We pick the trailer",
        "opis": "We consider the weight, the size and what the access looks like. Tall loads go on the lowest deck available, to gain every centimetre."
      },
      {
        "tytul": "We check the route",
        "opis": "We go through the route looking at bridges, roundabouts, narrow sections and axle load limits. If somewhere cannot be passed, we set a detour."
      },
      {
        "tytul": "We give a price and a date",
        "opis": "The quote ends with a specific amount. It is shaped by the size, weight, length of the route, type of permit and whether an escort has to come along."
      },
      {
        "tytul": "We arrange permits and escorts",
        "opis": "We fill in and file the applications, then book the escorts. A simple permit usually takes a few days, the largest loads take longer."
      },
      {
        "tytul": "We load, drive and unload",
        "opis": "For securing we use straps, chains, wedges and pads. If necessary, we order a crane. After each stage you get a message from us."
      }
    ],
    "przygotuj": {
      "tytul": "What to prepare before the call",
      "lista": [
        "Name and model of the load, ideally with a photo",
        "Three dimensions: length, width and height",
        "Weight of the load, attachments included",
        "Where we collect the load and where it is going",
        "When the transport is due, if that is already known",
        "Which parts can come off for the trip"
      ],
      "uwaga": "If there is something you do not know, that is no trouble. Call us and we will establish the missing details together."
    }
  },
  "pytaniaStrona": {
    "tytul": "Customers’ questions, our answers",
    "lead": "We have collected the questions we hear most often. If yours is not here, simply call.",
    "grupy": [
      {
        "nazwa": "Price",
        "lista": [
          {
            "p": "What do I pay for a quote?",
            "o": "Nothing, the quote is free. You can call, or leave your number and we will ring back."
          },
          {
            "p": "What affects the price?",
            "o": "We set the price from the size and weight of the load, the length of the route and the type of permit. Whether an escort has to come along matters too."
          },
          {
            "p": "What do I need to know to get a quote?",
            "o": "It is enough to leave your phone number. We will ask about the size, weight, date and the loading and unloading places ourselves. If you have no dimensions, give us the model of the machine."
          },
          {
            "p": "Can a private person order a transport?",
            "o": "Of course. Our customers are large companies and private individuals alike."
          }
        ]
      },
      {
        "nazwa": "Permits",
        "lista": [
          {
            "p": "How do I know whether a permit is needed?",
            "o": "The size and weight of the whole set decide, not the load alone. We establish this for every job and tell you during the first call."
          },
          {
            "p": "How much time does it take to get a permit?",
            "o": "For simpler trips a few days is usually enough. The largest loads need longer arrangements, so the earlier you get in touch, the better."
          },
          {
            "p": "Who is the permit application filed with?",
            "o": "In Poland, depending on the category, with the district office, the customs and tax office, the city president or GDDKiA. You do not have to keep track of it, because we file the applications ourselves."
          },
          {
            "p": "In which cases does an escort have to come along?",
            "o": "An escort is mandatory when the set is over 23 m long, over 3.2 m wide or weighs more than 60 t. If it exceeds 30 m, 3.6 m or 80 t, two escort vehicles are needed."
          },
          {
            "p": "Are oversize transport and abnormal transport the same thing?",
            "o": "Yes, they mean the same kind of transport. The regulations speak of “abnormal” vehicles, while in everyday talk people simply say “oversize”."
          }
        ]
      },
      {
        "nazwa": "Transport",
        "lista": [
          {
            "p": "How heavy and how wide a load can you move?",
            "o": "We take loads weighing up to 300 tonnes and up to 6.5 m wide. Whether a particular trip is possible also depends on the set and the route, so it is best to give us the dimensions."
          },
          {
            "p": "How is the load secured?",
            "o": "We use straps, chains, wedges and pads, chosen by the weight and shape of the load. For yachts and turbine blades we prepare separate supports."
          },
          {
            "p": "Who takes care of loading and unloading?",
            "o": "We coordinate both, and if a crane is needed, we order one."
          },
          {
            "p": "What trailers do you carry loads on?",
            "o": "We have standard trailers, that is curtainsiders and BDE, mega trailers, extending curtainsiders and flatbeds, and specialist ones: low loaders, vario, tiefbett and Kesselbrücke. Each time we match the trailer to the load and the route."
          }
        ]
      },
      {
        "nazwa": "Abroad and the company",
        "lista": [
          {
            "p": "Do you move machines bought abroad?",
            "o": "Yes, it is everyday work for us. We drive regularly from England, Germany, Scandinavia and the East, and thanks to our partners we reach the whole of Europe."
          },
          {
            "p": "Can you pick up a machine bought at an auction?",
            "o": "Yes. We go to auctions and dealers’ yards all over Europe to collect machines."
          },
          {
            "p": "How long have you been on the market?",
            "o": "We have been driving since 2007. Over those years we have built our own fleet and a network of partners in Europe."
          }
        ]
      }
    ]
  },
  "dlaczego": [
    {
      "ikona": "kalendarz",
      "tytul": "Experience since 2007",
      "opis": "No two oversize loads are the same, so we plan every job separately."
    },
    {
      "ikona": "naczepa",
      "tytul": "The trailers are ours",
      "opis": "For years we have been adding trailers of our own: from ordinary curtainsiders all the way to tiefbett trailers."
    },
    {
      "ikona": "kierownica",
      "tytul": "Drivers who know oversize",
      "opis": "Loads beyond the standard limits are their daily work."
    },
    {
      "ikona": "rozmowa",
      "tytul": "We are a phone call away",
      "opis": "From loading to unloading we tell you about every stage of the transport."
    }
  ],
  "liczby": {
    "tytul": "A few numbers about us",
    "lista": [
      {
        "liczba": "300 t",
        "opis": "is what our largest set takes"
      },
      {
        "liczba": "6.5 m",
        "opis": "is how wide a load we carry"
      },
      {
        "liczba": "16",
        "opis": "types of sets at our disposal"
      },
      {
        "liczba": "2007",
        "opis": "is the year we set off"
      }
    ],
    "kierunkiTytul": "Where we go",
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
    "tytul": "Call or write about your load",
    "lead": "Calling is the simplest. You can also write or leave your number, and the quote is free either way.",
    "dane": "The phone is the shortest route",
    "telefon": "Phone",
    "mail": "E-mail",
    "adres": "Head office",
    "kierunki": "We drive to",
    "kierunkiOpis": "Within Poland, to Germany, England, Scandinavia, the East and across Europe"
  },
  "form": {
    "tytul": "Leave your number, we call back",
    "tekst": "Type in your phone number. We will call and ask about everything.",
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
    "drobne": "You only have to give a phone number. The other fields speed up the quote, but we can fill them in together on the phone. You pay nothing for the quote.",
    "oddzwonimy": "We will call you back on {tel} with the quote.",
    "jeszcze": "Send another request",
    "dalejTytul": "What happens after sending?",
    "dalej": [
      {
        "tytul": "We call you",
        "opis": "We ask about whatever the form left out: the load and the route."
      },
      {
        "tytul": "We put the transport together",
        "opis": "We pick the trailer, check the route and work out which permits and how many escorts are needed."
      },
      {
        "tytul": "You receive the quote",
        "opis": "We name a specific amount. The quote itself costs nothing."
      }
    ],
    "wolisz": "Do not want to wait for a call?",
    "linkWPasie": "Already know the dimensions and the route?",
    "linkWPasieNapis": "Fill in the quote form"
  },
  "usluga": {
    "skrot": "Key facts",
    "przewozimy": "Which loads we take",
    "kroki": "What such a transport looks like",
    "pamietaj": "Before you call",
    "pytania": "What customers ask",
    "inne": "See other loads",
    "zdjecie": "Photo",
    "pytajTelefon": "Call with a question"
  }
};
