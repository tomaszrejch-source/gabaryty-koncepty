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
    h1: 'Maszyny budowlane: transport w Polsce i Europie',
    opis: 'Twoja koparka, ładowarka, spycharka, walec, żuraw albo kruszarka.',
    lead: 'Przenosisz sprzęt na kolejną budowę, odbierasz go z salonu albo sprowadzasz z zagranicy? Maszyna wjedzie na naszą niską naczepę i dojedzie na Twój plac.',
    zdjecia: [
      { plik: '91', alt: 'Żółte wozidło przegubowe na czerwonej naczepie' },
      { plik: '17', alt: 'Ciężka maszyna budowlana na wieloosiowej naczepie za białą ciężarówką' },
      { plik: '92', alt: 'Szara maszyna drogowa na czerwonej naczepie za białą ciężarówką' },
      { plik: '79', alt: 'Dwa terenowe wózki widłowe na czerwonej naczepie, zimą' },
      { plik: '5', alt: 'Dwie wywrotki kopalniane jadą jedna za drugą' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'po najazdach'],
      ['Zezwolenie', 'zależy od szerokości maszyny'],
      ['Do wyceny', 'podaj model albo wymiary i masę'],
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
      { tytul: 'Dopasowujemy naczepę', opis: 'Zwykle wybieramy niskopodwozie z najazdami. Dzięki niskiemu pokładowi Twoja maszyna przejedzie pod wiaduktami, nawet jeśli ma wysoką kabinę.' },
      { tytul: 'Maszyna wjeżdża na pokład', opis: 'Koparka wjeżdża po najazdach sama. Ramię składamy, czasem zdejmujemy też łyżkę, a wszystko uzgadniamy z Tobą przed załadunkiem.' },
      { tytul: 'Zabezpieczamy i ruszamy', opis: 'Dobieramy łańcuchy i pasy do masy maszyny. Jeśli masz szeroką gąsienicówkę, załatwiamy zezwolenie i trasę bez wąskich gardeł.' },
    ],
    pamietaj: 'Zmierz maszynę ze złożonym ramieniem i podaj masę razem z osprzętem. To od nich zależy, jaką naczepę podstawimy.',
    pytania: [
      { p: 'Czy muszę rozkręcać koparkę przed transportem?', o: 'Zazwyczaj nie musisz. Na niskiej naczepie większość koparek mieści się w wysokości, choć czasem prosimy o złożenie ramienia albo zdjęcie łyżki.' },
      { p: 'Ile będzie kosztował przewóz mojej koparki?', o: 'Cenę liczymy z masy, wymiarów i odległości. Podaj nam model albo wymiary, a wycenę dostaniesz za darmo.' },
    ],
  },
  {
    klucz: 'rolnicze',
    nazwa: 'Maszyny rolnicze',
    h1: 'Maszyny rolnicze: transport w Polsce i Europie',
    opis: 'Twój kombajn, sieczkarnia, ciągnik, opryskiwacz albo siewnik.',
    lead: 'Kupujesz maszynę u dealera, od innego rolnika albo za granicą? Przywieziemy ją także w szczycie sezonu, kiedy liczysz każdy dzień.',
    zdjecia: [
      { plik: '64', alt: 'Zielony kombajn na naczepie z opuszczonymi najazdami' },
      { plik: '62', alt: 'Zielony ciągnik na naczepie za czerwoną ciężarówką' },
      { plik: '61', alt: 'Jasnozielony kombajn na niebieskiej naczepie' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'po najazdach'],
      ['Zezwolenie', 'dla kombajnu zwykle potrzebne'],
      ['Do wyceny', 'podaj model albo wymiary do drogi'],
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
      { tytul: 'Zdejmujemy heder', opis: 'Twój kombajn nawet bez hedera ma zwykle ponad 3 m szerokości. Heder zabieramy na ten sam zestaw albo wieziemy osobno.' },
      { tytul: 'Formalności przed sezonem', opis: 'Zezwolenie i trasę szykujemy z wyprzedzeniem, żeby maszyna była u Ciebie przed żniwami.' },
      { tytul: 'Więcej maszyn, niższy koszt', opis: 'Masz do przewiezienia kilka maszyn? Gdy pozwalają na to wymiary i masa, przywieziemy je jednym zestawem, a Ty zapłacisz mniej.' },
    ],
    pamietaj: 'Podaj wymiary maszyny złożonej do drogi, a nie rozłożonej w polu. Różnica w szerokości i wysokości bywa duża.',
    pytania: [
      { p: 'Czy mój kombajn pojedzie z hederem?', o: 'Najczęściej heder trzeba zdjąć. Przy wycenie powiemy Ci, jak go przewieziemy.' },
      { p: 'Kupuję maszynę za granicą. Skąd ją przywieziecie?', o: 'Często jeździmy po maszyny do Niemiec, Danii, Holandii i Francji. Odbierzemy Twoją od dealera albo prosto z gospodarstwa.' },
    ],
  },
  {
    klucz: 'zbiorniki',
    nazwa: 'Zbiorniki i silosy',
    h1: 'Zbiorniki i silosy: transport w Polsce i Europie',
    opis: 'Twój zbiornik, silos, cysterna, kolumna albo wymiennik ciepła.',
    lead: 'Twój zbiornik jest duży, a przy tym lekki i delikatny? Powieziemy go jak najniżej, żeby bezpiecznie przejechał pod wiaduktami.',
    zdjecia: [
      { plik: '106', alt: 'Dwa niebieskie zbiorniki na czerwonych naczepach' },
      { plik: '6', alt: 'Szary zbiornik za biało-granatową ciężarówką na mokrej ulicy' },
      { plik: '20', alt: 'Dwa białe zbiorniki i samochód pilota na poboczu' },
    ],
    dane: [
      ['Naczepa', 'Kesselbrücke albo tiefbett'],
      ['Załadunek', 'dźwigiem'],
      ['Zezwolenie', 'zależy od średnicy zbiornika'],
      ['Do wyceny', 'podaj średnicę, długość i masę'],
    ],
    przewozimy: [
      'Zbiorniki stalowe i z tworzyw',
      'Silosy paszowe i przemysłowe',
      'Cysterny',
      'Kolumny i wymienniki ciepła',
      'Elementy instalacji technologicznych',
    ],
    kroki: [
      { tytul: 'Wieziemy nisko', opis: 'Gdy zbiornik ma dużą średnicę, walczymy o każdy centymetr. W naczepie Kesselbrücke leży on między belkami, a nie na nich.' },
      { tytul: 'Chronimy powłokę', opis: 'Twój zbiornik opieramy na siodłach, a pasy prowadzimy tak, żeby nie uszkodziły powłoki ani izolacji.' },
      { tytul: 'Sprawdzamy przejazd', opis: 'Zanim ruszymy, sprawdzamy wiadukty, ronda i zwężenia. Jeżeli gdzieś jest za nisko, jedziemy objazdem.' },
    ],
    pamietaj: 'W Twoim zbiorniku były materiały niebezpieczne? Daj nam znać, zanim policzymy przewóz.',
    pytania: [
      { p: 'Czy przewieziecie mój zbiornik?', o: 'Wszystko zależy od jego średnicy, długości i trasy. Wyślij nam wymiary: sprawdzimy, którędy da się przejechać, i wybierzemy naczepę.' },
      { p: 'Nie mam dźwigu. Pomożecie?', o: 'Tak. Zgramy załadunek i rozładunek z dźwigiem.' },
    ],
  },
  {
    klucz: 'wiatraki',
    nazwa: 'Elementy wiatraków',
    h1: 'Elementy wiatraków: transport w Polsce i Europie',
    opis: 'Twoje łopaty, segmenty wież, gondole albo piasty.',
    lead: 'Potrzebujesz przewieźć elementy od producenta albo z portu na plac montażowy? Łopaty mają dziś kilkadziesiąt metrów, więc sprawdzimy za Ciebie każdy zakręt.',
    zdjecia: [
      { plik: '19', alt: 'Łopata uniesiona na specjalnym stelażu obok budynku' },
      { plik: '102', alt: 'Łopata wiatraka za zieloną ciężarówką na łuku drogi' },
    ],
    dane: [
      ['Naczepa', 'rozsuwana, ze stelażem'],
      ['Załadunek', 'dźwigiem'],
      ['Zezwolenie', 'będzie potrzebne'],
      ['Do wyceny', 'podaj rysunek albo wymiary elementu'],
    ],
    przewozimy: ['Łopaty wirników', 'Segmenty wież', 'Gondole i piasty', 'Części serwisowe'],
    kroki: [
      { tytul: 'Stabilny stelaż', opis: 'Twoja łopata leży w specjalnym stelażu i przez całą trasę nie zmienia pozycji.' },
      { tytul: 'Znamy każdy zakręt', opis: 'Sprawdzamy promienie skrętu i miejsca postoju, bo największe takie zestawy mają, jak podaje GDDKiA, ponad 90 m długości.' },
      { tytul: 'Dojazd pod sam plac', opis: 'Do Twojej farmy prowadzi droga polna? Sprawdzimy dojazd, żeby zestaw dotarł bez przeładunku.' },
    ],
    pamietaj: 'Podaj nam długość całego elementu, nie naczepy. Łopata potrafi wystawać daleko za ostatnią oś.',
    pytania: [
      { p: 'Moje łopaty czekają w porcie. Odbierzecie je?', o: 'Tak. Odbieramy elementy z portów i z zakładów produkcyjnych i dowozimy je na plac budowy Twojej farmy.' },
      { p: 'Kiedy najlepiej się do Was zgłosić?', o: 'Jak najwcześniej. Czas przygotowań zależy od wymiarów i trasy, a przy najdłuższych elementach uzgodnienia trwają dłużej.' },
    ],
  },
  {
    klucz: 'jachty',
    nazwa: 'Jachty i łodzie',
    h1: 'Jachty i łodzie: transport w Polsce i Europie',
    opis: 'Twój jacht żaglowy lub motorowy, katamaran albo łódź robocza.',
    lead: 'Odbierasz jacht ze stoczni, zabierasz go z portu albo wieziesz na zimowanie? Jest wysoki, szeroki i wrażliwy na uderzenia, więc powieziemy go naprawdę ostrożnie.',
    zdjecia: [
      { plik: '55', alt: 'Jacht żaglowy na czerwonej wieloosiowej naczepie' },
      { plik: '104', alt: 'Łódź owinięta białą folią na przyczepie' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'dźwigiem, na podpory'],
      ['Zezwolenie', 'zależy od szerokości i wysokości jachtu'],
      ['Do wyceny', 'podaj wymiary kadłuba i dodaj zdjęcie'],
    ],
    przewozimy: [
      'Jachty żaglowe',
      'Jachty motorowe i motorówki',
      'Katamarany',
      'Łodzie robocze',
      'Łodzie kupione za granicą',
    ],
    kroki: [
      { tytul: 'Maszt kładziemy obok', opis: 'Maszt Twojego jachtu zwykle trzeba zdjąć. Pojedzie obok kadłuba, dzięki czemu cały zestaw będzie niższy.' },
      { tytul: 'Podpieramy kadłub', opis: 'Stawiamy kadłub na podporach dokładnie tam, gdzie zalecił producent, a pasy prowadzimy przez miękkie osłony.' },
      { tytul: 'Dbamy o detale', opis: 'Relingi, pędniki i maszt Twojej łodzi zabezpieczamy każde z osobna.' },
    ],
    pamietaj: 'Zmierz jacht od kilu do najwyższego punktu, którego nie zdejmiesz. Ta wysokość przesądza o trasie.',
    pytania: [
      { p: 'Czy muszę zdejmować maszt?', o: 'W większości przypadków tak. Pojedzie obok kadłuba, a szczegóły omówimy z Tobą przy wycenie.' },
      { p: 'Mam łódź kupioną za granicą. Odbierzecie ją?', o: 'Tak. Odbieramy łodzie z marin i ze stoczni w całej Europie.' },
    ],
  },
  {
    klucz: 'domy',
    nazwa: 'Domy modułowe',
    h1: 'Domy modułowe: transport w Polsce i Europie',
    opis: 'Twój dom modułowy lub mobilny, kontener biurowy albo moduł hali.',
    lead: 'Twój dom czeka u producenta? Dowieziemy go prosto na działkę: z zezwoleniem, pilotem i zaplanowanym dojazdem pod Twoją bramę.',
    zdjecia: [
      { plik: '1', alt: 'Duży ładunek pod folią i siatką na niskiej naczepie za czarną ciężarówką' },
    ],
    dane: [
      ['Naczepa', 'tiefbett albo niskopodwozie'],
      ['Załadunek', 'dźwigiem'],
      ['Zezwolenie', 'zazwyczaj potrzebne'],
      ['Do wyceny', 'podaj wymiary każdego modułu'],
    ],
    przewozimy: ['Domy modułowe', 'Domy mobilne', 'Kontenery biurowe', 'Moduły hal'],
    kroki: [
      { tytul: 'Załatwiamy zezwolenie i pilota', opis: 'Twój moduł jest pewnie szerszy niż zwykła naczepa. Załatwimy zezwolenie, a jeśli wymaga tego szerokość, także pilota.' },
      { tytul: 'Dom dojeżdża cały', opis: 'Mocujemy moduł tak, żeby Twoje ściany, okna i elewacja dojechały nietknięte.' },
      { tytul: 'Sprawdzamy Twoją działkę', opis: 'Patrzymy, czy droga jest dość szeroka, czy nie zawadzają gałęzie i linie energetyczne oraz gdzie stanie dźwig.' },
    ],
    pamietaj: 'Mierząc dom, dolicz to, co wystaje: okap, taras albo schody.',
    pytania: [
      { p: 'Czy na mój dom mobilny trzeba zezwolenia?', o: 'Tak, jeśli jest szerszy albo wyższy, niż pozwalają przepisy. Nie martw się tym, załatwimy je.' },
      { p: 'Do mojej działki nie ma utwardzonej drogi. Co wtedy?', o: 'Sprawdzimy dojazd, zanim weźmiemy zlecenie. Jeśli okaże się za słaby, zaproponujemy wyjście, na przykład przeładunek dźwigiem.' },
    ],
  },
  {
    klucz: 'fabryki',
    nazwa: 'Relokacja fabryk',
    h1: 'Relokacja fabryk w Polsce i Europie',
    opis: 'Twoja linia produkcyjna, prasa, obrabiarka albo transformator.',
    lead: 'Przenosisz zakład? To dziesiątki ładunków o różnych wymiarach. Zaplanujemy je wszystkie tak, żeby Twoja produkcja stała jak najkrócej.',
    zdjecia: [
      { plik: '12', alt: 'Szerokie płyty na rozsuwanej naczepie za czarno-czerwoną ciężarówką' },
      { plik: '82', alt: 'Biała stalowa rama na czerwonej naczepie za białą ciężarówką' },
      { plik: '9', alt: 'Czerwona ciężarówka z długim, niskim zestawem przy trawniku' },
    ],
    dane: [
      ['Naczepa', 'dobieramy ją do każdej maszyny'],
      ['Załadunek', 'dźwigiem albo wózkiem'],
      ['Zezwolenie', 'gdy element jest większy'],
      ['Do wyceny', 'wyślij listę maszyn z wymiarami'],
    ],
    przewozimy: [
      'Linie produkcyjne',
      'Prasy i obrabiarki',
      'Wtryskarki',
      'Transformatory i generatory',
      'Konstrukcje stalowe',
    ],
    kroki: [
      { tytul: 'Zaczynamy od Twojej listy', opis: 'Prosimy Cię o spis maszyn z wymiarami i masą. Na jego podstawie ustalamy, jakie naczepy przyjadą i w jakiej kolejności.' },
      { tytul: 'Chronimy Twoje maszyny', opis: 'Zabezpieczamy je przed wilgocią i drganiami, a delikatne elementy owijamy i wieziemy osobno.' },
      { tytul: 'Dowozimy i ustawiamy', opis: 'Wozimy wszystkim, czego trzeba: od plandek po niskie podwozia. W nowym miejscu ustawiamy maszyny za Ciebie.' },
    ],
    pamietaj: 'Ustal z nami terminy i zezwolenia, zanim zaczniesz demontaż. Każda późniejsza zmiana będzie Cię kosztować czas i pieniądze.',
    pytania: [
      { p: 'Czy przewieziecie całą moją linię produkcyjną?', o: 'Tak. Zabieramy wszystko: od pojedynczych maszyn po elementy ponadgabarytowe.' },
      { p: 'Przenoszę produkcję za granicę. Pomożecie?', o: 'Tak. Przenosimy zakłady zarówno w Polsce, jak i między krajami Europy.' },
    ],
  },
  {
    klucz: 'lesne',
    nazwa: 'Maszyny leśne',
    h1: 'Maszyny leśne: transport w Polsce i Europie',
    opis: 'Twój harwester, forwarder, skider albo rębak.',
    lead: 'Twoja maszyna stoi w lesie, w serwisie albo czeka w Skandynawii? Odbierzemy ją, a wcześniej sprawdzimy, czy nasz zestaw tam dojedzie.',
    zdjecia: [
      { plik: '110', alt: 'Harwester przy pracy w lesie' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'po najazdach'],
      ['Zezwolenie', 'zależy od szerokości i wysokości maszyny'],
      ['Do wyceny', 'podaj model albo wymiary i masę'],
    ],
    przewozimy: ['Harwestery', 'Forwardery', 'Skidery', 'Rębaki', 'Ciągniki gąsienicowe'],
    kroki: [
      { tytul: 'Sprawdzamy dojazd do Ciebie', opis: 'Patrzymy na nośność drogi, zakręty i skrzyżowania, żeby zestaw nie utknął w połowie drogi do Twojej maszyny.' },
      { tytul: 'Składamy żuraw do drogi', opis: 'Mocujemy żuraw w pozycji transportowej, dzięki czemu Twoja maszyna jest w drodze jak najniższa.' },
      { tytul: 'Szeroki pokład', opis: 'Masz duże koła z łańcuchami albo gąsienice? Łatwo przekraczają normę, więc dobieramy naczepę do ich szerokości.' },
    ],
    pamietaj: 'Podaj nam masę maszyny razem z głowicą i osprzętem. Bez nich waży mniej, a my moglibyśmy dobrać złą naczepę.',
    pytania: [
      { p: 'Moja maszyna stoi w lesie. Odbierzecie ją stamtąd?', o: 'Tak, jeśli nasz zestaw da radę tam wjechać. Sprawdzimy to przed przyjęciem zlecenia.' },
      { p: 'Kupuję maszynę w Skandynawii. Przywieziecie ją?', o: 'Tak. Najczęściej wozimy maszyny ze Szwecji, Finlandii, Norwegii i Niemiec.' },
    ],
  },
];
