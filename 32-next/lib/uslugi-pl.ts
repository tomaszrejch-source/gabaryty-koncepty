// Osiem podstron ładunków po polsku. Fakty: lib/oferta.ts na transportgabarytowy.pl.
import type { KluczUslugi } from './strony.ts';

export type Zdjecie = { plik: string; alt: string };
export type Usluga = {
  klucz: KluczUslugi;
  nazwa: string;
  h1: string;
  opis: string;
  lead: string;
  zdjecia: Zdjecie[]; // pierwsze jest główne: na karcie i na górze strony
  dane: [string, string][];
  przewozimy: string[];
  kroki: { tytul: string; opis: string }[];
  pamietaj: string;
  pytania: { p: string; o: string }[];
};

export const USLUGI_PL: Usluga[] = [
  {
    klucz: 'budowlane',
    nazwa: 'Maszyny budowlane',
    h1: 'Transport maszyn budowlanych',
    opis: 'Koparki, spycharki, ładowarki, walce, żurawie oraz kruszarki.',
    lead: 'Z budowy na budowę, z salonu albo od sprzedawcy za granicą. Maszyna wjeżdża na niską naczepę i trafia prosto na plac.',
    zdjecia: [
      { plik: '29', alt: 'Maszyna na gąsienicach za czerwoną ciężarówką na drodze szybkiego ruchu, widok z góry' },
      { plik: '46', alt: 'Żółta koparka gąsienicowa na wieloosiowej naczepie, widok z boku' },
      { plik: '31', alt: 'Czerwone części żurawia i koła na żółtej naczepie' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'po najazdach'],
      ['Zezwolenie', 'zależnie od szerokości'],
      ['Do wyceny', 'model lub wymiary z masą'],
    ],
    przewozimy: [
      'Koparki gąsienicowe i kołowe',
      'Ładowarki i spycharki',
      'Walce i maszyny drogowe',
      'Żurawie i wiertnice',
      'Kruszarki i przesiewacze',
      'Wozidła i wywrotki',
    ],
    kroki: [
      { tytul: 'Dobór naczepy', opis: 'Standardem jest niskopodwozie z najazdami. Niski pokład pozwala przejechać pod wiaduktami także maszynom z wysoką kabiną.' },
      { tytul: 'Wjazd po najazdach', opis: 'Koparka wjeżdża samodzielnie. Ramię składamy, łyżkę czasem zdejmujemy. Wszystko jest ustalone przed załadunkiem.' },
      { tytul: 'Mocowanie i przejazd', opis: 'Łańcuchy i pasy odpowiadają masie maszyny. Szerokie maszyny gąsienicowe jadą z zezwoleniem, trasą bez wąskich gardeł.' },
    ],
    pamietaj: 'Do wyceny: wymiary ze złożonym ramieniem i masa z osprzętem. Te dane decydują o naczepie.',
    pytania: [
      { p: 'Czy koparka pojedzie bez demontażu?', o: 'Najczęściej tak. Niska naczepa sprawia, że większość koparek mieści się w dopuszczalnej wysokości. Bywa, że trzeba zdjąć łyżkę lub złożyć ramię.' },
      { p: 'Od czego zależy koszt przewozu koparki?', o: 'Od masy, wymiarów i odległości. Po podaniu modelu albo wymiarów przygotujemy bezpłatną wycenę.' },
    ],
  },
  {
    klucz: 'rolnicze',
    nazwa: 'Maszyny rolnicze',
    h1: 'Transport maszyn rolniczych',
    opis: 'Kombajny, sieczkarnie, opryskiwacze, siewniki oraz ciągniki.',
    lead: 'Odbiór od dealera, z gospodarstwa lub z zagranicy. Również w szczycie sezonu, kiedy o wszystkim decydują dni.',
    zdjecia: [
      { plik: '52', alt: 'Zielona sieczkarnia na naczepie na drodze szybkiego ruchu, widok z góry' },
      { plik: '63', alt: 'Zielony kombajn na niskiej naczepie, za nim heder' },
      { plik: '47', alt: 'Zielony ciągnik na niebieskiej naczepie w czasie jazdy' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'po najazdach'],
      ['Zezwolenie', 'kombajn: zwykle wymagane'],
      ['Do wyceny', 'model lub wymiary transportowe'],
    ],
    przewozimy: [
      'Kombajny zbożowe',
      'Sieczkarnie',
      'Ciągniki i ładowarki teleskopowe',
      'Opryskiwacze samojezdne',
      'Siewniki i pługi',
      'Maszyny używane z zagranicy',
    ],
    kroki: [
      { tytul: 'Heder', opis: 'Sam kombajn, bez hedera, ma zwykle ponad 3 m szerokości. Heder jedzie na tym samym zestawie lub osobnym transportem.' },
      { tytul: 'Zezwolenie z wyprzedzeniem', opis: 'Zezwolenie i trasa są gotowe przed sezonem, tak aby maszyna była na miejscu przed żniwami.' },
      { tytul: 'Łączenie maszyn', opis: 'Jeśli pozwalają na to wymiary i masa, kilka maszyn jedzie na jednym zestawie. Koszt przewozu spada.' },
    ],
    pamietaj: 'Do wyceny potrzebne są wymiary w pozycji transportowej. Po złożeniu wiele maszyn jest węższych i niższych niż podczas pracy w polu.',
    pytania: [
      { p: 'Czy heder trzeba zdemontować?', o: 'W większości przypadków tak. Sposób jego przewozu ustalamy przy wycenie.' },
      { p: 'Z jakich krajów przywozicie maszyny używane?', o: 'Często są to Niemcy, Dania, Holandia i Francja. Odbiór odbywa się u dealera albo bezpośrednio w gospodarstwie.' },
    ],
  },
  {
    klucz: 'zbiorniki',
    nazwa: 'Zbiorniki i silosy',
    h1: 'Transport zbiorników i silosów',
    opis: 'Zbiorniki, cysterny, silosy, kolumny, wymienniki ciepła.',
    lead: 'Duże gabaryty, często przy małej masie i delikatnej powłoce. Jadą możliwie najniżej nad drogą, żeby przejść pod wiaduktami.',
    zdjecia: [
      { plik: '8', alt: 'Dwa długie zbiorniki na dwóch zestawach' },
      { plik: '39', alt: 'Niebieski zbiornik w czerwonej ramie na naczepie w porcie' },
    ],
    dane: [
      ['Naczepa', 'Kesselbrücke albo tiefbett'],
      ['Załadunek', 'dźwigiem'],
      ['Zezwolenie', 'zależnie od średnicy'],
      ['Do wyceny', 'średnica, długość, masa'],
    ],
    przewozimy: [
      'Zbiorniki stalowe i z tworzyw',
      'Silosy paszowe i przemysłowe',
      'Cysterny',
      'Kolumny i wymienniki ciepła',
      'Elementy instalacji technologicznych',
    ],
    kroki: [
      { tytul: 'Minimalna wysokość zestawu', opis: 'Przy dużej średnicy o przejeździe decydują centymetry. W naczepie Kesselbrücke zbiornik spoczywa między belkami, nie na nich.' },
      { tytul: 'Siodła, podkłady, pasy', opis: 'Zbiornik leży na siodłach. Pasy biegną tak, by nie naruszyć powłoki ani izolacji.' },
      { tytul: 'Trasa według wymiarów', opis: 'Kontrolujemy wiadukty, ronda i zwężenia. Za niski przejazd oznacza objazd.' },
    ],
    pamietaj: 'Zbiornik po materiałach niebezpiecznych wymaga zgłoszenia jeszcze przed wyceną.',
    pytania: [
      { p: 'Jakiej wielkości zbiornik można przewieźć?', o: 'Decydują średnica, długość i trasa. Po otrzymaniu wymiarów sprawdzamy przejazd i dobieramy naczepę.' },
      { p: 'Czy zapewniacie dźwig?', o: 'Tak. Załadunek i rozładunek koordynujemy razem z pracą dźwigu.' },
    ],
  },
  {
    klucz: 'wiatraki',
    nazwa: 'Elementy wiatraków',
    h1: 'Transport elementów turbin wiatrowych',
    opis: 'Łopaty, gondole, piasty, segmenty wież.',
    lead: 'Z fabryki lub portu na plac montażowy. Łopata ma dziś kilkadziesiąt metrów długości, dlatego kontrolujemy każdy zakręt trasy.',
    zdjecia: [
      { plik: '23', alt: 'Segment wieży wiatraka jedzie wąską drogą między polami' },
      { plik: '13', alt: 'Łopata wiatraka na czerwonym zestawie zimą' },
    ],
    dane: [
      ['Naczepa', 'rozsuwana, ze stelażem'],
      ['Załadunek', 'dźwigiem'],
      ['Zezwolenie', 'wymagane'],
      ['Do wyceny', 'rysunek lub wymiary elementu'],
    ],
    przewozimy: ['Łopaty wirników', 'Segmenty wież', 'Gondole i piasty', 'Części serwisowe'],
    kroki: [
      { tytul: 'Łopata w stelażu', opis: 'Łopata jedzie w specjalnym stelażu. Utrzymuje on jedną pozycję przez całą trasę.' },
      { tytul: 'Kontrola każdego zakrętu', opis: 'Weryfikujemy promienie skrętu i miejsca postoju. Największe takie zestawy mają, według GDDKiA, ponad 90 m długości.' },
      { tytul: 'Dojazd na farmę', opis: 'Ostatni odcinek to często drogi polne. Dojazd sprawdzamy wcześniej, aby zestaw dojechał bez przeładunku.' },
    ],
    pamietaj: 'Do wyceny potrzebna jest długość całego elementu, nie naczepy. Łopata zwykle wystaje daleko poza ostatnią oś.',
    pytania: [
      { p: 'Czy odbieracie elementy z portu?', o: 'Tak. Odbiór z portów i zakładów produkcyjnych, dostawa na plac budowy farmy.' },
      { p: 'Jak długo trwa przygotowanie przewozu?', o: 'Zależy to od wymiarów i trasy. Najdłuższe elementy wymagają dłuższych uzgodnień, dlatego zgłoszenie warto wysłać wcześnie.' },
    ],
  },
  {
    klucz: 'jachty',
    nazwa: 'Jachty i łodzie',
    h1: 'Transport jachtów i łodzi',
    opis: 'Jachty motorowe i żaglowe, katamarany oraz łodzie robocze.',
    lead: 'Ze stoczni, z portu, na zimowanie. Jacht jest wysoki, szeroki i nie znosi uderzeń, dlatego jedzie w trybie szczególnej ostrożności.',
    zdjecia: [
      { plik: '33', alt: 'Łódź na długim zestawie na drodze szybkiego ruchu, widok z góry' },
      { plik: '56', alt: 'Łódź owinięta białą folią na niebieskiej naczepie' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'dźwigiem, na podpory'],
      ['Zezwolenie', 'zależnie od szerokości i wysokości'],
      ['Do wyceny', 'wymiary kadłuba, zdjęcie'],
    ],
    przewozimy: [
      'Jachty żaglowe',
      'Jachty motorowe i motorówki',
      'Katamarany',
      'Łodzie robocze',
      'Łodzie kupione za granicą',
    ],
    kroki: [
      { tytul: 'Maszt obok kadłuba', opis: 'Maszt w większości przypadków jest zdejmowany. Jedzie obok kadłuba, co obniża cały zestaw.' },
      { tytul: 'Podpory', opis: 'Kadłub stoi na podporach w miejscach wskazanych przez producenta. Pasy prowadzimy przez miękkie osłony.' },
      { tytul: 'Osłony delikatnych elementów', opis: 'Relingi, pędniki i maszt mają osobne zabezpieczenie.' },
    ],
    pamietaj: 'Kluczowy wymiar to wysokość od kilu do najwyższego punktu, którego nie można zdjąć. Od niej zależy trasa.',
    pytania: [
      { p: 'Czy maszt musi być zdjęty?', o: 'Zwykle tak. Jedzie wtedy obok kadłuba. Szczegóły ustalamy przy wycenie.' },
      { p: 'Czy odbieracie jachty z zagranicy?', o: 'Tak. Odbiór z marin i stoczni w całej Europie.' },
    ],
  },
  {
    klucz: 'domy',
    nazwa: 'Domy modułowe',
    h1: 'Transport domów modułowych',
    opis: 'Domy mobilne i modułowe, moduły hal, kontenery biurowe.',
    lead: 'Z zakładu producenta bezpośrednio na działkę. W komplecie: zezwolenie, pilot i plan dojazdu do samej bramy.',
    zdjecia: [
      { plik: '41', alt: 'Szare moduły na naczepie za srebrną ciężarówką w porcie, po deszczu' },
    ],
    dane: [
      ['Naczepa', 'tiefbett albo niskopodwozie'],
      ['Załadunek', 'dźwigiem'],
      ['Zezwolenie', 'zwykle wymagane'],
      ['Do wyceny', 'wymiary wszystkich modułów'],
    ],
    przewozimy: ['Domy modułowe', 'Domy mobilne', 'Kontenery biurowe', 'Moduły hal'],
    kroki: [
      { tytul: 'Zezwolenie, pilot', opis: 'Moduł jest zazwyczaj szerszy niż standardowa naczepa. Załatwiamy zezwolenie, a przy większej szerokości także pilota.' },
      { tytul: 'Ściany i okna bez szkód', opis: 'Mocowanie modułu nie narusza ścian, okien ani elewacji.' },
      { tytul: 'Dojazd do działki', opis: 'Kontrolujemy szerokość drogi, gałęzie, linie energetyczne oraz miejsce pracy dźwigu.' },
    ],
    pamietaj: 'Wymiary należy podać z elementami wystającymi: okapem, tarasem, schodami.',
    pytania: [
      { p: 'Czy dom mobilny wymaga zezwolenia?', o: 'Tak, jeżeli jego szerokość lub wysokość przekracza dopuszczalne wymiary. Zezwolenie załatwiamy my.' },
      { p: 'Co przy braku utwardzonej drogi do działki?', o: 'Dojazd sprawdzamy przed przyjęciem zlecenia. Jeśli jest za słaby, proponujemy rozwiązanie, na przykład przeładunek dźwigiem.' },
    ],
  },
  {
    klucz: 'fabryki',
    nazwa: 'Relokacja fabryk',
    h1: 'Relokacja zakładów produkcyjnych',
    opis: 'Linie produkcyjne, obrabiarki, prasy, transformatory.',
    lead: 'Przeniesienie zakładu oznacza dziesiątki ładunków o różnych wymiarach. Plan obejmuje całość i ma jeden cel: możliwie krótki przestój.',
    zdjecia: [
      { plik: '10', alt: 'Wielka drewniana skrzynia za białą ciężarówką' },
      { plik: '90', alt: 'Długa stalowa belka na czerwonej naczepie' },
      { plik: '78', alt: 'Długie stalowe rury na czerwonej naczepie na pustej drodze' },
    ],
    dane: [
      ['Naczepa', 'osobna dla każdej maszyny'],
      ['Załadunek', 'dźwigiem albo wózkiem'],
      ['Zezwolenie', 'dla większych elementów'],
      ['Do wyceny', 'wykaz maszyn z wymiarami'],
    ],
    przewozimy: [
      'Linie produkcyjne',
      'Prasy i obrabiarki',
      'Wtryskarki',
      'Transformatory i generatory',
      'Konstrukcje stalowe',
    ],
    kroki: [
      { tytul: 'Spis maszyn', opis: 'Punkt wyjścia to spis z wymiarami i masą. Wynika z niego dobór naczep i kolejność wyjazdów.' },
      { tytul: 'Ochrona maszyn', opis: 'Maszyny są chronione przed wilgocią i drganiami. Elementy delikatne owijamy i przewozimy oddzielnie.' },
      { tytul: 'Transport i ustawienie', opis: 'Wykorzystujemy cały tabor, od plandek po niskie podwozia. Maszyny ustawiamy w nowej lokalizacji.' },
    ],
    pamietaj: 'Terminy i zezwolenia trzeba ustalić przed rozpoczęciem demontażu. Każda późniejsza zmiana to strata czasu i pieniędzy.',
    pytania: [
      { p: 'Czy przewozicie kompletne linie produkcyjne?', o: 'Tak. Zakres obejmuje pojedyncze maszyny i elementy ponadgabarytowe.' },
      { p: 'Czy relokacja za granicę jest możliwa?', o: 'Tak. Przenosimy zakłady na terenie Polski oraz między krajami Europy.' },
    ],
  },
  {
    klucz: 'lesne',
    nazwa: 'Maszyny leśne',
    h1: 'Transport maszyn leśnych',
    opis: 'Harwestery, forwardery, rębaki i skidery.',
    lead: 'Odbiór z lasu, z serwisu lub ze Skandynawii. Przed wyjazdem sprawdzamy, czy zestaw dojedzie na miejsce.',
    zdjecia: [
      { plik: '88', alt: 'Niebieski harwester na czerwonej naczepie za zieloną ciężarówką' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'po najazdach'],
      ['Zezwolenie', 'zależnie od szerokości i wysokości'],
      ['Do wyceny', 'model lub wymiary z masą'],
    ],
    przewozimy: ['Harwestery', 'Forwardery', 'Skidery', 'Rębaki', 'Ciągniki gąsienicowe'],
    kroki: [
      { tytul: 'Droga dojazdowa', opis: 'Kontrolujemy nośność drogi, zakręty i skrzyżowania, żeby zestaw nie utknął w połowie trasy.' },
      { tytul: 'Żuraw w pozycji transportowej', opis: 'Żuraw jest złożony i zamocowany, dzięki czemu maszyna ma najmniejszą możliwą wysokość.' },
      { tytul: 'Pokład pod szerokie koła', opis: 'Duże koła z łańcuchami oraz gąsienice łatwo wychodzą poza normę. Naczepę dobieramy do ich szerokości.' },
    ],
    pamietaj: 'Potrzebna jest masa z głowicą i osprzętem. Sama maszyna waży mniej, co zmienia dobór naczepy.',
    pytania: [
      { p: 'Czy odbiór prosto z lasu jest możliwy?', o: 'Tak, pod warunkiem że zestaw tam wjedzie. Weryfikujemy to przed przyjęciem zlecenia.' },
      { p: 'Czy przywozicie maszyny leśne z zagranicy?', o: 'Tak. Główne kierunki to Szwecja, Finlandia, Norwegia i Niemcy.' },
    ],
  },
];
