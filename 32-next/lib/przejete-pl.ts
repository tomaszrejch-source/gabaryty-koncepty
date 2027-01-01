// Teksty strony nr 32: naczepy, kategorie zezwoleń, przebieg zlecenia, pytania, liczby, kontakt i formularze.
// Fakty i liczby pochodzą z transportgabarytowy.pl i są takie same na wszystkich stronach próbnych.
// Zdania są napisane osobno dla tej strony (1.01.2027), żeby strony 31–34 nie powtarzały tych samych tekstów.
export const PRZEJETE_PL = {
  "rodziny": {
    "firanka": {
      "nazwa": "Firanka / BDE",
      "plakietka": "2,48 × 2,7 m",
      "opis": "Standardowa naczepa z plandeką. Zabiera palety, skrzynie i maszyny o wymiarach w normie.",
      "dane": [
        "szerokość 2,48 m",
        "wysokość 2,7 m"
      ]
    },
    "mega": {
      "nazwa": "Mega",
      "plakietka": "2,48 × 3,0 m",
      "opis": "Obniżona podłoga, a w środku trzy metry wysokości.",
      "dane": [
        "szerokość 2,48 m",
        "wysokość 3,0 m"
      ]
    },
    "firanka-poszerzana": {
      "nazwa": "Firanka poszerzana",
      "plakietka": "3,0 × 3,0 m",
      "opis": "Poszerza się na boki. Szeroka maszyna zostaje pod plandeką: sucha i niewidoczna.",
      "dane": [
        "szerokość 3,0 m",
        "wysokość 3,0 m"
      ]
    },
    "platforma": {
      "nazwa": "Platforma 13,6 m",
      "plakietka": "13,6 m",
      "opis": "Bez dachu i bez ścian. Załadunek z boku albo dźwigiem od góry.",
      "dane": [
        "długość 13,6 m",
        "szerokość 2,48 m"
      ]
    },
    "niskopodwozie": {
      "nazwa": "Niskopodwozie",
      "plakietka": "25–70 t",
      "opis": "Niski pokład, z tyłu najazdy. Koparka lub ciągnik wjeżdża samodzielnie.",
      "dane": [
        "szerokość 2,5–3,4 m",
        "pokład od 0,9 m"
      ]
    },
    "vario": {
      "nazwa": "Vario",
      "plakietka": "60–80 t",
      "opis": "Rozsuwany, szeroki pokład na pięciu lub sześciu osiach. Przeznaczony dla ładunków ciężkich i szerokich.",
      "dane": [
        "szerokość 2,75–3,25 m",
        "pokład od 0,94 m"
      ]
    },
    "tiefbett": {
      "nazwa": "Tiefbett",
      "plakietka": "48–75 t",
      "opis": "Pokład opuszczony między osiami. Wybierany, gdy o przejeździe decydują centymetry wysokości.",
      "dane": [
        "szerokość 2,75–3,84 m",
        "pokład od 0,9 m"
      ]
    },
    "kesselbrucke": {
      "nazwa": "Kesselbrücke",
      "plakietka": "do 100 t",
      "opis": "Zbiornik spoczywa między belkami naczepy, nisko nad jezdnią.",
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
    "tytul": "Zestawy według ładowności, rosnąco",
    "kolumny": [
      "Zestaw",
      "Ładowność",
      "Szerokość",
      "Wysokość pokładu"
    ],
    "pokladKrotko": "Pokład",
    "uwaga": "Ładunki cięższe, do 300 t, wyceniamy indywidualnie."
  },
  "kategorie": {
    "tytul": "Kategorie zezwoleń: od I do V",
    "sub": "O kategorii decydują wymiary całego zestawu wraz z naczepą.",
    "etykiety": {
      "drogi": "Drogi",
      "wydaje": "Wydaje"
    },
    "lista": [
      {
        "nr": "I",
        "tytul": "Tylko szerokość",
        "opis": "Szerokość do 3,5 m. Długość, wysokość i masa bez przekroczeń.",
        "drogi": "publiczne z wyjątkiem autostrad i ekspresówek",
        "wydaje": "starosta"
      },
      {
        "nr": "II",
        "tytul": "Niewielkie przekroczenia",
        "opis": "Szerokość do 3,2 m, długość do 23 m, wysokość do 4,3 m. Masa bez przekroczeń.",
        "drogi": "wszystkie publiczne",
        "wydaje": "starosta albo naczelnik urzędu celno-skarbowego"
      },
      {
        "nr": "III",
        "tytul": "Większe wymiary, drogi krajowe",
        "opis": "Szerokość do 3,4 m, wysokość do 4,3 m. Długość do 23 m, ze skrętnymi osiami do 30 m. Masa bez przekroczeń.",
        "drogi": "krajowe",
        "wydaje": "GDDKiA albo naczelnik urzędu celno-skarbowego"
      },
      {
        "nr": "IV",
        "tytul": "Masa do 60 ton",
        "opis": "Wymiary identyczne jak w kategorii III. Na autostradach i ekspresówkach dwujezdniowych szerokość do 4 m.",
        "drogi": "wszystkie publiczne",
        "wydaje": "GDDKiA"
      },
      {
        "nr": "V",
        "tytul": "Powyżej wszystkich progów",
        "opis": "Jedna trasa, wyznaczona co do odcinka. Ważność zezwolenia: 14 dni, przy kilku przejazdach 30 dni.",
        "drogi": "wyłącznie trasa z zezwolenia",
        "wydaje": "GDDKiA albo prezydent miasta"
      }
    ],
    "zrodlo": "Podział na kategorie obowiązuje od 13 marca 2021. Źródło:",
    "zrodloNazwa": "Ministerstwo Infrastruktury"
  },
  "piloci": {
    "jeden": {
      "tytul": "Jeden samochód",
      "opis": "Wymagany, gdy zestaw przekracza co najmniej jedną z wartości:"
    },
    "dwa": {
      "tytul": "Dwa samochody",
      "opis": "Przed zestawem i za nim, gdy przekroczona jest co najmniej jedna z wartości:"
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
    "tytul": "Przebieg zlecenia",
    "lead": "Sześć etapów. Nad wszystkimi czuwa jeden opiekun zlecenia.",
    "plakietki": [
      "Wycena bez opłat",
      "Jeden koordynator",
      "Zezwolenia załatwiamy my",
      "Polska oraz reszta Europy"
    ],
    "kroki": [
      {
        "tytul": "Zgłoszenie",
        "opis": "Dzwonimy z pytaniami o wymiary, masę i trasę. Można też od razu zadzwonić do nas."
      },
      {
        "tytul": "Naczepa",
        "opis": "Decydują masa, wymiary i dojazd. Wysoki ładunek trafia na najniższy pokład, bo tu liczą się centymetry."
      },
      {
        "tytul": "Trasa",
        "opis": "Kontrolujemy wiadukty, mosty, ronda, zwężenia i dopuszczalne naciski osi. Przeszkoda oznacza objazd."
      },
      {
        "tytul": "Wycena i termin",
        "opis": "Podajemy jedną, konkretną kwotę. Składają się na nią wymiary, masa, odległość, rodzaj zezwolenia i ewentualny pilot."
      },
      {
        "tytul": "Zezwolenia, piloci",
        "opis": "Wnioski składamy my, pilotów też umawiamy my. Proste zezwolenie: zwykle kilka dni. Największe gabaryty: dłużej."
      },
      {
        "tytul": "Załadunek, przejazd, rozładunek",
        "opis": "Ładunek trzymają pasy, łańcuchy, kliny i podkłady. Dźwig organizujemy, gdy jest potrzebny. O każdym etapie informujemy na bieżąco."
      }
    ],
    "przygotuj": {
      "tytul": "Dane potrzebne do wyceny",
      "lista": [
        "Rodzaj ładunku: nazwa, model, zdjęcie",
        "Wymiary: długość, szerokość, wysokość",
        "Masa z osprzętem",
        "Adres załadunku i adres rozładunku",
        "Termin, o ile jest znany",
        "Elementy możliwe do zdemontowania"
      ],
      "uwaga": "Brakuje części danych? Wystarczy telefon, resztę ustalimy razem."
    }
  },
  "pytaniaStrona": {
    "tytul": "Częste pytania",
    "lead": "Zwięzłe odpowiedzi na najczęstsze pytania. Po resztę zadzwoń.",
    "grupy": [
      {
        "nazwa": "Cena",
        "lista": [
          {
            "p": "Czy wycena jest płatna?",
            "o": "Nie. Wycena jest bezpłatna: wystarczy telefon albo zostawiony numer."
          },
          {
            "p": "Co składa się na cenę przewozu?",
            "o": "Wymiary i masa ładunku, długość trasy, rodzaj zezwolenia oraz pilot, jeśli jest wymagany."
          },
          {
            "p": "Jakie dane są potrzebne?",
            "o": "Na start: numer telefonu. W rozmowie ustalamy wymiary, masę, adresy załadunku i rozładunku oraz termin. Bez wymiarów wystarczy model maszyny."
          },
          {
            "p": "Czy obsługujecie klientów indywidualnych?",
            "o": "Tak. Przewozimy ładunki zarówno dużych firm, jak i osób prywatnych."
          }
        ]
      },
      {
        "nazwa": "Zezwolenia",
        "lista": [
          {
            "p": "Kiedy ładunek wymaga zezwolenia?",
            "o": "Rozstrzygają wymiary i masa całego zestawu. Weryfikujemy je przy każdym zleceniu, a odpowiedź pada już w pierwszej rozmowie."
          },
          {
            "p": "Jak długo czeka się na zezwolenie?",
            "o": "Prostsze przejazdy: zwykle kilka dni. Największe gabaryty: dłużej, dlatego zgłoszenie warto wysłać z wyprzedzeniem."
          },
          {
            "p": "Który urząd wydaje zezwolenie?",
            "o": "To zależy od kategorii: starosta, naczelnik urzędu celno-skarbowego, prezydent miasta albo GDDKiA. Wnioski składamy my."
          },
          {
            "p": "Kiedy zestaw jedzie z pilotem?",
            "o": "Powyżej 23 m długości, 3,2 m szerokości albo 60 t: jeden pilot. Powyżej 30 m, 3,6 m albo 80 t: dwa samochody pilotów."
          },
          {
            "p": "Transport ponadnormatywny a ponadgabarytowy: jaka różnica?",
            "o": "Praktycznie żadna. „Nienormatywny” to termin z przepisów, „ponadgabarytowy” to określenie potoczne."
          }
        ]
      },
      {
        "nazwa": "Przewóz",
        "lista": [
          {
            "p": "Jakie są maksymalne wymiary i masa ładunku?",
            "o": "Do 300 ton i do 6,5 m szerokości. O możliwości przejazdu decydują ostatecznie zestaw i trasa, dlatego sprawdzamy każdy ładunek po wymiarach."
          },
          {
            "p": "Czym zabezpieczacie ładunek?",
            "o": "Pasy, łańcuchy, kliny i podkłady: dobór zależy od masy i kształtu. Pod jachty i łopaty wiatraków idą osobne podpory."
          },
          {
            "p": "Czy organizujecie załadunek?",
            "o": "Tak. Koordynujemy załadunek i rozładunek, a gdy trzeba, organizujemy także dźwig."
          },
          {
            "p": "Jakimi naczepami dysponujecie?",
            "o": "Firanki i BDE, megi, firanki poszerzane, platformy, niskopodwozia, vario, tiefbetty oraz Kesselbrücke. Wybór zależy od ładunku i trasy."
          }
        ]
      },
      {
        "nazwa": "Zagranica i firma",
        "lista": [
          {
            "p": "Czy przywozicie maszyny z zagranicy?",
            "o": "Tak. Regularne kierunki to Anglia, Niemcy, Skandynawia i Wschód, a sieć partnerów pozwala nam jeździć po całej Europie."
          },
          {
            "p": "Czy odbieracie maszyny z aukcji?",
            "o": "Tak. Odbiór z aukcji i z placów dealerskich realizujemy w całej Europie."
          },
          {
            "p": "Od kiedy firma działa?",
            "o": "Od 2007 roku. W tym czasie powstała własna flota i sieć partnerów w Europie."
          }
        ]
      }
    ]
  },
  "dlaczego": [
    {
      "ikona": "kalendarz",
      "tytul": "W trasie od 2007",
      "opis": "Żaden przewóz ponadnormatywny nie jest typowy. Każdy ma własny plan."
    },
    {
      "ikona": "naczepa",
      "tytul": "Własna flota",
      "opis": "Flotę rozbudowujemy od lat: od firanek po tiefbetty."
    },
    {
      "ikona": "kierownica",
      "tytul": "Kierowcy z praktyką",
      "opis": "Na co dzień wożą ładunki większe, niż przewiduje norma."
    },
    {
      "ikona": "rozmowa",
      "tytul": "Bieżąca informacja",
      "opis": "Od załadunku do rozładunku wiadomo, na jakim etapie jest przewóz."
    }
  ],
  "liczby": {
    "tytul": "Liczby",
    "lista": [
      {
        "liczba": "300 t",
        "opis": "ładowność największego zestawu"
      },
      {
        "liczba": "6,5 m",
        "opis": "maksymalna szerokość ładunku"
      },
      {
        "liczba": "16",
        "opis": "typów zestawów"
      },
      {
        "liczba": "2007",
        "opis": "rok, od którego jeździmy"
      }
    ],
    "kierunkiTytul": "Kierunki",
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
    "tytul": "Kontakt w sprawie przewozu",
    "lead": "Telefon, e-mail albo formularz z numerem. Wycena nic nie kosztuje.",
    "dane": "Dane kontaktowe",
    "telefon": "Telefon",
    "mail": "E-mail",
    "adres": "Siedziba",
    "kierunki": "Jeździmy",
    "kierunkiOpis": "Polska, Niemcy, Anglia, Skandynawia, Wschód oraz reszta Europy"
  },
  "form": {
    "tytul": "Oddzwonimy",
    "tekst": "Wystarczy numer. O szczegóły zapytamy w rozmowie.",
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
    "drobne": "Obowiązkowy jest tylko numer telefonu. Pozostałe dane można uzupełnić w rozmowie. Wycena jest bezpłatna.",
    "oddzwonimy": "Oddzwonimy z wyceną na numer {tel}.",
    "jeszcze": "Wyślij kolejne zapytanie",
    "dalejTytul": "Po wysłaniu",
    "dalej": [
      {
        "tytul": "Telefon od nas",
        "opis": "Uzupełniamy dane o ładunku i trasie."
      },
      {
        "tytul": "Dobór zestawu",
        "opis": "Ustalamy naczepę, zezwolenia, pilotów i trasę."
      },
      {
        "tytul": "Cena",
        "opis": "Jedna konkretna kwota. Sama wycena jest bezpłatna."
      }
    ],
    "wolisz": "Szybciej przez telefon?",
    "linkWPasie": "Masz wymiary i trasę?",
    "linkWPasieNapis": "Wypełnij formularz wyceny"
  },
  "usluga": {
    "skrot": "Dane przewozu",
    "przewozimy": "Co przewozimy",
    "kroki": "Przebieg przewozu",
    "pamietaj": "Ważne",
    "pytania": "Częste pytania o ten ładunek",
    "inne": "Pozostałe ładunki",
    "zdjecie": "Zdjęcie",
    "pytajTelefon": "Zapytaj przez telefon"
  }
};
