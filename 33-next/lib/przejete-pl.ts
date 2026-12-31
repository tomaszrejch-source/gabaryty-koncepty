// Teksty przejęte bez zmian ze strony nr 31 (dane naczep, kategorie zezwoleń, pytania, formularz).
// Fakty pochodzą z transportgabarytowy.pl. Progi pilotów są tu bez wysokości, tak jak na stronie nr 31.
export const PRZEJETE_PL = {
  "rodziny": {
    "firanka": {
      "nazwa": "Firanka / BDE",
      "plakietka": "2,48 × 2,7 m",
      "opis": "Zwykła naczepa z plandeką. Na palety, skrzynie i maszyny, które mieszczą się w normie.",
      "dane": [
        "szerokość 2,48 m",
        "wysokość 2,7 m"
      ]
    },
    "mega": {
      "nazwa": "Mega",
      "plakietka": "2,48 × 3,0 m",
      "opis": "Niższa podłoga i trzy metry wysokości w środku.",
      "dane": [
        "szerokość 2,48 m",
        "wysokość 3,0 m"
      ]
    },
    "firanka-poszerzana": {
      "nazwa": "Firanka poszerzana",
      "plakietka": "3,0 × 3,0 m",
      "opis": "Rozsuwa się na szerokość. Szeroka maszyna jedzie pod plandeką, sucha i zasłonięta.",
      "dane": [
        "szerokość 3,0 m",
        "wysokość 3,0 m"
      ]
    },
    "platforma": {
      "nazwa": "Platforma 13,6 m",
      "plakietka": "13,6 m",
      "opis": "Otwarta, bez dachu i ścian. Ładujemy ją z boku albo dźwigiem z góry.",
      "dane": [
        "długość 13,6 m",
        "szerokość 2,48 m"
      ]
    },
    "niskopodwozie": {
      "nazwa": "Niskopodwozie",
      "plakietka": "25–70 t",
      "opis": "Niski pokład i najazdy. Koparka albo ciągnik wjeżdża na nią o własnych siłach.",
      "dane": [
        "szerokość 2,5–3,4 m",
        "pokład od 0,9 m"
      ]
    },
    "vario": {
      "nazwa": "Vario",
      "plakietka": "60–80 t",
      "opis": "Szeroki, rozsuwany pokład na pięciu albo sześciu osiach. Do ciężkich i szerokich ładunków.",
      "dane": [
        "szerokość 2,75–3,25 m",
        "pokład od 0,94 m"
      ]
    },
    "tiefbett": {
      "nazwa": "Tiefbett",
      "plakietka": "48–75 t",
      "opis": "Pokład obniżony między osiami. Na wysokie ładunki, gdy liczy się każdy centymetr.",
      "dane": [
        "szerokość 2,75–3,84 m",
        "pokład od 0,9 m"
      ]
    },
    "kesselbrucke": {
      "nazwa": "Kesselbrücke",
      "plakietka": "do 100 t",
      "opis": "Zbiornik leży między belkami naczepy, tuż nad drogą.",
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
    "tytul": "Zestawy od najlżejszego do najcięższego",
    "kolumny": [
      "Zestaw",
      "Ładowność",
      "Szerokość",
      "Wysokość pokładu"
    ],
    "pokladKrotko": "Pokład",
    "uwaga": "Cięższe ładunki, do 300 t, liczymy osobno."
  },
  "kategorie": {
    "tytul": "Pięć kategorii zezwoleń",
    "sub": "Liczą się wymiary całego zestawu, razem z naczepą.",
    "etykiety": {
      "drogi": "Drogi",
      "wydaje": "Wydaje"
    },
    "lista": [
      {
        "nr": "I",
        "tytul": "Szeroki, ale lekki",
        "opis": "Do 3,5 m szerokości. Długość, wysokość i masa w normie.",
        "drogi": "publiczne, bez autostrad i ekspresówek",
        "wydaje": "starosta"
      },
      {
        "nr": "II",
        "tytul": "Trochę za duży",
        "opis": "Do 3,2 m szerokości, 23 m długości i 4,3 m wysokości. Masa w normie.",
        "drogi": "wszystkie publiczne",
        "wydaje": "starosta albo naczelnik urzędu celno-skarbowego"
      },
      {
        "nr": "III",
        "tytul": "Większy, po krajówkach",
        "opis": "Do 3,4 m szerokości i 4,3 m wysokości. Do 23 m długości, a przy skrętnych osiach do 30 m. Masa w normie.",
        "drogi": "krajowe",
        "wydaje": "GDDKiA albo naczelnik urzędu celno-skarbowego"
      },
      {
        "nr": "IV",
        "tytul": "Cięższy, do 60 ton",
        "opis": "Wymiary jak w kategorii III. Na dwujezdniowych autostradach i ekspresówkach do 4 m szerokości.",
        "drogi": "wszystkie publiczne",
        "wydaje": "GDDKiA"
      },
      {
        "nr": "V",
        "tytul": "Wszystko, co większe",
        "opis": "Jedna, dokładnie wyznaczona trasa. Zezwolenie jest ważne 14 dni, a na kilka przejazdów 30 dni.",
        "drogi": "tylko trasa z zezwolenia",
        "wydaje": "GDDKiA albo prezydent miasta"
      }
    ],
    "zrodlo": "Kategorie obowiązują od 13 marca 2021. Źródło:",
    "zrodloNazwa": "Ministerstwo Infrastruktury"
  },
  "piloci": {
    "jeden": {
      "tytul": "Jeden samochód",
      "opis": "Gdy zestaw przekracza choć jedną z tych wartości:"
    },
    "dwa": {
      "tytul": "Dwa samochody",
      "opis": "Z przodu i z tyłu, gdy zestaw przekracza choć jedną z tych wartości:"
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
    "tytul": "Jak pracujemy",
    "lead": "Sześć kroków i jeden opiekun, który pilnuje ich wszystkich.",
    "plakietki": [
      "Darmowa wycena",
      "Jeden opiekun zlecenia",
      "Zezwolenia po naszej stronie",
      "Polska i cała Europa"
    ],
    "kroki": [
      {
        "tytul": "Zostawiasz numer",
        "opis": "Oddzwaniamy i pytamy o wymiary, masę i trasę. Możesz też zadzwonić od razu."
      },
      {
        "tytul": "Dobór naczepy",
        "opis": "Patrzymy na masę, wymiary i dojazd. Przy wysokich ładunkach liczy się każdy centymetr, więc wybieramy najniższy pokład."
      },
      {
        "tytul": "Sprawdzenie trasy",
        "opis": "Wiadukty, mosty, ronda, zwężenia i ograniczenia nacisku osi. Gdy coś przeszkadza, planujemy objazd."
      },
      {
        "tytul": "Cena i termin",
        "opis": "Dostajesz konkretną kwotę. Zależy od wymiarów, masy, odległości, rodzaju zezwolenia i tego, czy potrzebny jest pilot."
      },
      {
        "tytul": "Zezwolenia i piloci",
        "opis": "Składamy wnioski i umawiamy pilotów. Proste zezwolenia to zwykle kilka dni, a największe gabaryty wymagają więcej czasu."
      },
      {
        "tytul": "Załadunek, droga, rozładunek",
        "opis": "Mocujemy ładunek pasami, łańcuchami, klinami i podkładami. W razie potrzeby organizujemy dźwig. Na każdym etapie dajemy Ci znać."
      }
    ],
    "przygotuj": {
      "tytul": "Co warto mieć pod ręką",
      "lista": [
        "Co przewozisz: nazwa, model i zdjęcie",
        "Długość, szerokość i wysokość",
        "Masa razem z osprzętem",
        "Miejsce załadunku i rozładunku",
        "Termin, jeśli go znasz",
        "Czy coś da się zdemontować"
      ],
      "uwaga": "Nie masz wszystkiego? Nic nie szkodzi. Zadzwoń, a pomożemy to ustalić."
    }
  },
  "pytaniaStrona": {
    "tytul": "Pytania i odpowiedzi",
    "lead": "Krótko i konkretnie. Gdy czegoś brakuje, zadzwoń.",
    "grupy": [
      {
        "nazwa": "Cena",
        "lista": [
          {
            "p": "Ile kosztuje wycena?",
            "o": "Nic. Zadzwoń albo zostaw numer, a oddzwonimy."
          },
          {
            "p": "Od czego zależy cena przewozu?",
            "o": "Od wymiarów i masy ładunku, długości trasy, rodzaju zezwolenia i tego, czy potrzebny jest pilot."
          },
          {
            "p": "Jakie dane podać?",
            "o": "Na początek wystarczy numer telefonu. W rozmowie zapytamy o wymiary, masę, miejsce załadunku i rozładunku oraz termin. Gdy ich nie znasz, podaj model maszyny."
          },
          {
            "p": "Czy pracujecie z osobami prywatnymi?",
            "o": "Tak. Wozimy dla dużych firm i dla klientów indywidualnych."
          }
        ]
      },
      {
        "nazwa": "Zezwolenia",
        "lista": [
          {
            "p": "Czy mój ładunek wymaga zezwolenia?",
            "o": "To zależy od wymiarów i masy całego zestawu. Sprawdzamy to przy każdym zleceniu i mówimy od razu w rozmowie."
          },
          {
            "p": "Ile trwa załatwienie zezwolenia?",
            "o": "Przy prostszych przejazdach to zwykle kilka dni. Przy największych gabarytach trzeba liczyć więcej, dlatego warto odezwać się wcześniej."
          },
          {
            "p": "Kto wydaje zezwolenie?",
            "o": "Zależnie od kategorii starosta, naczelnik urzędu celno-skarbowego, prezydent miasta albo GDDKiA. Wnioski składamy za Ciebie."
          },
          {
            "p": "Kiedy potrzebny jest pilot?",
            "o": "Gdy zestaw przekracza 23 m długości, 3,2 m szerokości albo 60 t. Powyżej 30 m, 3,6 m albo 80 t jadą dwa samochody pilotów."
          },
          {
            "p": "Czym różni się transport ponadnormatywny od ponadgabarytowego?",
            "o": "W praktyce to to samo. „Nienormatywny” to słowo z przepisów, a „ponadgabarytowy” to nazwa potoczna."
          }
        ]
      },
      {
        "nazwa": "Przewóz",
        "lista": [
          {
            "p": "Jak duży ładunek możecie zabrać?",
            "o": "Do 300 ton i 6,5 m szerokości. Ostatecznie decydują zestaw i trasa, więc podaj wymiary, a sprawdzimy."
          },
          {
            "p": "Jak mocujecie ładunek?",
            "o": "Pasami, łańcuchami, klinami i podkładami, zależnie od masy i kształtu. Jachty i łopaty wiatraków dostają osobne podpory."
          },
          {
            "p": "Czy pomagacie przy załadunku?",
            "o": "Tak, zgrywamy załadunek i rozładunek, a w razie potrzeby organizujemy dźwig."
          },
          {
            "p": "Jakie macie naczepy?",
            "o": "Firanki i BDE, megi, firanki poszerzane, platformy, niskopodwozia, vario, tiefbetty i Kesselbrücke. Dobieramy je do ładunku i trasy."
          }
        ]
      },
      {
        "nazwa": "Zagranica i firma",
        "lista": [
          {
            "p": "Czy wozicie maszyny z zagranicy?",
            "o": "Tak, regularnie z Anglii, Niemiec, Skandynawii i ze Wschodu. Dzięki sieci partnerów jeździmy po całej Europie."
          },
          {
            "p": "Czy odbierzecie maszynę z aukcji?",
            "o": "Tak, odbieramy maszyny z aukcji i placów dealerskich w całej Europie."
          },
          {
            "p": "Od kiedy działacie?",
            "o": "Od 2007 roku. Przez ten czas zbudowaliśmy własną flotę i sieć partnerów w Europie."
          }
        ]
      }
    ]
  },
  "dlaczego": [
    {
      "ikona": "kalendarz",
      "tytul": "Od 2007 roku",
      "opis": "Każdy taki przewóz jest inny, dlatego do każdego robimy osobny plan."
    },
    {
      "ikona": "naczepa",
      "tytul": "Własne naczepy",
      "opis": "Od lat inwestujemy we własną flotę, od firanek po tiefbetty."
    },
    {
      "ikona": "kierownica",
      "tytul": "Kierowcy od gabarytów",
      "opis": "Specjalizują się w ładunkach, które nie mieszczą się w normie."
    },
    {
      "ikona": "rozmowa",
      "tytul": "Stały kontakt",
      "opis": "Wiesz, co się dzieje na każdym etapie, od załadunku po rozładunek."
    }
  ],
  "liczby": {
    "tytul": "Firma w liczbach",
    "lista": [
      {
        "liczba": "300 t",
        "opis": "uniesie największy zestaw"
      },
      {
        "liczba": "6,5 m",
        "opis": "szerokości może mieć ładunek"
      },
      {
        "liczba": "16",
        "opis": "typów zestawów do wyboru"
      },
      {
        "liczba": "2007",
        "opis": "od tego roku jesteśmy w trasie"
      }
    ],
    "kierunkiTytul": "Dokąd jeździmy",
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
    "tytul": "Porozmawiajmy o Twoim ładunku",
    "lead": "Zadzwoń, napisz albo zostaw numer. Wycena jest bezpłatna.",
    "dane": "Najszybciej przez telefon",
    "telefon": "Telefon",
    "mail": "E-mail",
    "adres": "Siedziba",
    "kierunki": "Jeździmy",
    "kierunkiOpis": "Polska, Niemcy, Anglia, Skandynawia, Wschód i cała Europa"
  },
  "form": {
    "tytul": "Zadzwonimy do Ciebie",
    "tekst": "Zostaw numer, a my zapytamy o resztę.",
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
    "drobne": "Wystarczy sam numer telefonu, resztę ustalimy w rozmowie. Wycena jest bezpłatna.",
    "oddzwonimy": "Oddzwonimy z wyceną na numer {tel}.",
    "jeszcze": "Wyślij kolejne zapytanie",
    "dalejTytul": "Co dalej?",
    "dalej": [
      {
        "tytul": "Oddzwaniamy",
        "opis": "Dopytamy o ładunek i trasę."
      },
      {
        "tytul": "Dobieramy zestaw",
        "opis": "Naczepa, zezwolenia, piloci i trasa przejazdu."
      },
      {
        "tytul": "Podajemy cenę",
        "opis": "Konkretna kwota. Za wycenę nic nie płacisz."
      }
    ],
    "wolisz": "Wolisz od razu porozmawiać?",
    "linkWPasie": "Wolisz podać wymiary i trasę?",
    "linkWPasieNapis": "Wypełnij formularz wyceny"
  },
  "usluga": {
    "skrot": "W skrócie",
    "przewozimy": "Co wozimy",
    "kroki": "Jak to robimy",
    "pamietaj": "O tym pamiętaj",
    "pytania": "Pytania o ten przewóz",
    "inne": "Inne ładunki",
    "zdjecie": "Zdjęcie",
    "pytajTelefon": "Zadzwoń i zapytaj"
  }
};
