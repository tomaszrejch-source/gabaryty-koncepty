// Treść strony nr 32 po polsku. Fakty pochodzą z transportgabarytowy.pl (te same co na stronach nr 30 i 31).
// Układ zakładek i tematy przeglądów są wzorowane na baumann-move.com, teksty są napisane od nowa.
// Wygląd od 1.01.2027: jasna strona z zielonymi tablicami (własny projekt, zamiast czarnego ze zdjęciami na cały ekran).
// Zdania tej strony są osobne: nie powtarzają się na stronach 31, 33 i 34.
// Typ Tresc powstaje z tego pliku, więc wersja angielska musi mieć dokładnie te same pola.
import type { KluczNaczep, KluczSerwisu, KluczUslugi, Sekcja } from './strony.ts';
import type { IdZestawu, Rodzina } from './zestawy.ts';
import { PRZEJETE_PL } from './przejete-pl.ts';

type Przeglad = {
  tytul: string;
  haslo: string;
  akapity: string[];
  listy: { tytul: string; pozycje: string[] }[];
  kafle: string; // nagłówek nad kaflami podzakładek
  foto: string;
  punkt: string;
};

type StronaNaczep = {
  nazwa: string; // na pasku podzakładek i na kaflu
  znak: string; // krótka liczba przy nazwie na liście naczep
  tytul: string;
  haslo: string;
  akapit: string;
  rodziny: Rodzina[]; // rysunki i opisy
  zestawy: IdZestawu[]; // wiersze tabeli; pusta lista, gdy naczepa nie ma zestawów w tabeli
  ladunki: KluczUslugi[]; // co na niej najczęściej jeździ
};

type StronaSerwisu = {
  nazwa: string;
  tytul: string;
  haslo: string;
  akapity: string[];
  listy: { tytul: string; pozycje: string[] }[];
  foto: string;
  punkt: string;
};

export const PL = {
  lang: 'pl' as 'pl' | 'en',
  nazwa: 'Transport Gabarytowy',
  meta: {
    tytul: 'Transport Gabarytowy: transport ponadgabarytowy w Polsce i w Europie',
    opis: 'Transport ponadgabarytowy maszyn, zbiorników, jachtów i domów modułowych. Zestawy do 300 t, komplet zezwoleń i pilotaż. Bezpłatna wycena przez telefon.',
  },
  pomin: 'Przejdź do treści',
  doGory: 'Do góry',
  menu: 'Menu',
  menuOtworz: 'Otwórz menu',
  menuZamknij: 'Zamknij menu',
  jezyk: { etykieta: 'English version', skrot: 'EN' },
  zakladki: {
    transport: 'Transport',
    ladunki: 'Ładunki',
    serwis: 'Serwis',
    firma: 'Firma',
    wycena: 'Wycena',
    kontakt: 'Kontakt',
  },
  start: 'Start',
  przeglad: 'Przegląd',
  podzakladki: 'Podstrony tej zakładki',
  zadzwon: 'Zadzwoń',
  zostawNumer: 'Zostaw numer',
  sciezka: 'Ścieżka strony',

  home: {
    h1: 'Transport ponadgabarytowy',
    lead: 'Maszyny, zbiorniki, jachty, domy modułowe. Trasy po Polsce i Europie od 2007 roku.',
    foto: '23',
    alt: 'Segment wieży wiatraka jedzie wąską drogą między polami',
    punkt: '40% 62%',
    panele: [
      {
        sekcja: 'transport' as Sekcja,
        tytul: 'Flota na każdy ciężar',
        tekst: 'Od naczepy z plandeką po Kesselbrücke. Szesnaście typów zestawów, do 300 t i 6,5 m szerokości.',
        przycisk: 'Zobacz naczepy',
        foto: '29',
        punkt: '55% 50%',
      },
      {
        sekcja: 'ladunki' as Sekcja,
        tytul: 'Osiem rodzajów ładunków',
        tekst: 'Maszyny, zbiorniki, jachty, domy i całe linie produkcyjne. Każdy ładunek ma własny plan przewozu.',
        przycisk: 'Zobacz ładunki',
        foto: '13',
        punkt: '60% 55%',
      },
      {
        sekcja: 'serwis' as Sekcja,
        tytul: 'Zezwolenia, trasa i piloci',
        tekst: 'Formalności załatwiamy w Polsce i w każdym kraju na trasie. Urzędy zostają po naszej stronie.',
        przycisk: 'Zobacz serwis',
        foto: '33',
        punkt: '45% 45%',
      },
      {
        sekcja: 'firma' as Sekcja,
        tytul: 'W trasie od 2007 roku',
        tekst: 'Własna flota, kierowcy od gabarytów i jeden opiekun zlecenia, od telefonu do rozładunku.',
        przycisk: 'Poznaj firmę',
        foto: '41',
        punkt: '35% 50%',
      },
    ],
  },

  cta: {
    tytul: 'Duży ładunek do przewiezienia?',
    tekst: 'Zostaw numer telefonu. Oddzwonimy z pytaniami o szczegóły i bezpłatnie wycenimy przewóz.',
    foto: '103',
  },

  wycenaStrona: {
    tytul: 'Wycena transportu',
    haslo: 'Podaj dane ładunku i trasę. Wycenę przygotujemy bezpłatnie.',
    foto: '90',
    punkt: '50% 55%',
  },

  // Przeglądy czterech zakładek głównych: hasło, krótki wstęp, listy i kafle podzakładek.
  sekcje: {
    transport: {
      tytul: 'Transport',
      haslo: 'Ciężkie ładunki, prosta droga.',
      akapity: [
        'Przewozimy to, co nie mieści się na zwykłej naczepie: za szerokie, za wysokie, za długie albo za ciężkie. Liczy się, żeby dojechało całe, bezpiecznie i na czas.',
        'Mamy własną flotę i kierowców, którzy na co dzień jeżdżą z gabarytami. Dobór naczepy do masy, wymiarów i trasy należy do nas.',
      ],
      listy: [
        {
          tytul: 'Właściwa naczepa do Twojego ładunku',
          pozycje: [
            'Naczepy standardowe: firanka, mega, firanka poszerzana i platforma',
            'Niskopodwozia: 25–70 t',
            'Vario: 60–80 t',
            'Tiefbetty: 48–75 t',
            'Kesselbrücke: do 100 t',
            'Ładunki cięższe, do 300 t: wycena indywidualna',
          ],
        },
        {
          tytul: 'W każdym przewozie',
          pozycje: ['Dobór naczepy', 'Zezwolenia i piloci', 'Sprawdzenie trasy', 'Mocowanie ładunku', 'Jeden opiekun zlecenia'],
        },
      ],
      kafle: 'Wybierz naczepę',
      foto: '29',
      punkt: '55% 50%',
    },
    ladunki: {
      tytul: 'Ładunki',
      haslo: 'Każdy centymetr policzony.',
      akapity: [
        'Nie ma dwóch identycznych przewozów. Dla każdego powstaje osobny plan: naczepa, trasa, zezwolenia, mocowanie.',
        'Przy ładunkach wysokich i szerokich decydują centymetry. Wiadukty, mosty, ronda i zwężenia sprawdzamy przed wyjazdem zestawu.',
        'Kierowcy na co dzień wożą ładunki ponadnormatywne. Informację o przebiegu przewozu dostajesz na każdym etapie.',
      ],
      listy: [
        {
          tytul: 'Czym mocujemy ładunek',
          pozycje: ['Pasy i łańcuchy', 'Kliny i podkłady', 'Osobne podpory pod jachty i łopaty wiatraków', 'Dźwig, gdy jest potrzebny: organizujemy go'],
        },
      ],
      kafle: 'Wybierz ładunek',
      foto: '13',
      punkt: '62% 50%',
    },
    serwis: {
      tytul: 'Serwis',
      haslo: 'Sam przejazd to dopiero połowa roboty.',
      akapity: [
        'Zanim zestaw ruszy, trzeba dobrać naczepę, sprawdzić trasę i zdobyć zezwolenia. Robimy to za Ciebie.',
        'Zlecenie prowadzi jeden opiekun: od pierwszej rozmowy po rozładunek. O każdym etapie informuje na bieżąco.',
      ],
      listy: [
        {
          tytul: 'Przed każdym przejazdem',
          pozycje: [
            'Dobór naczepy do masy, wymiarów i dojazdu',
            'Sprawdzenie trasy: wiadukty, mosty, ronda i zwężenia',
            'Wnioski i zezwolenia, krajowe i zagraniczne',
            'Piloci, a przy największych ładunkach eskorta policji',
            'Ekspertyza mostu dla zestawów zbyt ciężkich na zwykły przejazd',
          ],
        },
      ],
      kafle: 'Co robimy za Ciebie',
      foto: '33',
      punkt: '45% 45%',
    },
    firma: {
      tytul: 'Firma',
      haslo: 'Mamy moc do bycia najlepszymi.',
      akapity: [
        'Jesteśmy firmą transportową, działamy od 2007 roku. Nasza specjalność to ładunki, których zwykła naczepa nie zabierze.',
        'Jeździmy własną flotą, a sieć partnerów otwiera nam trasy w całej Europie.',
        'Nasi klienci to duże firmy i osoby prywatne.',
      ],
      listy: [],
      kafle: 'Dowiedz się więcej',
      foto: '41',
      punkt: '35% 50%',
    },
  } satisfies Record<Sekcja, Przeglad>,

  // Zakładka Transport: pięć stron naczep.
  naczepy: {
    standardowe: {
      nazwa: 'Naczepy standardowe',
      znak: '4 typy',
      tytul: 'Naczepy standardowe',
      haslo: 'Dla ładunków w normie i nieznacznie ją przekraczających.',
      akapit: 'Trzy typy z plandeką oraz otwarta platforma. Pod plandeką: ładunek do 3 m szerokości i 3 m wysokości.',
      rodziny: ['firanka', 'mega', 'firanka-poszerzana', 'platforma'],
      zestawy: [],
      ladunki: [],
    },
    niskopodwozia: {
      nazwa: 'Niskopodwozia',
      znak: '25–70 t',
      tytul: 'Niskopodwozia',
      haslo: 'Niski pokład i najazdy. Maszyna wjeżdża o własnych siłach.',
      akapit: 'Sześć zestawów od 25 do 70 ton, na dwóch do sześciu osiach. Dobieramy je do masy i szerokości maszyny.',
      rodziny: ['niskopodwozie'],
      zestawy: ['semi-2', 'nisko-3', 'nisko-4', 'semi-4', 'nisko-5', 'nisko-6'],
      ladunki: ['budowlane', 'rolnicze', 'lesne', 'jachty', 'domy'],
    },
    vario: {
      nazwa: 'Vario',
      znak: '60–80 t',
      tytul: 'Naczepy Vario',
      haslo: 'Szeroki, rozsuwany pokład do ciężkich i szerokich ładunków.',
      akapit: 'Dwa zestawy, na 60 i na 80 ton, na pięciu albo sześciu osiach.',
      rodziny: ['vario'],
      zestawy: ['vario-5', 'vario-6'],
      ladunki: [],
    },
    tiefbetty: {
      nazwa: 'Tiefbetty',
      znak: '48–75 t',
      tytul: 'Tiefbetty',
      haslo: 'Pokład opuszczony między osiami. Wybierany, gdy o przejeździe decydują centymetry wysokości.',
      akapit: 'Trzy zestawy od 48 do 75 ton. Pokład leży metr nad drogą albo niżej.',
      rodziny: ['tiefbett'],
      zestawy: ['tief-4', 'tief-r', 'tief-w'],
      ladunki: ['budowlane', 'rolnicze', 'zbiorniki', 'jachty', 'domy', 'lesne'],
    },
    kesselbrucke: {
      nazwa: 'Kesselbrücke',
      znak: 'do 100 t',
      tytul: 'Kesselbrücke',
      haslo: 'Zbiornik spoczywa między belkami naczepy, nisko nad jezdnią.',
      akapit: 'Zestaw na ośmiu osiach, do 100 ton. Szerokość od 3 do 4,8 m.',
      rodziny: ['kesselbrucke'],
      zestawy: ['kessel'],
      ladunki: ['zbiorniki'],
    },
  } satisfies Record<KluczNaczep, StronaNaczep>,
  naczepyWspolne: {
    tabela: 'Zestawy i ładowności',
    typy: 'Typy naczep',
    osie: 'Osie',
    ladunki: 'Co na niej jeździ',
    inne: 'Pozostałe naczepy',
    ciezsze: 'Ładunki cięższe, do 300 t, wyceniamy indywidualnie.',
  },

  // Zakładka Serwis: pięć stron.
  serwis: {
    doradztwo: {
      nazwa: 'Doradztwo',
      tytul: 'Doradztwo i wycena',
      haslo: 'Zacznij od numeru telefonu. Resztę ustalimy w rozmowie.',
      akapity: [
        'Dzwonimy i ustalamy wymiary, masę oraz trasę. Jeśli wymiarów brak, wystarczy model maszyny.',
        'Następnie dobieramy naczepę, sprawdzamy trasę i podajemy jedną kwotę. Wycena jest bezpłatna.',
      ],
      listy: [
        { tytul: 'Dane potrzebne do wyceny', pozycje: PRZEJETE_PL.jakStrona.przygotuj.lista },
        { tytul: 'Od czego zależy cena', pozycje: ['Wymiary i masa ładunku', 'Długość trasy', 'Rodzaj zezwolenia', 'To, czy potrzebny jest pilot'] },
      ],
      foto: '10',
      punkt: '50% 50%',
    },
    zezwolenia: {
      nazwa: 'Zezwolenia',
      tytul: 'Komplet zezwoleń w naszych rękach',
      haslo: 'Wnioski, trasa, piloci, eskorta. Bez Twoich wizyt w urzędach.',
      akapity: [
        'Rodzaj zezwolenia zależy od wymiarów, masy i dróg na trasie. Komplet wniosków składamy także w każdym kraju, przez który przejeżdża zestaw.',
        'Prostsze przejazdy: zwykle kilka dni. Największe gabaryty potrzebują więcej czasu, dlatego zgłoszenie warto wysłać wcześniej.',
      ],
      listy: [],
      foto: '8',
      punkt: '40% 50%',
    },
    trasa: {
      nazwa: 'Trasa',
      tytul: 'Trasę sprawdzamy przed wyjazdem',
      haslo: 'Wiadukty, mosty, ronda i zwężenia znamy, zanim zestaw ruszy.',
      akapity: [
        'Pod lupę idą wiadukty, mosty, ronda, zwężenia i ograniczenia nacisku osi. Każda przeszkoda to zaplanowany objazd.',
        'Wysoki ładunek jedzie na najniższym możliwym pokładzie, bo o przejeździe decydują centymetry.',
      ],
      listy: [
        { tytul: 'Na co patrzymy', pozycje: ['Wiadukty i mosty', 'Ronda i zwężenia', 'Ograniczenia nacisku osi', 'Dojazd do miejsca załadunku i rozładunku'] },
        {
          tytul: 'Gdy zestaw jest za ciężki albo za duży',
          pozycje: ['Zamawiamy ekspertyzę mostu', 'Planujemy objazd', 'Przy największych ładunkach jedziemy jedną, dokładnie wyznaczoną trasą'],
        },
      ],
      foto: '52',
      punkt: '45% 55%',
    },
    pilotaz: {
      nazwa: 'Pilotaż',
      tytul: 'Pilot jedzie z nami',
      haslo: 'Pilotów zapewniamy my. Przy największych ładunkach dochodzi eskorta policji.',
      akapity: ['To, czy pilot jest potrzebny, zależy od wymiarów i masy całego zestawu, razem z naczepą. Sprawdzamy to przy każdym zleceniu.'],
      listy: [],
      foto: '29',
      punkt: '55% 50%',
    },
    zaladunek: {
      nazwa: 'Załadunek',
      tytul: 'Załadunek i mocowanie',
      haslo: 'Koordynujemy załadunek i rozładunek. Dźwig organizujemy, gdy jest potrzebny.',
      akapity: [
        'Maszyny na kołach i gąsienicach wjeżdżają na niską naczepę po najazdach. Otwartą platformę ładujemy z boku albo dźwigiem z góry.',
        'Sposób mocowania zależy od masy i kształtu ładunku. O przebiegu prac informujemy na bieżąco.',
      ],
      listy: [{ tytul: 'Czym mocujemy', pozycje: ['Pasy', 'Łańcuchy', 'Kliny', 'Podkłady', 'Osobne podpory pod jachty i łopaty wiatraków'] }],
      foto: '46',
      punkt: '50% 55%',
    },
  } satisfies Record<KluczSerwisu, StronaSerwisu>,
  pilociTytul: 'Kiedy jedzie pilot',
  serwisInne: 'Pozostałe usługi',
  kategorieUwaga: 'O kategorii decydują wymiary całego zestawu wraz z naczepą.',

  // Zakładka Firma.
  firmaStrona: {
    dlaczegoTytul: 'W skrócie o nas',
    kierunkiTytul: 'Kierunki',
    liczbyTytul: 'Liczby',
    jak: { nazwa: 'Jak pracujemy', foto: '63', punkt: '55% 55%' },
    pytania: { nazwa: 'Pytania', foto: '39', punkt: '55% 50%' },
  },

  ladunekStrona: { foto: 'Zdjęcia', naczepa: 'Naczepy do tego ładunku' },
  // Krótkie nazwy ładunków na pasku podzakładek, żeby wszystkie zmieściły się w jednym rzędzie.
  ladunkiKrotko: {
    budowlane: 'Budowlane',
    rolnicze: 'Rolnicze',
    zbiorniki: 'Zbiorniki',
    wiatraki: 'Wiatraki',
    jachty: 'Jachty',
    domy: 'Domy',
    fabryki: 'Fabryki',
    lesne: 'Leśne',
  } satisfies Record<KluczUslugi, string>,

  stopka: {
    haslo: 'Firma transportowa. Przewozy ponadnormatywne od 2007 roku.',
    kontakt: 'Kontakt',
    prawa: 'Strona próbna nr 32.',
  },

  ...PRZEJETE_PL,
};

export type Tresc = typeof PL;
