// Teksty strony nr 33: naczepy, kategorie zezwoleń, przebieg zlecenia, pytania, liczby, kontakt i formularze.
// Fakty i liczby pochodzą z transportgabarytowy.pl i są takie same na wszystkich stronach próbnych.
// Zdania są napisane osobno dla tej strony (1.01.2027), żeby strony 31–34 nie powtarzały tych samych tekstów.
export const PRZEJETE_PL = {
  "rodziny": {
    "firanka": {
      "nazwa": "Firanka / BDE",
      "plakietka": "2,48 × 2,7 m",
      "opis": "Naczepa z plandeką, jaką widać na każdej drodze. Jadą na niej palety, skrzynie i maszyny, które nie wychodzą poza normę.",
      "dane": [
        "szerokość 2,48 m",
        "wysokość 2,7 m"
      ]
    },
    "mega": {
      "nazwa": "Mega",
      "plakietka": "2,48 × 3,0 m",
      "opis": "Podłoga jest niżej niż w zwykłej firance, więc w środku mieszczą się trzy metry wysokości.",
      "dane": [
        "szerokość 2,48 m",
        "wysokość 3,0 m"
      ]
    },
    "firanka-poszerzana": {
      "nazwa": "Firanka poszerzana",
      "plakietka": "3,0 × 3,0 m",
      "opis": "Jej boki rozsuwają się na szerokość, dzięki czemu nawet szeroka maszyna jedzie zakryta plandeką i nie moknie.",
      "dane": [
        "szerokość 3,0 m",
        "wysokość 3,0 m"
      ]
    },
    "platforma": {
      "nazwa": "Platforma 13,6 m",
      "plakietka": "13,6 m",
      "opis": "Naczepa całkiem otwarta: nie ma ścian ani dachu. Ładunek wstawiamy bokiem albo opuszczamy dźwigiem.",
      "dane": [
        "długość 13,6 m",
        "szerokość 2,48 m"
      ]
    },
    "niskopodwozie": {
      "nazwa": "Niskopodwozie",
      "plakietka": "25–70 t",
      "opis": "Pokład jest nisko, a z tyłu są najazdy, więc koparka albo ciągnik wjeżdża na naczepę sam.",
      "dane": [
        "szerokość 2,5–3,4 m",
        "pokład od 0,9 m"
      ]
    },
    "vario": {
      "nazwa": "Vario",
      "plakietka": "60–80 t",
      "opis": "Pięć albo sześć osi i pokład, który da się poszerzyć. Bierzemy ją, gdy ładunek jest jednocześnie ciężki i szeroki.",
      "dane": [
        "szerokość 2,75–3,25 m",
        "pokład od 0,94 m"
      ]
    },
    "tiefbett": {
      "nazwa": "Tiefbett",
      "plakietka": "48–75 t",
      "opis": "Część ładunkowa leży nisko między osiami. To naczepa na wysokie ładunki, przy których walczy się o centymetry.",
      "dane": [
        "szerokość 2,75–3,84 m",
        "pokład od 0,9 m"
      ]
    },
    "kesselbrucke": {
      "nazwa": "Kesselbrücke",
      "plakietka": "do 100 t",
      "opis": "Belki naczepy obejmują zbiornik z boków, a on sam jedzie tuż nad asfaltem.",
      "dane": [
        "szerokość 3,0–4,8 m",
        "pokład od 0,8 m"
      ]
    }
  },
  "zestawy": {
    "semi-2": "Naczepa semi 2-osiowa",
    "nisko-3": "Niskopodwozie 3-osiowe",
    "nisko-4": "Niskopodwozie 4-osiowe",
    "semi-4": "Naczepa semi 4-osiowa, wysoki pokład",
    "tief-4": "Tiefbett 4-osiowy",
    "tief-r": "Tiefbett rozsuwany",
    "nisko-5": "Niskopodwozie 5-osiowe",
    "vario-5": "Vario 5-osiowe poszerzane",
    "nisko-6": "Niskopodwozie 6-osiowe",
    "tief-w": "Tiefbett z wózkiem",
    "vario-6": "Vario Max 6-osiowe",
    "kessel": "Kesselbrücke"
  },
  "tabela": {
    "tytul": "Wszystkie zestawy, od lekkich po najcięższe",
    "kolumny": [
      "Zestaw",
      "Ładowność",
      "Szerokość",
      "Wysokość pokładu"
    ],
    "pokladKrotko": "Pokład",
    "uwaga": "Dla cięższych ładunków, aż do 300 t, robimy osobną wycenę."
  },
  "kategorie": {
    "tytul": "Zezwolenia dzielą się na pięć kategorii",
    "sub": "Mierzy się cały zestaw z naczepą, a nie sam ładunek.",
    "etykiety": {
      "drogi": "Drogi",
      "wydaje": "Wydaje"
    },
    "lista": [
      {
        "nr": "I",
        "tytul": "Za szeroki, reszta w normie",
        "opis": "Szerokość nie większa niż 3,5 m, a długość, wysokość i masa mieszczą się w normie.",
        "drogi": "publiczne poza autostradami i drogami ekspresowymi",
        "wydaje": "starosta"
      },
      {
        "nr": "II",
        "tytul": "Nieco dłuższy, szerszy albo wyższy",
        "opis": "Najwyżej 3,2 m szerokości, 23 m długości i 4,3 m wysokości, przy masie mieszczącej się w normie.",
        "drogi": "wszystkie publiczne",
        "wydaje": "starosta albo naczelnik urzędu celno-skarbowego"
      },
      {
        "nr": "III",
        "tytul": "Większy zestaw na drogach krajowych",
        "opis": "Najwyżej 3,4 m szerokości i 4,3 m wysokości. Długość do 23 m, a gdy naczepa ma skrętne osie, do 30 m. Masa mieści się w normie.",
        "drogi": "krajowe",
        "wydaje": "GDDKiA albo naczelnik urzędu celno-skarbowego"
      },
      {
        "nr": "IV",
        "tytul": "Cięższe zestawy, do 60 ton",
        "opis": "Wymiary takie same jak w kategorii III, z jednym wyjątkiem: na dwujezdniowych autostradach i drogach ekspresowych wolno mieć do 4 m szerokości.",
        "drogi": "wszystkie publiczne",
        "wydaje": "GDDKiA"
      },
      {
        "nr": "V",
        "tytul": "Największe i najcięższe ładunki",
        "opis": "Zezwolenie wskazuje jedną konkretną trasę. Obowiązuje przez 14 dni, a jeśli przejazdów ma być kilka, przez 30 dni.",
        "drogi": "jedynie trasa wpisana w zezwolenie",
        "wydaje": "GDDKiA albo prezydent miasta"
      }
    ],
    "zrodlo": "Takie kategorie zezwoleń mamy w Polsce od 13 marca 2021. Źródło:",
    "zrodloNazwa": "Ministerstwo Infrastruktury"
  },
  "piloci": {
    "jeden": {
      "tytul": "Jeden samochód",
      "opis": "Wystarczy, że zestaw przekroczy jedną z poniższych wartości:"
    },
    "dwa": {
      "tytul": "Dwa samochody",
      "opis": "Jeden jedzie z przodu, drugi z tyłu. Wystarczy przekroczyć jedną z poniższych wartości:"
    },
    "nazwy": [
      "długość",
      "szerokość",
      "masa całkowita"
    ],
    "progi1": [
      "23 m",
      "3,2 m",
      "60 t"
    ],
    "progi2": [
      "30 m",
      "3,6 m",
      "80 t"
    ]
  },
  "jakStrona": {
    "tytul": "Przewóz krok po kroku",
    "lead": "Przewóz dzielimy na sześć kroków, a całość prowadzi jedna osoba.",
    "plakietki": [
      "Bezpłatna wycena",
      "Jedna osoba prowadzi zlecenie",
      "Zezwoleniami zajmujemy się sami",
      "Cała Polska i Europa"
    ],
    "kroki": [
      {
        "tytul": "Pierwszy telefon",
        "opis": "Po zostawieniu numeru dzwonimy i ustalamy wymiary, masę oraz trasę. Jeśli wolisz, po prostu zadzwoń, bez czekania."
      },
      {
        "tytul": "Dobieramy naczepę",
        "opis": "Bierzemy pod uwagę masę, wymiary i to, jak wygląda dojazd. Wysokie ładunki stawiamy na możliwie najniższym pokładzie, żeby zyskać każdy centymetr."
      },
      {
        "tytul": "Sprawdzamy trasę",
        "opis": "Przeglądamy trasę pod kątem wiaduktów, mostów, rond, zwężeń i limitów nacisku na oś. Jeżeli gdzieś nie da się przejechać, wyznaczamy objazd."
      },
      {
        "tytul": "Podajemy cenę i termin",
        "opis": "Wycena kończy się konkretną kwotą. Wpływają na nią wymiary, masa, długość trasy, rodzaj zezwolenia i to, czy musi jechać pilot."
      },
      {
        "tytul": "Załatwiamy zezwolenia i pilotów",
        "opis": "Wypełniamy i składamy wnioski, a potem umawiamy pilotów. Na proste zezwolenie czeka się zwykle kilka dni, na największe gabaryty dłużej."
      },
      {
        "tytul": "Ładujemy, jedziemy, rozładowujemy",
        "opis": "Do mocowania używamy pasów, łańcuchów, klinów i podkładów. Jeśli trzeba, zamawiamy dźwig. Po każdym etapie dostajesz od nas wiadomość."
      }
    ],
    "przygotuj": {
      "tytul": "Co przygotować przed rozmową",
      "lista": [
        "Nazwa i model ładunku, najlepiej ze zdjęciem",
        "Trzy wymiary: długość, szerokość i wysokość",
        "Masa ładunku łącznie z osprzętem",
        "Skąd zabieramy ładunek i dokąd ma trafić",
        "Kiedy ma się odbyć przewóz, jeżeli już wiadomo",
        "Które części można zdjąć na czas transportu"
      ],
      "uwaga": "Jeśli czegoś nie wiesz, to żaden kłopot. Zadzwoń, a brakujące dane ustalimy wspólnie."
    }
  },
  "pytaniaStrona": {
    "tytul": "Pytania klientów i nasze odpowiedzi",
    "lead": "Zebraliśmy pytania, które słyszymy najczęściej. Jeśli Twojego tu nie ma, po prostu zadzwoń.",
    "grupy": [
      {
        "nazwa": "Cena",
        "lista": [
          {
            "p": "Ile zapłacę za wycenę?",
            "o": "Nic, wycena jest darmowa. Możesz zadzwonić albo zostawić numer, a wtedy oddzwonimy."
          },
          {
            "p": "Co wpływa na cenę przewozu?",
            "o": "Cenę ustalamy na podstawie wymiarów i masy ładunku, długości trasy oraz rodzaju zezwolenia. Znaczenie ma też to, czy musi jechać pilot."
          },
          {
            "p": "Co muszę wiedzieć, żeby dostać wycenę?",
            "o": "Wystarczy, że zostawisz numer telefonu. Sami zapytamy o wymiary, masę, termin oraz miejsce załadunku i rozładunku. Jeśli nie masz wymiarów, podaj model maszyny."
          },
          {
            "p": "Czy osoba prywatna może zamówić przewóz?",
            "o": "Oczywiście. Naszymi klientami są zarówno duże firmy, jak i osoby prywatne."
          }
        ]
      },
      {
        "nazwa": "Zezwolenia",
        "lista": [
          {
            "p": "Skąd mam wiedzieć, czy potrzebne jest zezwolenie?",
            "o": "Decydują wymiary i masa całego zestawu, a nie samego ładunku. Ustalamy to przy każdym zleceniu i informujemy już podczas pierwszej rozmowy."
          },
          {
            "p": "Ile czasu zajmuje uzyskanie zezwolenia?",
            "o": "Dla prostszych przejazdów zwykle wystarcza kilka dni. Największe gabaryty wymagają dłuższych uzgodnień, więc im wcześniej się zgłosisz, tym lepiej."
          },
          {
            "p": "Do kogo składa się wniosek o zezwolenie?",
            "o": "W zależności od kategorii do starosty, naczelnika urzędu celno-skarbowego, prezydenta miasta albo do GDDKiA. Nie musisz tego pilnować, bo wnioski składamy sami."
          },
          {
            "p": "W jakich przypadkach musi jechać pilot?",
            "o": "Pilot jest obowiązkowy, gdy zestaw ma ponad 23 m długości, ponad 3,2 m szerokości albo waży więcej niż 60 t. Jeśli przekracza 30 m, 3,6 m albo 80 t, potrzebne są dwa samochody pilotów."
          },
          {
            "p": "Czy transport ponadgabarytowy i ponadnormatywny to to samo?",
            "o": "Tak, chodzi o ten sam rodzaj przewozu. Przepisy mówią o pojazdach „nienormatywnych”, a na co dzień mówi się po prostu „ponadgabarytowy”."
          }
        ]
      },
      {
        "nazwa": "Przewóz",
        "lista": [
          {
            "p": "Jak ciężki i szeroki ładunek przewieziecie?",
            "o": "Zabieramy ładunki o masie do 300 ton i szerokości do 6,5 m. To, czy konkretny przejazd jest możliwy, zależy jeszcze od zestawu i trasy, dlatego najlepiej podać nam wymiary."
          },
          {
            "p": "W jaki sposób mocowany jest ładunek?",
            "o": "Używamy pasów, łańcuchów, klinów i podkładów, a ich dobór zależy od masy i kształtu ładunku. Dla jachtów i łopat wiatraków przygotowujemy oddzielne podpory."
          },
          {
            "p": "Kto zajmuje się załadunkiem i rozładunkiem?",
            "o": "Koordynujemy jedno i drugie, a jeżeli potrzebny jest dźwig, zamawiamy go."
          },
          {
            "p": "Na jakich naczepach wozicie ładunki?",
            "o": "Mamy naczepy standardowe, czyli firanki i BDE, megi, firanki poszerzane i platformy, oraz specjalistyczne: niskopodwozia, vario, tiefbetty i Kesselbrücke. Naczepę dobieramy za każdym razem do ładunku i trasy."
          }
        ]
      },
      {
        "nazwa": "Zagranica i firma",
        "lista": [
          {
            "p": "Czy przewozicie maszyny kupione za granicą?",
            "o": "Tak, to dla nas codzienność. Regularnie jeździmy z Anglii, Niemiec, Skandynawii i ze Wschodu, a dzięki partnerom docieramy do całej Europy."
          },
          {
            "p": "Czy możecie odebrać maszynę kupioną na aukcji?",
            "o": "Tak. Jeździmy po maszyny na aukcje i na place dealerów w całej Europie."
          },
          {
            "p": "Jak długo jesteście na rynku?",
            "o": "Jeździmy od 2007 roku. Przez te lata dorobiliśmy się własnej floty i sieci partnerów w Europie."
          }
        ]
      }
    ]
  },
  "dlaczego": [
    {
      "ikona": "kalendarz",
      "tytul": "Doświadczenie od 2007 roku",
      "opis": "Nie ma dwóch takich samych gabarytów, dlatego każdy przewóz planujemy osobno."
    },
    {
      "ikona": "naczepa",
      "tytul": "Naczepy mamy swoje",
      "opis": "Od lat dokupujemy własne naczepy: od zwykłych firanek aż po tiefbetty."
    },
    {
      "ikona": "kierownica",
      "tytul": "Kierowcy, którzy znają gabaryty",
      "opis": "Ładunki wychodzące poza normę to ich codzienna praca."
    },
    {
      "ikona": "rozmowa",
      "tytul": "Jesteśmy pod telefonem",
      "opis": "Od załadunku do rozładunku informujemy Cię o każdym etapie przewozu."
    }
  ],
  "liczby": {
    "tytul": "Kilka liczb o nas",
    "lista": [
      {
        "liczba": "300 t",
        "opis": "tyle zabiera nasz największy zestaw"
      },
      {
        "liczba": "6,5 m",
        "opis": "tak szeroki ładunek przewozimy"
      },
      {
        "liczba": "16",
        "opis": "typów zestawów mamy do dyspozycji"
      },
      {
        "liczba": "2007",
        "opis": "w tym roku ruszyliśmy w trasę"
      }
    ],
    "kierunkiTytul": "Gdzie jeździmy",
    "kierunki": [
      "Polska",
      "Niemcy",
      "Anglia",
      "Skandynawia",
      "Wschód",
      "cała Europa"
    ]
  },
  "kontaktStrona": {
    "tytul": "Zadzwoń albo napisz w sprawie ładunku",
    "lead": "Najprościej zadzwonić. Możesz też napisać albo zostawić numer, a wycenę i tak dostaniesz za darmo.",
    "dane": "Telefon to najkrótsza droga",
    "telefon": "Telefon",
    "mail": "E-mail",
    "adres": "Siedziba",
    "kierunki": "Jeździmy",
    "kierunkiOpis": "Po Polsce, do Niemiec, Anglii, Skandynawii, na Wschód i po całej Europie"
  },
  "form": {
    "tytul": "Zostaw numer, oddzwonimy",
    "tekst": "Wpisz numer telefonu. Zadzwonimy i o wszystko dopytamy.",
    "wyslij": "Zadzwońcie do mnie",
    "zamknij": "Zamknij",
    "telefon": "Numer telefonu",
    "telefonPodp": "np. 600 100 200",
    "pulapka": "Nie wypełniaj",
    "wysylam": "Wysyłam…",
    "dziekujemy": "Dziękujemy!",
    "oddzwonimy": "Oddzwonimy na numer {tel}.",
    "jeszcze": "Podaj inny numer",
    "blad": "Nie udało się wysłać. Sprawdź internet i spróbuj jeszcze raz albo",
    "bladMail": "wyślij e-mailem"
  },
  "wycena": {
    "zakladka": "Wycena",
    "nazwa": "Wycena transportu",
    "przycisk": "Darmowa wycena",
    "formTytul": "Zapytanie o wycenę",
    "ladunekTytul": "Ładunek",
    "trasaTytul": "Trasa",
    "kontaktTytul": "Kontakt",
    "opis": "Przewożony towar",
    "opisPodp": "np. koparka, zbiornik, jacht",
    "waga": "Waga (t)",
    "wagaPodp": "np. 20",
    "dlugosc": "Długość (m)",
    "dlugoscPodp": "np. 12,5",
    "szerokosc": "Szerokość (m)",
    "szerokoscPodp": "np. 3",
    "wysokosc": "Wysokość (m)",
    "wysokoscPodp": "np. 3,2",
    "zaladunek": "Skąd",
    "rozladunek": "Dokąd",
    "miejscePodp": "kraj, kod, miasto",
    "termin": "Data załadunku",
    "terminPodp": "np. 15.01.2027",
    "imie": "Imię i nazwisko",
    "firma": "Firma",
    "email": "E-mail",
    "wymagany": "wymagany",
    "uwagi": "Dodatkowe uwagi",
    "uwagiPodp": "np. trudny dojazd, godziny załadunku",
    "wyslij": "Wyślij zapytanie",
    "drobne": "Musisz podać tylko numer telefonu. Pozostałe pola przyspieszają wycenę, ale możemy je uzupełnić razem przez telefon. Za wycenę nie płacisz.",
    "oddzwonimy": "Oddzwonimy z wyceną na numer {tel}.",
    "jeszcze": "Wyślij kolejne zapytanie",
    "dalejTytul": "Co się stanie po wysłaniu?",
    "dalej": [
      {
        "tytul": "Dzwonimy do Ciebie",
        "opis": "Pytamy o to, czego zabrakło w formularzu: o ładunek i o trasę."
      },
      {
        "tytul": "Układamy przewóz",
        "opis": "Wybieramy naczepę, sprawdzamy trasę i ustalamy, jakie zezwolenia i ilu pilotów potrzeba."
      },
      {
        "tytul": "Dostajesz wycenę",
        "opis": "Podajemy konkretną kwotę. Sama wycena nic nie kosztuje."
      }
    ],
    "wolisz": "Nie chcesz czekać na telefon?",
    "linkWPasie": "Znasz już wymiary i trasę?",
    "linkWPasieNapis": "Wypełnij formularz wyceny"
  },
  "usluga": {
    "skrot": "Najważniejsze informacje",
    "przewozimy": "Jakie ładunki zabieramy",
    "kroki": "Jak wygląda taki przewóz",
    "pamietaj": "Zanim zadzwonisz",
    "pytania": "O co pytają klienci",
    "inne": "Zobacz inne ładunki",
    "zdjecie": "Zdjęcie",
    "pytajTelefon": "Zadzwoń z pytaniem"
  }
};
