// Treść strony nr 32 po polsku. Fakty pochodzą z transportgabarytowy.pl (te same co na stronach nr 30 i 31).
// Układ zakładek i tematy przeglądów są wzorowane na baumann-move.com, teksty są napisane od nowa.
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
    opis: 'Przewozimy maszyny, zbiorniki, jachty i domy modułowe. Własna flota do 300 t, zezwolenia i piloci po naszej stronie. Zostaw numer, oddzwonimy z ceną.',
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
    lead: 'Maszyny, zbiorniki, jachty i całe domy. W Polsce i w całej Europie, od 2007 roku.',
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
        tytul: 'Od koparki po łopatę wiatraka',
        tekst: 'Maszyny, zbiorniki, jachty, domy i całe linie produkcyjne. Do każdego ładunku robimy osobny plan.',
        przycisk: 'Zobacz ładunki',
        foto: '13',
        punkt: '60% 55%',
      },
      {
        sekcja: 'serwis' as Sekcja,
        tytul: 'Zezwolenia, trasa i piloci',
        tekst: 'Załatwiamy formalności w Polsce i w każdym kraju na trasie. Ty nie chodzisz do żadnego urzędu.',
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
    tytul: 'Masz coś dużego do przewiezienia?',
    tekst: 'Zostaw numer. Oddzwonimy, zapytamy o szczegóły i policzymy przewóz za darmo.',
    foto: '103',
  },

  wycenaStrona: {
    tytul: 'Wycena transportu',
    haslo: 'Opisz ładunek i trasę. Policzymy przewóz za darmo.',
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
        'Mamy własną flotę i kierowców, którzy na co dzień jeżdżą z gabarytami. Naczepę dobieramy do masy, wymiarów i trasy, więc nie musisz wybierać jej sam.',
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
            'Cięższe ładunki, do 300 t, liczymy osobno',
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
        'Każdy taki przewóz jest inny, dlatego do każdego robimy osobny plan: naczepa, trasa, zezwolenia i sposób mocowania.',
        'Przy wysokich i szerokich ładunkach liczy się każdy centymetr. Wiadukty, mosty, ronda i zwężenia sprawdzamy, zanim zestaw wyjedzie.',
        'Kierowcy specjalizują się w ładunkach, które nie mieszczą się w normie. Na każdym etapie wiesz, co się dzieje.',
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
        'Masz jednego opiekuna zlecenia, od pierwszej rozmowy do rozładunku. Na każdym etapie dajemy Ci znać, co się dzieje.',
      ],
      listy: [
        {
          tytul: 'Przed każdym przejazdem',
          pozycje: [
            'Dobór naczepy do masy, wymiarów i dojazdu',
            'Sprawdzenie trasy: wiadukty, mosty, ronda i zwężenia',
            'Wnioski i zezwolenia w Polsce i w każdym kraju na trasie',
            'Piloci, a przy największych ładunkach eskorta policji',
            'Ekspertyza mostu, gdy zestaw jest za ciężki na zwykły przejazd',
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
        'Jesteśmy firmą transportową. Od 2007 roku wozimy to, czego nie da się zapakować na zwykłą naczepę.',
        'Od lat inwestujemy we własną flotę, od firanek po tiefbetty. Dzięki sieci partnerów jeździmy po całej Europie.',
        'Wozimy dla dużych firm i dla klientów indywidualnych.',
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
      haslo: 'Gdy ładunek mieści się w normie albo wystaje tylko trochę.',
      akapit: 'Trzy naczepy z plandeką i otwarta platforma. Pod plandeką zmieści się ładunek do 3 m szerokości i 3 m wysokości.',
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
      haslo: 'Pokład obniżony między osiami. Na wysokie ładunki, gdy liczy się każdy centymetr.',
      akapit: 'Trzy zestawy od 48 do 75 ton. Pokład leży metr nad drogą albo niżej.',
      rodziny: ['tiefbett'],
      zestawy: ['tief-4', 'tief-r', 'tief-w'],
      ladunki: ['budowlane', 'rolnicze', 'zbiorniki', 'jachty', 'domy', 'lesne'],
    },
    kesselbrucke: {
      nazwa: 'Kesselbrücke',
      znak: 'do 100 t',
      tytul: 'Kesselbrücke',
      haslo: 'Zbiornik leży między belkami naczepy, tuż nad drogą.',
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
    ciezsze: 'Cięższe ładunki, do 300 t, liczymy osobno.',
  },

  // Zakładka Serwis: pięć stron.
  serwis: {
    doradztwo: {
      nazwa: 'Doradztwo',
      tytul: 'Doradztwo i wycena',
      haslo: 'Zacznij od numeru telefonu. Resztę ustalimy w rozmowie.',
      akapity: [
        'Oddzwaniamy i pytamy o wymiary, masę i trasę. Gdy ich nie znasz, wystarczy model maszyny.',
        'Dobieramy naczepę, sprawdzamy trasę i podajemy konkretną kwotę. Za wycenę nic nie płacisz.',
      ],
      listy: [
        { tytul: 'Co warto mieć pod ręką', pozycje: PRZEJETE_PL.jakStrona.przygotuj.lista },
        { tytul: 'Od czego zależy cena', pozycje: ['Wymiary i masa ładunku', 'Długość trasy', 'Rodzaj zezwolenia', 'To, czy potrzebny jest pilot'] },
      ],
      foto: '10',
      punkt: '50% 50%',
    },
    zezwolenia: {
      nazwa: 'Zezwolenia',
      tytul: 'Zezwolenia załatwiamy za Ciebie',
      haslo: 'Wnioski, trasa, piloci i eskorta. Ty nie chodzisz do żadnego urzędu.',
      akapity: [
        'Zezwolenie dobieramy do wymiarów, masy i dróg na trasie. Składamy komplet wniosków, także w każdym kraju, przez który jedzie zestaw.',
        'Przy prostszych przejazdach to zwykle kilka dni. Największe gabaryty wymagają więcej czasu, dlatego warto odezwać się wcześniej.',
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
        'Sprawdzamy wiadukty, mosty, ronda, zwężenia i ograniczenia nacisku osi. Gdy coś przeszkadza, planujemy objazd.',
        'Przy wysokich ładunkach liczy się każdy centymetr, więc wybieramy najniższy pokład.',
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
      haslo: 'Zapewniamy pilotów, a przy największych ładunkach eskortę policji.',
      akapity: ['To, czy pilot jest potrzebny, zależy od wymiarów i masy całego zestawu, razem z naczepą. Sprawdzamy to przy każdym zleceniu.'],
      listy: [],
      foto: '29',
      punkt: '55% 50%',
    },
    zaladunek: {
      nazwa: 'Załadunek',
      tytul: 'Załadunek i mocowanie',
      haslo: 'Zgrywamy załadunek i rozładunek. W razie potrzeby organizujemy dźwig.',
      akapity: [
        'Maszyny na kołach i gąsienicach wjeżdżają na niską naczepę po najazdach. Otwartą platformę ładujemy z boku albo dźwigiem z góry.',
        'Ładunek mocujemy zależnie od masy i kształtu. Na każdym etapie dajemy Ci znać, co się dzieje.',
      ],
      listy: [{ tytul: 'Czym mocujemy', pozycje: ['Pasy', 'Łańcuchy', 'Kliny', 'Podkłady', 'Osobne podpory pod jachty i łopaty wiatraków'] }],
      foto: '46',
      punkt: '50% 55%',
    },
  } satisfies Record<KluczSerwisu, StronaSerwisu>,
  pilociTytul: 'Kiedy jedzie pilot',
  serwisInne: 'Pozostałe usługi',
  kategorieUwaga: 'Liczą się wymiary całego zestawu, razem z naczepą.',

  // Zakładka Firma.
  firmaStrona: {
    dlaczegoTytul: 'Dlaczego my',
    kierunkiTytul: 'Dokąd jeździmy',
    liczbyTytul: 'Firma w liczbach',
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
    haslo: 'Mamy moc do bycia najlepszymi.',
    kontakt: 'Kontakt',
    prawa: 'Strona próbna nr 32.',
  },

  ...PRZEJETE_PL,
};

export type Tresc = typeof PL;
