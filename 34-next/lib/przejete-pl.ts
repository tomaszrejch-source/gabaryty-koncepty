// Teksty strony nr 34: naczepy, kategorie zezwoleń, przebieg zlecenia, pytania, liczby, kontakt i formularze.
// Fakty i liczby pochodzą z transportgabarytowy.pl i są takie same na wszystkich stronach próbnych.
// Zdania są napisane osobno dla tej strony (1.01.2027), żeby strony 31–34 nie powtarzały tych samych tekstów.
export const PRZEJETE_PL = {
  "rodziny": {
    "firanka": {
      "nazwa": "Firanka / BDE",
      "plakietka": "2,48 × 2,7 m",
      "opis": "Klasyczna plandeka. Wystarczy, gdy Twoje palety, skrzynie albo maszyna mieszczą się w normie.",
      "dane": [
        "szerokość 2,48 m",
        "wysokość 2,7 m"
      ]
    },
    "mega": {
      "nazwa": "Mega",
      "plakietka": "2,48 × 3,0 m",
      "opis": "Dzięki niższej podłodze masz w środku trzy metry wysokości.",
      "dane": [
        "szerokość 2,48 m",
        "wysokość 3,0 m"
      ]
    },
    "firanka-poszerzana": {
      "nazwa": "Firanka poszerzana",
      "plakietka": "3,0 × 3,0 m",
      "opis": "Rozsuwamy ją na szerokość, a Twoja szeroka maszyna jedzie sucha i osłonięta plandeką.",
      "dane": [
        "szerokość 3,0 m",
        "wysokość 3,0 m"
      ]
    },
    "platforma": {
      "nazwa": "Platforma 13,6 m",
      "plakietka": "13,6 m",
      "opis": "Otwarta naczepa bez ścian i dachu. Twój ładunek wjeżdża z boku albo trafia na nią dźwigiem.",
      "dane": [
        "długość 13,6 m",
        "szerokość 2,48 m"
      ]
    },
    "niskopodwozie": {
      "nazwa": "Niskopodwozie",
      "plakietka": "25–70 t",
      "opis": "Niska naczepa z najazdami. Twoja koparka albo ciągnik po prostu na nią wjeżdża.",
      "dane": [
        "szerokość 2,5–3,4 m",
        "pokład od 0,9 m"
      ]
    },
    "vario": {
      "nazwa": "Vario",
      "plakietka": "60–80 t",
      "opis": "Pod Twój ciężki i szeroki ładunek: rozsuwany pokład na pięciu albo sześciu osiach.",
      "dane": [
        "szerokość 2,75–3,25 m",
        "pokład od 0,94 m"
      ]
    },
    "tiefbett": {
      "nazwa": "Tiefbett",
      "plakietka": "48–75 t",
      "opis": "Pokład schodzi nisko między osie, więc wysoki ładunek zyskuje cenne centymetry.",
      "dane": [
        "szerokość 2,75–3,84 m",
        "pokład od 0,9 m"
      ]
    },
    "kesselbrucke": {
      "nazwa": "Kesselbrücke",
      "plakietka": "do 100 t",
      "opis": "Zbiornik jedzie między belkami naczepy, bardzo nisko nad drogą.",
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
    "tytul": "Przegląd zestawów: od najlżejszych do najcięższych",
    "kolumny": [
      "Zestaw",
      "Ładowność",
      "Szerokość",
      "Wysokość pokładu"
    ],
    "pokladKrotko": "Pokład",
    "uwaga": "Masz cięższy ładunek? Do 300 t policzymy go osobno."
  },
  "kategorie": {
    "tytul": "Pięć kategorii, jedna dla Twojego ładunku",
    "sub": "Pamiętaj, że chodzi o wymiary całego zestawu, a nie tylko ładunku.",
    "etykiety": {
      "drogi": "Drogi",
      "wydaje": "Wydaje"
    },
    "lista": [
      {
        "nr": "I",
        "tytul": "Gdy ładunek jest tylko szeroki",
        "opis": "Gdy zestaw ma do 3,5 m szerokości, a długość, wysokość i masa są w normie.",
        "drogi": "publiczne, ale nie autostrady i nie ekspresówki",
        "wydaje": "starosta"
      },
      {
        "nr": "II",
        "tytul": "Gdy zestaw jest trochę za duży",
        "opis": "Gdy zestaw ma do 3,2 m szerokości, do 23 m długości i do 4,3 m wysokości, a masa jest w normie.",
        "drogi": "wszystkie publiczne",
        "wydaje": "starosta albo naczelnik urzędu celno-skarbowego"
      },
      {
        "nr": "III",
        "tytul": "Większy ładunek na krajówkach",
        "opis": "Gdy zestaw ma do 3,4 m szerokości i do 4,3 m wysokości. Długość to 23 m, a ze skrętnymi osiami 30 m. Masa jest w normie.",
        "drogi": "krajowe",
        "wydaje": "GDDKiA albo naczelnik urzędu celno-skarbowego"
      },
      {
        "nr": "IV",
        "tytul": "Gdy zestaw waży do 60 ton",
        "opis": "Wymiary jak w kategorii III, a na dwujezdniowej autostradzie albo ekspresówce możesz mieć do 4 m szerokości.",
        "drogi": "wszystkie publiczne",
        "wydaje": "GDDKiA"
      },
      {
        "nr": "V",
        "tytul": "Gdy ładunek przekracza wszystko powyżej",
        "opis": "Dostajesz zezwolenie na jedną, ściśle określoną trasę. Masz na przejazd 14 dni, a przy kilku przejazdach 30 dni.",
        "drogi": "tylko trasa podana w zezwoleniu",
        "wydaje": "GDDKiA albo prezydent miasta"
      }
    ],
    "zrodlo": "Te kategorie są w mocy od 13 marca 2021. Źródło:",
    "zrodloNazwa": "Ministerstwo Infrastruktury"
  },
  "piloci": {
    "jeden": {
      "tytul": "Jeden samochód",
      "opis": "Potrzebujesz go, gdy zestaw przekracza którąkolwiek z tych wartości:"
    },
    "dwa": {
      "tytul": "Dwa samochody",
      "opis": "Jadą przed zestawem i za nim, gdy przekracza on którąkolwiek z tych wartości:"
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
    "tytul": "Jak wygląda współpraca",
    "lead": "Od pierwszego telefonu do rozładunku w sześciu krokach, z jednym opiekunem po Twojej stronie.",
    "plakietki": [
      "Wycena za darmo",
      "Twój jeden opiekun",
      "Zezwolenia masz z głowy",
      "W Polsce i w całej Europie"
    ],
    "kroki": [
      {
        "tytul": "Dajesz nam znać",
        "opis": "Zostawiasz numer, a my dzwonimy i dopytujemy o wymiary, masę i trasę. Nie chcesz czekać? Zadzwoń od razu."
      },
      {
        "tytul": "Wybieramy naczepę dla Ciebie",
        "opis": "Sprawdzamy masę, wymiary i dojazd do Ciebie. Gdy ładunek jest wysoki, dajemy najniższy pokład, bo każdy centymetr ma znaczenie."
      },
      {
        "tytul": "Planujemy przejazd",
        "opis": "Zanim ruszymy, wiemy, gdzie są wiadukty, mosty, ronda, zwężenia i ograniczenia nacisku osi. W razie przeszkody prowadzimy zestaw objazdem."
      },
      {
        "tytul": "Poznajesz cenę i termin",
        "opis": "Poznajesz konkretną cenę. Liczymy ją z wymiarów, masy, odległości, rodzaju zezwolenia i tego, czy potrzebujesz pilota."
      },
      {
        "tytul": "Formalności bierzemy na siebie",
        "opis": "Ty nie wypełniasz żadnego wniosku: składamy je sami i umawiamy pilotów. Proste zezwolenia są zwykle po kilku dniach, największe gabaryty potrzebują więcej czasu."
      },
      {
        "tytul": "Twój ładunek rusza w drogę",
        "opis": "Twój ładunek mocujemy pasami, łańcuchami, klinami i podkładami, a gdy trzeba, załatwiamy dźwig. Na bieżąco wiesz, co się dzieje."
      }
    ],
    "przygotuj": {
      "tytul": "Co dobrze wiedzieć, zanim zadzwonisz",
      "lista": [
        "Co mamy przewieźć: nazwa, model, zdjęcie",
        "Długość, szerokość oraz wysokość ładunku",
        "Ile waży, razem z osprzętem",
        "Skąd i dokąd jedziemy",
        "Na kiedy tego potrzebujesz",
        "Czy możesz coś zdjąć albo złożyć"
      ],
      "uwaga": "Czegoś brakuje? Spokojnie, zadzwoń. Dojdziemy do tego w rozmowie."
    }
  },
  "pytaniaStrona": {
    "tytul": "Masz pytanie? Sprawdź tutaj",
    "lead": "Odpowiadamy wprost. Nie ma tu Twojego pytania? Zadzwoń do nas.",
    "grupy": [
      {
        "nazwa": "Cena",
        "lista": [
          {
            "p": "Czy za wycenę trzeba płacić?",
            "o": "Nie, ani złotówki. Zadzwoń do nas albo zostaw numer i poczekaj na telefon."
          },
          {
            "p": "Dlaczego ceny przewozów się różnią?",
            "o": "Bo każdy ładunek jest inny. Liczą się jego wymiary i masa, długość trasy, rodzaj zezwolenia i to, czy potrzebujesz pilota."
          },
          {
            "p": "Co przygotować przed rozmową?",
            "o": "Tylko numer telefonu. Resztę ustalimy razem: wymiary, masę, termin oraz skąd i dokąd jedzie ładunek. Nie znasz wymiarów? Podaj model maszyny."
          },
          {
            "p": "Nie mam firmy. Czy mogę zamówić transport?",
            "o": "Tak. Wozimy dla klientów indywidualnych tak samo jak dla dużych firm."
          }
        ]
      },
      {
        "nazwa": "Zezwolenia",
        "lista": [
          {
            "p": "Czy na mój ładunek trzeba mieć zezwolenie?",
            "o": "Sprawdzimy to za Ciebie. Liczą się wymiary i masa całego zestawu, a odpowiedź dostajesz od razu w rozmowie."
          },
          {
            "p": "Kiedy będę mieć zezwolenie?",
            "o": "Przy prostym przejeździe zwykle po kilku dniach. Największe ładunki potrzebują więcej czasu, dlatego odezwij się do nas jak najwcześniej."
          },
          {
            "p": "Czy muszę chodzić do urzędu?",
            "o": "Nie. Zezwolenie wydaje, zależnie od kategorii, starosta, naczelnik urzędu celno-skarbowego, prezydent miasta albo GDDKiA, a wnioski składamy za Ciebie."
          },
          {
            "p": "Czy mój transport pojedzie z pilotem?",
            "o": "Tak, jeśli zestaw przekroczy 23 m długości, 3,2 m szerokości albo 60 t. Gdy ma ponad 30 m, 3,6 m albo 80 t, jadą z nim dwa samochody pilotów."
          },
          {
            "p": "Ponadgabarytowy czy ponadnormatywny? Jak to nazywać?",
            "o": "Możesz mówić tak i tak. „Nienormatywny” znajdziesz w przepisach, a „ponadgabarytowy” to słowo, którego używa się na co dzień."
          }
        ]
      },
      {
        "nazwa": "Przewóz",
        "lista": [
          {
            "p": "Czy mój ładunek nie jest za duży?",
            "o": "Wozimy ładunki do 300 ton i do 6,5 m szerokości. Podaj swoje wymiary, a sprawdzimy zestaw i trasę, bo to one decydują na końcu."
          },
          {
            "p": "Czy mój ładunek będzie dobrze zabezpieczony?",
            "o": "Tak. Mocujemy go pasami, łańcuchami, klinami i podkładami, dobranymi do masy i kształtu. Jacht albo łopata wiatraka jedzie na osobnych podporach."
          },
          {
            "p": "Czy pomożecie mi z załadunkiem?",
            "o": "Tak. Zgramy załadunek z rozładunkiem, a jeśli potrzebujesz dźwigu, zorganizujemy go."
          },
          {
            "p": "Na czym pojedzie mój ładunek?",
            "o": "Na jednej z naszych naczep. Mamy firanki i BDE, megi, firanki poszerzane, platformy, niskopodwozia, vario, tiefbetty i Kesselbrücke, a wybieramy tę, która pasuje do Twojego ładunku i trasy."
          }
        ]
      },
      {
        "nazwa": "Zagranica i firma",
        "lista": [
          {
            "p": "Mam maszynę kupioną za granicą. Przywieziecie ją?",
            "o": "Tak. Z Anglii, Niemiec, Skandynawii i ze Wschodu wozimy regularnie, a z siecią partnerów jeździmy po całej Europie."
          },
          {
            "p": "Maszyna czeka po aukcji. Odbierzecie ją za mnie?",
            "o": "Tak. Odbierzemy ją z aukcji albo z placu dealera, gdziekolwiek w Europie."
          },
          {
            "p": "Czy macie doświadczenie?",
            "o": "Tak, wozimy ładunki ponadnormatywne od 2007 roku. Mamy własną flotę i sieć partnerów w Europie."
          }
        ]
      }
    ]
  },
  "dlaczego": [
    {
      "ikona": "kalendarz",
      "tytul": "Działamy od 2007 roku",
      "opis": "Twój przewóz dostaje własny plan, bo każdy ładunek tego typu jest inny."
    },
    {
      "ikona": "naczepa",
      "tytul": "Flota na własność",
      "opis": "Od lat inwestujemy w naczepy, którymi pojedzie Twój ładunek: od firanek po tiefbetty."
    },
    {
      "ikona": "kierownica",
      "tytul": "Doświadczeni kierowcy",
      "opis": "Znają ładunki ponadnormatywne, bo wożą je na co dzień."
    },
    {
      "ikona": "rozmowa",
      "tytul": "Zawsze wiesz, co słychać",
      "opis": "Od załadunku aż po rozładunek mówimy Ci, co dzieje się z ładunkiem."
    }
  ],
  "liczby": {
    "tytul": "Nasze możliwości w liczbach",
    "lista": [
      {
        "liczba": "300 t",
        "opis": "tyle może ważyć Twój ładunek"
      },
      {
        "liczba": "6,5 m",
        "opis": "tyle może mieć na szerokość"
      },
      {
        "liczba": "16",
        "opis": "typów zestawów, z których wybieramy"
      },
      {
        "liczba": "2007",
        "opis": "od tego roku wozimy gabaryty"
      }
    ],
    "kierunkiTytul": "Dokąd dowieziemy Twój ładunek",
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
    "tytul": "Opowiedz nam o swoim ładunku",
    "lead": "Wybierz, jak Ci wygodniej: telefon, e-mail albo Twój numer i nasz telefon do Ciebie. Za wycenę nie płacisz.",
    "dane": "Zadzwoń, tak będzie najszybciej",
    "telefon": "Telefon",
    "mail": "E-mail",
    "adres": "Siedziba",
    "kierunki": "Jeździmy",
    "kierunkiOpis": "Polska i cała Europa, w tym Niemcy, Anglia, Skandynawia i Wschód"
  },
  "form": {
    "tytul": "Daj numer, zadzwonimy",
    "tekst": "Podaj tylko numer. Resztę ustalimy, kiedy zadzwonimy.",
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
    "drobne": "Nie znasz wszystkich danych? Wpisz sam numer telefonu, a o resztę zapytamy. Wycena nic Cię nie kosztuje.",
    "oddzwonimy": "Oddzwonimy z wyceną na numer {tel}.",
    "jeszcze": "Wyślij kolejne zapytanie",
    "dalejTytul": "Trzy kroki do ceny",
    "dalej": [
      {
        "tytul": "Odbierasz telefon",
        "opis": "Zapytamy o Twój ładunek oraz skąd i dokąd ma jechać."
      },
      {
        "tytul": "Planujemy za Ciebie",
        "opis": "Naczepę, zezwolenia, pilotów i trasę układamy sami."
      },
      {
        "tytul": "Znasz cenę",
        "opis": "Dostajesz konkretną kwotę, a za samą wycenę nie płacisz."
      }
    ],
    "wolisz": "A może po prostu zadzwonisz?",
    "linkWPasie": "Chcesz od razu podać szczegóły?",
    "linkWPasieNapis": "Wypełnij formularz wyceny"
  },
  "usluga": {
    "skrot": "W pigułce",
    "przewozimy": "Co dla Ciebie przewieziemy",
    "kroki": "Jak to wygląda u nas",
    "pamietaj": "Dobrze wiedzieć",
    "pytania": "Pytasz, odpowiadamy",
    "inne": "Wozimy też",
    "zdjecie": "Zdjęcie",
    "pytajTelefon": "Zadzwoń, doradzimy"
  }
};
