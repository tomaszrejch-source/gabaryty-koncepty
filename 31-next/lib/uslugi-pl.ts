// Osiem podstron ładunków po polsku. Fakty: lib/oferta.ts na transportgabarytowy.pl.
// przyklad: typowe wymiary, z których strona liczy przykład konfiguratorem (lib/dobor.ts).
import type { KluczUslugi } from './strony.ts';
import type { Ladunek } from './dobor.ts';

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
  przyklad: Ladunek & { nazwa: string };
};

export const USLUGI_PL: Usluga[] = [
  {
    klucz: 'budowlane',
    nazwa: 'Maszyny budowlane',
    h1: 'Przewóz maszyn budowlanych',
    opis: 'Koparki, ładowarki, spycharki, walce, żurawie i kruszarki.',
    lead: 'Między budowami, z salonu albo prosto od sprzedawcy za granicą. Maszyna wjeżdża na niską naczepę i jedzie na plac.',
    zdjecia: [
      { plik: '81', alt: 'Żółta koparka gąsienicowa na niskiej naczepie' },
      { plik: '60', alt: 'Czerwona ciężarówka wiezie koparkę z długim ramieniem' },
      { plik: '91', alt: 'Żółte wozidło przegubowe na czerwonej naczepie' },
      { plik: '25', alt: 'Wielka wywrotka kopalniana na wieloosiowej naczepie' },
      { plik: '57', alt: 'Złożony żuraw na niskiej naczepie' },
      { plik: '5', alt: 'Dwie wywrotki kopalniane jadą jedna za drugą' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'po najazdach'],
      ['Zezwolenie', 'zależy od szerokości'],
      ['Do wyceny', 'model albo wymiary i masa'],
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
      { tytul: 'Dobieramy naczepę', opis: 'Większość maszyn jedzie na niskopodwoziu z najazdami. Niski pokład pomaga zmieścić się pod wiaduktami nawet z wysoką kabiną.' },
      { tytul: 'Maszyna wjeżdża sama', opis: 'Koparka wjeżdża po najazdach o własnych siłach. Składamy ramię, a czasem trzeba zdjąć łyżkę. Ustalamy to przed załadunkiem.' },
      { tytul: 'Mocujemy i jedziemy', opis: 'Łańcuchy i pasy dobieramy do masy maszyny. Szerokie gąsienicówki jadą z zezwoleniem i trasą bez wąskich gardeł.' },
    ],
    pamietaj: 'Podaj wymiary po złożeniu ramienia i masę razem z osprzętem. Od tego zależy wybór naczepy.',
    pytania: [
      { p: 'Czy przewieziecie koparkę bez demontażu?', o: 'Zwykle tak. Na niskiej naczepie większość koparek mieści się w wysokości. Czasem trzeba zdjąć łyżkę albo złożyć ramię.' },
      { p: 'Ile kosztuje przewóz koparki?', o: 'To zależy od masy, wymiarów i odległości. Podaj model albo wymiary, a policzymy go za darmo.' },
    ],
    przyklad: { nazwa: 'Koparka 22 t', dl: 9.5, szer: 3, wys: 3.1, masa: 22 },
  },
  {
    klucz: 'rolnicze',
    nazwa: 'Maszyny rolnicze',
    h1: 'Przewóz maszyn rolniczych',
    opis: 'Kombajny, sieczkarnie, ciągniki, opryskiwacze i siewniki.',
    lead: 'Od dealera, z gospodarstwa albo z zagranicy. Także w szczycie sezonu, gdy liczy się każdy dzień.',
    zdjecia: [
      { plik: '63', alt: 'Zielony kombajn na niskiej naczepie, za nim heder' },
      { plik: '69', alt: 'Żółto-niebieski kombajn za czerwoną ciężarówką' },
      { plik: '59', alt: 'Dwa ciągniki rolnicze na jednej naczepie' },
      { plik: '49', alt: 'Pomarańczowa maszyna rolnicza na czerwonej naczepie' },
      { plik: '40', alt: 'Duża zielona maszyna do zbiorów na niskiej naczepie' },
      { plik: '75', alt: 'Wóz asenizacyjny na niskiej naczepie z najazdami' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'po najazdach'],
      ['Zezwolenie', 'przy kombajnie zwykle tak'],
      ['Do wyceny', 'model albo wymiary do transportu'],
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
      { tytul: 'Heder osobno', opis: 'Kombajn nawet bez hedera ma zwykle ponad 3 m szerokości. Heder jedzie na tym samym zestawie albo osobno.' },
      { tytul: 'Zezwolenie przed sezonem', opis: 'Zezwolenie i trasę przygotowujemy z wyprzedzeniem, żeby maszyna zdążyła na żniwa.' },
      { tytul: 'Kilka maszyn naraz', opis: 'Gdy wymiary i masa pozwalają, łączymy maszyny na jednym zestawie. Wychodzi taniej.' },
    ],
    pamietaj: 'Podaj wymiary maszyny złożonej do transportu. Na drodze wiele z nich jest węższych i niższych niż w polu.',
    pytania: [
      { p: 'Czy trzeba zdjąć heder?', o: 'Najczęściej tak. Ustalimy to przy wycenie, razem z tym, jak pojedzie.' },
      { p: 'Skąd przywozicie używane maszyny?', o: 'Często z Niemiec, Danii, Holandii i Francji. Odbieramy je od dealera albo prosto z gospodarstwa.' },
    ],
    przyklad: { nazwa: 'Kombajn 16 t', dl: 8.5, szer: 3.5, wys: 3.8, masa: 16 },
  },
  {
    klucz: 'zbiorniki',
    nazwa: 'Zbiorniki i silosy',
    h1: 'Przewóz zbiorników i silosów',
    opis: 'Zbiorniki, silosy, cysterny, kolumny i wymienniki ciepła.',
    lead: 'Duże, ale często lekkie i delikatne. Wieziemy je jak najniżej nad drogą, żeby zmieściły się pod wiaduktami.',
    zdjecia: [
      { plik: '80', alt: 'Srebrny zbiornik na niskiej naczepie, widok z góry' },
      { plik: '43', alt: 'Żółty samochód pilota prowadzi zestaw ze zbiornikiem o zachodzie słońca' },
      { plik: '6', alt: 'Szary zbiornik za biało-granatową ciężarówką na mokrej ulicy' },
      { plik: '76', alt: 'Biały silos z lejem na czerwonej naczepie' },
      { plik: '20', alt: 'Dwa białe zbiorniki i samochód pilota na poboczu' },
      { plik: '8', alt: 'Dwa długie zbiorniki na dwóch zestawach' },
    ],
    dane: [
      ['Naczepa', 'Kesselbrücke albo tiefbett'],
      ['Załadunek', 'dźwigiem'],
      ['Zezwolenie', 'zależy od średnicy'],
      ['Do wyceny', 'średnica, długość i masa'],
    ],
    przewozimy: [
      'Zbiorniki stalowe i z tworzyw',
      'Silosy paszowe i przemysłowe',
      'Cysterny',
      'Kolumny i wymienniki ciepła',
      'Elementy instalacji technologicznych',
    ],
    kroki: [
      { tytul: 'Jak najniżej nad drogą', opis: 'Przy dużej średnicy liczy się każdy centymetr. W naczepie Kesselbrücke zbiornik leży między belkami, a nie na nich.' },
      { tytul: 'Siodła i podkłady', opis: 'Zbiornik opieramy na siodłach. Pasy prowadzimy tak, żeby nie uszkodzić powłoki ani izolacji.' },
      { tytul: 'Trasa pod wymiar', opis: 'Sprawdzamy wiadukty, ronda i zwężenia. Gdy gdzieś jest za nisko, planujemy objazd.' },
    ],
    pamietaj: 'Jeśli w zbiorniku były materiały niebezpieczne, powiedz nam o tym przed wyceną.',
    pytania: [
      { p: 'Jak duży zbiornik przewieziecie?', o: 'To zależy od średnicy, długości i trasy. Podaj wymiary, a sprawdzimy przejazd i dobierzemy naczepę.' },
      { p: 'Czy zorganizujecie dźwig?', o: 'Tak. Zgrywamy załadunek i rozładunek razem z dźwigiem.' },
    ],
    przyklad: { nazwa: 'Zbiornik o średnicy 4,2 m', dl: 14, szer: 4.2, wys: 4.2, masa: 28 },
  },
  {
    klucz: 'wiatraki',
    nazwa: 'Elementy wiatraków',
    h1: 'Przewóz elementów wiatraków',
    opis: 'Łopaty, segmenty wież, gondole i piasty.',
    lead: 'Od producenta albo z portu aż na plac montażowy. Łopaty mają dziś kilkadziesiąt metrów, więc sprawdzamy każdy zakręt.',
    zdjecia: [
      { plik: '23', alt: 'Segment wieży wiatraka jedzie wąską drogą między polami' },
      { plik: '13', alt: 'Łopata wiatraka na czerwonym zestawie zimą' },
      { plik: '22', alt: 'Biały segment wieży na wieloosiowej naczepie' },
      { plik: '14', alt: 'Długa łopata wiatraka przejeżdża między kamiennymi domami' },
      { plik: '19', alt: 'Łopata uniesiona na specjalnym stelażu obok budynku' },
      { plik: '28', alt: 'Kolumna zestawów z gondolą i segmentami wieży' },
    ],
    dane: [
      ['Naczepa', 'rozsuwana, ze stelażem'],
      ['Załadunek', 'dźwigiem'],
      ['Zezwolenie', 'potrzebne'],
      ['Do wyceny', 'rysunek albo wymiary elementu'],
    ],
    przewozimy: ['Łopaty wirników', 'Segmenty wież', 'Gondole i piasty', 'Części serwisowe'],
    kroki: [
      { tytul: 'Stelaż trzyma łopatę', opis: 'Łopata leży w specjalnym stelażu, który przez całą trasę trzyma ją w jednej pozycji.' },
      { tytul: 'Trasa co do zakrętu', opis: 'Sprawdzamy promienie skrętu i miejsca postoju. Według GDDKiA największe takie zestawy mają ponad 90 m długości.' },
      { tytul: 'Ostatnie kilometry', opis: 'Na farmę prowadzą często drogi polne. Sprawdzamy dojazd, żeby zestaw dotarł bez przeładunku.' },
    ],
    pamietaj: 'Podaj długość całego elementu, a nie naczepy. Łopata często wystaje daleko za ostatnią oś.',
    pytania: [
      { p: 'Czy odbieracie łopaty z portu?', o: 'Tak, z portów i zakładów produkcyjnych. Dowozimy je na plac budowy farmy.' },
      { p: 'Ile trwa przygotowanie takiego przewozu?', o: 'To zależy od wymiarów i trasy. Przy najdłuższych elementach uzgodnienia trwają dłużej, więc warto odezwać się wcześniej.' },
    ],
    przyklad: { nazwa: 'Segment wieży 45 t', dl: 20, szer: 4, wys: 4, masa: 45 },
  },
  {
    klucz: 'jachty',
    nazwa: 'Jachty i łodzie',
    h1: 'Przewóz jachtów i łodzi',
    opis: 'Jachty żaglowe i motorowe, katamarany, łodzie robocze.',
    lead: 'Ze stoczni, z portu albo na zimowanie. Jacht jest wysoki, szeroki i wrażliwy na każde uderzenie, więc wieziemy go ostrożnie.',
    zdjecia: [
      { plik: '67', alt: 'Biało-granatowa motorówka na czerwonej naczepie' },
      { plik: '71', alt: 'Jacht żaglowy na niebieskiej naczepie w porcie' },
      { plik: '94', alt: 'Łódź robocza za czerwoną ciężarówką' },
      { plik: '33', alt: 'Łódź na długim zestawie na drodze szybkiego ruchu, widok z góry' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'dźwigiem, na podpory'],
      ['Zezwolenie', 'zależy od szerokości i wysokości'],
      ['Do wyceny', 'wymiary kadłuba i zdjęcie'],
    ],
    przewozimy: [
      'Jachty żaglowe',
      'Jachty motorowe i motorówki',
      'Katamarany',
      'Łodzie robocze',
      'Łodzie kupione za granicą',
    ],
    kroki: [
      { tytul: 'Maszt jedzie obok', opis: 'Maszt zwykle trzeba zdjąć. Wieziemy go obok kadłuba, a cały zestaw jest dzięki temu niższy.' },
      { tytul: 'Podpory pod kadłubem', opis: 'Kadłub stawiamy na podporach tam, gdzie przewidział to producent. Pasy idą przez miękkie osłony.' },
      { tytul: 'Osłony na delikatne części', opis: 'Relingi, pędniki i maszt zabezpieczamy osobno.' },
    ],
    pamietaj: 'Zmierz wysokość od kilu do najwyższego miejsca, którego nie da się zdjąć. To ona decyduje o trasie.',
    pytania: [
      { p: 'Czy trzeba zdjąć maszt?', o: 'Zwykle tak. Jedzie obok kadłuba, a szczegóły ustalimy przy wycenie.' },
      { p: 'Czy odbieracie łodzie z zagranicy?', o: 'Tak, z marin i stoczni w całej Europie.' },
    ],
    przyklad: { nazwa: 'Jacht motorowy 9 t', dl: 11, szer: 3.6, wys: 3.7, masa: 9 },
  },
  {
    klucz: 'domy',
    nazwa: 'Domy modułowe',
    h1: 'Przewóz domów modułowych',
    opis: 'Domy modułowe i mobilne, kontenery biurowe, moduły hal.',
    lead: 'Od producenta prosto na działkę. Z zezwoleniem, pilotem i planem dojazdu pod samą bramę.',
    zdjecia: [
      { plik: '42', alt: 'Biały dom na niskiej naczepie skręca na rondzie o zachodzie słońca' },
      { plik: '26', alt: 'Szary dom za niebieską ciężarówką na autostradzie, obok samochód pilota' },
    ],
    dane: [
      ['Naczepa', 'tiefbett albo niskopodwozie'],
      ['Załadunek', 'dźwigiem'],
      ['Zezwolenie', 'zwykle potrzebne'],
      ['Do wyceny', 'wymiary każdego modułu'],
    ],
    przewozimy: ['Domy modułowe', 'Domy mobilne', 'Kontenery biurowe', 'Moduły hal'],
    kroki: [
      { tytul: 'Zezwolenie i pilot', opis: 'Moduły są zwykle szersze niż zwykła naczepa. Załatwiamy zezwolenie, a gdy szerokość tego wymaga, także pilota.' },
      { tytul: 'Całe ściany i okna', opis: 'Moduł mocujemy tak, żeby nie uszkodzić ścian, okien ani elewacji.' },
      { tytul: 'Dojazd na działkę', opis: 'Sprawdzamy szerokość drogi, gałęzie, linie energetyczne i miejsce na dźwig.' },
    ],
    pamietaj: 'Podaj wymiary razem z tym, co wystaje: okapem, tarasem albo schodami.',
    pytania: [
      { p: 'Czy dom mobilny potrzebuje zezwolenia?', o: 'Jeśli jest szerszy albo wyższy, niż pozwalają przepisy, to tak. Załatwimy je za Ciebie.' },
      { p: 'A jeśli na działkę nie ma utwardzonej drogi?', o: 'Sprawdzimy dojazd przed zleceniem. Gdy jest za słaby, zaproponujemy rozwiązanie, na przykład przeładunek dźwigiem.' },
    ],
    przyklad: { nazwa: 'Dom 12 × 4 m', dl: 12, szer: 4, wys: 3.4, masa: 15 },
  },
  {
    klucz: 'fabryki',
    nazwa: 'Relokacja fabryk',
    h1: 'Relokacja fabryk',
    opis: 'Linie produkcyjne, prasy, obrabiarki i transformatory.',
    lead: 'Przeniesienie zakładu to dziesiątki ładunków o różnych wymiarach. Planujemy całość tak, żeby przestój trwał jak najkrócej.',
    zdjecia: [
      { plik: '89', alt: 'Niebieska maszyna przemysłowa z wielkim kołem na długiej naczepie' },
      { plik: '15', alt: 'Transformator na wieloosiowej naczepie' },
      { plik: '90', alt: 'Długa stalowa belka na czerwonej naczepie' },
      { plik: '10', alt: 'Wielka drewniana skrzynia za białą ciężarówką' },
    ],
    dane: [
      ['Naczepa', 'dobierana do każdej maszyny'],
      ['Załadunek', 'dźwigiem albo wózkiem'],
      ['Zezwolenie', 'przy większych elementach'],
      ['Do wyceny', 'lista maszyn z wymiarami'],
    ],
    przewozimy: [
      'Linie produkcyjne',
      'Prasy i obrabiarki',
      'Wtryskarki',
      'Transformatory i generatory',
      'Konstrukcje stalowe',
    ],
    kroki: [
      { tytul: 'Lista maszyn', opis: 'Zaczynamy od spisu z wymiarami i masą. Z niego wynika, jakie naczepy będą potrzebne i w jakiej kolejności.' },
      { tytul: 'Zabezpieczenie', opis: 'Chronimy maszyny przed wilgocią i drganiami. Delikatne elementy owijamy i wieziemy osobno.' },
      { tytul: 'Przewóz i ustawienie', opis: 'Jedziemy wszystkim, od plandek po niskie podwozia, i ustawiamy maszyny w nowym miejscu.' },
    ],
    pamietaj: 'Ustal terminy i zezwolenia, zanim zacznie się demontaż. Późniejsze zmiany kosztują czas i pieniądze.',
    pytania: [
      { p: 'Czy przewozicie całe linie produkcyjne?', o: 'Tak, od pojedynczych maszyn po elementy ponadgabarytowe.' },
      { p: 'Czy przeniesiecie zakład za granicę?', o: 'Tak, przenosimy zakłady w Polsce i między krajami Europy.' },
    ],
    przyklad: { nazwa: 'Transformator 60 t', dl: 7, szer: 3, wys: 3.6, masa: 60 },
  },
  {
    klucz: 'lesne',
    nazwa: 'Maszyny leśne',
    h1: 'Przewóz maszyn leśnych',
    opis: 'Harwestery, forwardery, skidery i rębaki.',
    lead: 'Odbieramy je prosto z lasu, z serwisu albo ze Skandynawii. Wcześniej sprawdzamy, czy zestaw tam dojedzie.',
    zdjecia: [{ plik: '37', alt: 'Zielony ciągnik gąsienicowy na naczepie za szarą ciężarówką, wieczorem' }],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'po najazdach'],
      ['Zezwolenie', 'zależy od szerokości i wysokości'],
      ['Do wyceny', 'model albo wymiary i masa'],
    ],
    przewozimy: ['Harwestery', 'Forwardery', 'Skidery', 'Rębaki', 'Ciągniki gąsienicowe'],
    kroki: [
      { tytul: 'Dojazd do lasu', opis: 'Sprawdzamy nośność drogi, zakręty i skrzyżowania. Dzięki temu zestaw nie utknie w połowie drogi.' },
      { tytul: 'Żuraw złożony na czas drogi', opis: 'Mocujemy go w pozycji transportowej, żeby maszyna była jak najniższa.' },
      { tytul: 'Pokład do szerokich kół', opis: 'Duże koła z łańcuchami i gąsienice łatwo przekraczają normę. Dobieramy naczepę do ich szerokości.' },
    ],
    pamietaj: 'Podaj masę razem z głowicą i osprzętem. Sama maszyna waży mniej, a to zmienia wybór naczepy.',
    pytania: [
      { p: 'Czy odbieracie maszynę prosto z lasu?', o: 'Tak, jeśli zestaw tam wjedzie. Sprawdzamy to przed zleceniem.' },
      { p: 'Czy przywieziecie maszynę z zagranicy?', o: 'Tak, najczęściej ze Szwecji, Finlandii, Norwegii i Niemiec.' },
    ],
    przyklad: { nazwa: 'Harwester 22 t', dl: 8, szer: 3, wys: 3.8, masa: 22 },
  },
];
