// Osiem podstron ładunków po polsku, w wersji rozwiniętej: naczepy, zezwolenie, lista do wyceny i cztery pytania. Fakty: lib/oferta.ts na transportgabarytowy.pl.
import type { KluczUslugi } from './strony.ts';
import type { Rodzina } from './zestawy.ts';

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
  naczepy: Rodzina[]; // rodziny naczep, na których ten ładunek zwykle jedzie; pusta lista, gdy naczepa jest dobierana osobno
  zezwolenie: string; // kiedy przy tym ładunku potrzebne jest zezwolenie i pilot
  doWyceny: string[]; // co podać, żeby dostać wycenę
  pytania: { p: string; o: string }[];
};

export const USLUGI_PL: Usluga[] = [
  {
    klucz: 'budowlane',
    nazwa: 'Maszyny budowlane',
    h1: 'Przewozimy maszyny budowlane',
    opis: 'Od koparek, ładowarek i spycharek po walce, żurawie i kruszarki.',
    lead: 'Wozimy maszyny z jednej budowy na drugą, odbieramy je z salonów i od sprzedawców za granicą. Sprzęt wjeżdża na niską naczepę, a zjeżdża już na placu.',
    zdjecia: [
      { plik: '51', alt: 'Żółta koparka na niskiej naczepie za zieloną ciężarówką' },
      { plik: '32', alt: 'Żółta ładowarka kołowa na czerwonej niskiej naczepie' },
      { plik: '65', alt: 'Złożony żuraw budowlany na zielonej naczepie' },
      { plik: '85', alt: 'Zielona koparka na naczepie za białą ciężarówką' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'po najazdach'],
      ['Zezwolenie', 'potrzebne przy szerokich maszynach'],
      ['Do wyceny', 'model maszyny albo jej wymiary i masa'],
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
      { tytul: 'Wybieramy naczepę', opis: 'Maszyny budowlane najczęściej jadą na niskopodwoziu z najazdami. Pokład jest na tyle nisko, że pod wiaduktem mieści się także sprzęt z wysoką kabiną.' },
      { tytul: 'Wjazd o własnych siłach', opis: 'Koparka sama wjeżdża po najazdach na pokład. Ramię trzeba złożyć, a bywa, że również zdjąć łyżkę. Takie rzeczy uzgadniamy, zanim przyjedziemy na załadunek.' },
      { tytul: 'Mocowanie i droga', opis: 'Łańcuchy i pasy dobieramy pod masę konkretnej maszyny. Dla szerokich gąsienicówek załatwiamy zezwolenie i układamy trasę tak, żeby ominąć wąskie miejsca.' },
    ],
    pamietaj: 'Potrzebujemy wymiarów maszyny ze złożonym ramieniem oraz masy łącznie z osprzętem. Na tej podstawie wybieramy naczepę.',
    naczepy: ['niskopodwozie', 'tiefbett'],
    zezwolenie: 'Zezwolenie jest potrzebne, gdy zestaw z maszyną przekracza normę. Najczęściej chodzi o szerokość gąsienic albo o masę. Sprawdzamy to przy wycenie i sami składamy wnioski.',
    doWyceny: [
      'Marka i model maszyny',
      'Masa razem z łyżką, lemieszem i przeciwwagą',
      'Wymiary po złożeniu ramienia',
      'Miejsce odbioru i miejsce dostawy',
      'Czy maszyna wjedzie na naczepę o własnych siłach',
    ],
    pytania: [
      { p: 'Czy koparkę trzeba rozbierać do transportu?', o: 'W większości przypadków nie. Na niskiej naczepie koparka zazwyczaj mieści się pod względem wysokości. Zdarza się tylko, że trzeba złożyć ramię albo zdjąć łyżkę.' },
      { p: 'Ile zapłacę za przewóz koparki?', o: 'Cena wynika z masy i wymiarów maszyny oraz z odległości. Wystarczy model albo wymiary, a wycenę przygotujemy bezpłatnie.' },
      { p: 'Czy zabierzecie maszynę z aukcji albo od dealera za granicą?', o: 'Tak. Odbieramy maszyny budowlane z aukcji i z placów dealerów w całej Europie.' },
      { p: 'Co, jeśli maszyna jest za ciężka na niskopodwozie?', o: 'Dobieramy wtedy inny zestaw. Mamy ich szesnaście typów, a dla ładunków cięższych, do 300 t, robimy osobną wycenę.' },
    ],
  },
  {
    klucz: 'rolnicze',
    nazwa: 'Maszyny rolnicze',
    h1: 'Przewozimy maszyny rolnicze',
    opis: 'Od kombajnów i sieczkarni po ciągniki, opryskiwacze i siewniki.',
    lead: 'Maszyny odbieramy od dealerów, z gospodarstw i zza granicy. Jeździmy również w środku sezonu, kiedy rolnik nie może czekać.',
    zdjecia: [
      { plik: '58', alt: 'Żółto-szary kombajn na żółtej naczepie' },
      { plik: '21', alt: 'Dwa niebieskie ciągniki na naczepie za białą ciężarówką' },
      { plik: '68', alt: 'Zielono-szara sieczkarnia i jej koła na niebieskiej naczepie' },
      { plik: '48', alt: 'Żółty opryskiwacz na czerwonej naczepie' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'po najazdach'],
      ['Zezwolenie', 'kombajn zwykle go wymaga'],
      ['Do wyceny', 'model albo wymiary po złożeniu'],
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
      { tytul: 'Co z hederem', opis: 'Kombajn jest szeroki nawet po zdjęciu hedera: zwykle ma ponad 3 m. Sam heder zabieramy na ten sam zestaw albo wieziemy oddzielnie.' },
      { tytul: 'Papiery przed żniwami', opis: 'O zezwolenie występujemy wcześniej i zawczasu układamy trasę. Chodzi o to, żeby maszyna stała w gospodarstwie, zanim ruszą żniwa.' },
      { tytul: 'Kilka maszyn jednym kursem', opis: 'Jeżeli masa i wymiary na to pozwalają, ustawiamy kilka maszyn na jednym zestawie. Dla klienta oznacza to niższy koszt.' },
    ],
    pamietaj: 'Liczą się wymiary maszyny przygotowanej do drogi. Po złożeniu bywa ona wyraźnie węższa i niższa niż podczas pracy w polu.',
    naczepy: ['niskopodwozie', 'tiefbett'],
    zezwolenie: 'Kombajn zwykle wymaga zezwolenia, bo nawet bez hedera ma ponad 3 m szerokości. Przy ciągnikach i mniejszych maszynach wszystko zależy od wymiarów po złożeniu do transportu.',
    doWyceny: [
      'Marka i model maszyny',
      'Wymiary po złożeniu do transportu',
      'Masa maszyny',
      'Czy jedzie też heder albo inny osprzęt',
      'Skąd, dokąd i na kiedy',
    ],
    pytania: [
      { p: 'Czy kombajn jedzie z hederem?', o: 'Zazwyczaj heder trzeba zdjąć. Przy wycenie uzgadniamy, czy pojedzie na tym samym zestawie, czy osobno.' },
      { p: 'Skąd najczęściej jadą używane maszyny?', o: 'Dużo przewozów zaczyna się w Niemczech, Danii, Holandii i we Francji. Maszynę zabieramy z placu dealera albo wprost z gospodarstwa.' },
      { p: 'Czy kilka maszyn może jechać jednym transportem?', o: 'Tak, jeżeli pozwalają na to ich wymiary i masa. Wspólny przewóz kilku maszyn obniża koszt.' },
      { p: 'Kiedy zgłosić przewóz kombajnu?', o: 'Możliwie wcześnie. Zezwolenie i trasę przygotowujemy z wyprzedzeniem, tak żeby maszyna była na miejscu przed żniwami.' },
    ],
  },
  {
    klucz: 'zbiorniki',
    nazwa: 'Zbiorniki i silosy',
    h1: 'Przewozimy zbiorniki i silosy',
    opis: 'Zbiorniki i silosy, a także cysterny, kolumny i wymienniki ciepła.',
    lead: 'Zbiornik bywa ogromny, a przy tym lekki i łatwy do uszkodzenia. Dlatego wieziemy go tak nisko nad jezdnią, jak się da: inaczej nie zmieściłby się pod wiaduktami.',
    zdjecia: [
      { plik: '44', alt: 'Samochód pilota jedzie za zestawem ze zbiornikiem na łuku drogi' },
      { plik: '45', alt: 'Silos ze stalową konstrukcją na czerwonej naczepie' },
    ],
    dane: [
      ['Naczepa', 'Kesselbrücke albo tiefbett'],
      ['Załadunek', 'dźwigiem'],
      ['Zezwolenie', 'decyduje średnica zbiornika'],
      ['Do wyceny', 'średnica i długość oraz masa'],
    ],
    przewozimy: [
      'Zbiorniki stalowe i z tworzyw',
      'Silosy paszowe i przemysłowe',
      'Cysterny',
      'Kolumny i wymienniki ciepła',
      'Elementy instalacji technologicznych',
    ],
    kroki: [
      { tytul: 'Nisko, jak tylko się da', opis: 'Im większa średnica, tym bardziej liczy się każdy centymetr wysokości. Naczepa Kesselbrücke pozwala ułożyć zbiornik pomiędzy belkami, a nie na ich wierzchu.' },
      { tytul: 'Podparcie na siodłach', opis: 'Zbiornik spoczywa na siodłach, a pasy układamy w taki sposób, żeby powłoka i izolacja zostały nienaruszone.' },
      { tytul: 'Trasa dopasowana do wymiarów', opis: 'Przeglądamy wiadukty, ronda i zwężenia na całej trasie. Jeśli pod którymś obiektem jest za mało miejsca, szukamy objazdu.' },
    ],
    pamietaj: 'Gdy zbiornik służył wcześniej do materiałów niebezpiecznych, musimy o tym wiedzieć przed przygotowaniem wyceny.',
    naczepy: ['kesselbrucke', 'tiefbett'],
    zezwolenie: 'O zezwoleniu decyduje głównie średnica zbiornika, bo od niej zależą szerokość i wysokość zestawu. Gdy zestaw ma ponad 3,2 m szerokości, jedzie z nim pilot.',
    doWyceny: [
      'Średnica i długość zbiornika',
      'Masa',
      'Materiał i to, czy zbiornik ma izolację',
      'Co było w środku',
      'Skąd i dokąd jedzie oraz czy na miejscu jest dźwig',
    ],
    pytania: [
      { p: 'Jak duże zbiorniki wozicie?', o: 'Nie ma jednej odpowiedzi, bo znaczenie mają średnica, długość i przebieg trasy. Po podaniu wymiarów sprawdzamy, czy da się przejechać, i wybieramy naczepę.' },
      { p: 'Czy dźwig trzeba zamawiać na własną rękę?', o: 'Nie trzeba. Załadunek i rozładunek ustawiamy razem z dźwigiem.' },
      { p: 'Na jakiej naczepie jedzie zbiornik?', o: 'Najczęściej na Kesselbrücke albo na tiefbetcie. W Kesselbrücke zbiornik leży między belkami, dzięki czemu cały zestaw jest niższy.' },
      { p: 'Kiedy zbiornik jedzie z pilotem?', o: 'Gdy zestaw ma ponad 23 m długości, ponad 3,2 m szerokości albo waży więcej niż 60 t. Powyżej 30 m, 3,6 m albo 80 t potrzebne są dwa samochody pilotów.' },
    ],
  },
  {
    klucz: 'wiatraki',
    nazwa: 'Elementy wiatraków',
    h1: 'Przewozimy elementy wiatraków',
    opis: 'Łopaty i segmenty wież, a do tego gondole i piasty.',
    lead: 'Jedziemy z zakładu produkcyjnego albo z portu prosto na plac montażowy. Dzisiejsze łopaty mają po kilkadziesiąt metrów, więc przed wyjazdem oglądamy każdy zakręt na trasie.',
    zdjecia: [
      { plik: '14', alt: 'Długa łopata wiatraka przejeżdża między kamiennymi domami' },
      { plik: '3', alt: 'Nasada łopaty wiatraka na czerwonej naczepie, widok z bliska' },
    ],
    dane: [
      ['Naczepa', 'rozsuwana, ze stelażem'],
      ['Załadunek', 'dźwigiem'],
      ['Zezwolenie', 'jest potrzebne'],
      ['Do wyceny', 'rysunek elementu albo jego wymiary'],
    ],
    przewozimy: ['Łopaty wirników', 'Segmenty wież', 'Gondole i piasty', 'Części serwisowe'],
    kroki: [
      { tytul: 'Łopata jedzie w stelażu', opis: 'Do przewozu łopaty służy specjalny stelaż. Dzięki niemu element przez całą drogę pozostaje w tej samej pozycji.' },
      { tytul: 'Każdy zakręt sprawdzony', opis: 'Sprawdzamy promienie skrętu i wyznaczamy miejsca postoju. GDDKiA podaje, że największe zestawy tego typu mają ponad 90 m długości.' },
      { tytul: 'Końcówka trasy', opis: 'Do farmy wiatrowej często dojeżdża się drogami polnymi. Sprawdzamy je wcześniej, żeby zestaw dojechał na miejsce bez przeładunku.' },
    ],
    pamietaj: 'Interesuje nas długość całego elementu, a nie naczepy, bo łopata zwykle wystaje daleko za ostatnią oś.',
    naczepy: [],
    zezwolenie: 'Łopaty i segmenty wież jadą z zezwoleniem i z pilotami, bo znacznie przekraczają normę. Przy największych ładunkach dołącza eskorta policji.',
    doWyceny: [
      'Rysunek albo wymiary każdego elementu',
      'Masa elementów',
      'Miejsce odbioru: zakład albo port',
      'Położenie placu montażowego',
      'Liczba elementów i terminy dostaw',
    ],
    pytania: [
      { p: 'Skąd odbieracie łopaty i inne elementy?', o: 'Z portów oraz z zakładów produkcyjnych. Stamtąd wieziemy je na plac budowy farmy wiatrowej.' },
      { p: 'Z jakim wyprzedzeniem trzeba zgłosić taki przewóz?', o: 'Czas przygotowań zależy od wymiarów i trasy. Dla najdłuższych elementów uzgodnienia zajmują więcej czasu, dlatego najlepiej zgłosić się możliwie wcześnie.' },
      { p: 'Czy łopata jedzie z pilotem?', o: 'Tak. Pilot jest wymagany już przy zestawie dłuższym niż 23 m, a gdy zestaw ma ponad 30 m, jadą dwa samochody pilotów.' },
      { p: 'Czy sprawdzacie dojazd na plac montażowy?', o: 'Tak. Końcówka trasy to często drogi polne, dlatego oglądamy ją przed przewozem.' },
    ],
  },
  {
    klucz: 'jachty',
    nazwa: 'Jachty i łodzie',
    h1: 'Przewozimy jachty i łodzie',
    opis: 'Jachty żaglowe, motorowe i katamarany, a także łodzie robocze.',
    lead: 'Odbieramy jachty ze stoczni i z portów, wozimy je także na zimowanie. To ładunek wysoki, szeroki i bardzo wrażliwy na uderzenia, dlatego całą drogę pokonujemy z dużą ostrożnością.',
    zdjecia: [
      { plik: '67', alt: 'Biało-granatowa motorówka na czerwonej naczepie' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'dźwigiem, na podpory'],
      ['Zezwolenie', 'decydują szerokość i wysokość'],
      ['Do wyceny', 'wymiary kadłuba oraz zdjęcie łodzi'],
    ],
    przewozimy: [
      'Jachty żaglowe',
      'Jachty motorowe i motorówki',
      'Katamarany',
      'Łodzie robocze',
      'Łodzie kupione za granicą',
    ],
    kroki: [
      { tytul: 'Maszt zdjęty i obok', opis: 'W większości przewozów maszt trzeba zdjąć i ułożyć obok kadłuba. Zestaw jest wtedy niższy.' },
      { tytul: 'Kadłub na podporach', opis: 'Podpory ustawiamy dokładnie w tych miejscach kadłuba, które wskazał producent. Pod pasy podkładamy miękkie osłony.' },
      { tytul: 'Ochrona wrażliwych części', opis: 'Relingi, pędniki i maszt dostają swoje oddzielne zabezpieczenia.' },
    ],
    pamietaj: 'Najważniejsza jest wysokość mierzona od kilu do najwyższego elementu, którego nie da się zdemontować. Na jej podstawie wyznaczamy trasę.',
    naczepy: ['niskopodwozie', 'tiefbett'],
    zezwolenie: 'Zezwolenie jest potrzebne, gdy jacht na naczepie jest szerszy albo wyższy, niż pozwala norma. Dlatego pytamy o szerokość kadłuba i o wysokość od kilu do najwyższego stałego elementu.',
    doWyceny: [
      'Typ i długość jachtu',
      'Szerokość kadłuba',
      'Wysokość od kilu do najwyższego stałego elementu',
      'Masa',
      'Zdjęcie oraz miejsce odbioru i dostawy',
    ],
    pytania: [
      { p: 'Co dzieje się z masztem podczas transportu?', o: 'Zazwyczaj trzeba go zdjąć i wtedy jedzie obok kadłuba. Dokładny sposób przewozu uzgadniamy w trakcie wyceny.' },
      { p: 'Czy przywieziecie łódź kupioną za granicą?', o: 'Tak. Jeździmy po łodzie do marin i stoczni w całej Europie.' },
      { p: 'Na czym stoi jacht w czasie jazdy?', o: 'Na podporach ustawionych w miejscach wskazanych przez producenta. Pod pasami leżą miękkie osłony.' },
      { p: 'Czy wozicie jachty na zimowanie?', o: 'Tak. Jachty odbieramy ze stoczni i z portów, wozimy je też na zimowanie.' },
    ],
  },
  {
    klucz: 'domy',
    nazwa: 'Domy modułowe',
    h1: 'Przewozimy domy modułowe',
    opis: 'Domy modułowe i mobilne oraz kontenery biurowe i moduły hal.',
    lead: 'Zabieramy dom od producenta i dowozimy go na działkę. Po drodze mamy zezwolenie i pilota, a dojazd pod bramę jest rozplanowany wcześniej.',
    zdjecia: [
      { plik: '101', alt: 'Dwa domy modułowe na niskich naczepach' },
    ],
    dane: [
      ['Naczepa', 'tiefbett albo niskopodwozie'],
      ['Załadunek', 'dźwigiem'],
      ['Zezwolenie', 'w większości przewozów potrzebne'],
      ['Do wyceny', 'wymiary każdego z modułów'],
    ],
    przewozimy: ['Domy modułowe', 'Domy mobilne', 'Kontenery biurowe', 'Moduły hal'],
    kroki: [
      { tytul: 'Zezwolenie, a czasem pilot', opis: 'Moduł domu jest z reguły szerszy od zwykłej naczepy, dlatego zaczynamy od zezwolenia. Jeżeli wymaga tego szerokość, zamawiamy również pilota.' },
      { tytul: 'Ściany i okna w całości', opis: 'Mocujemy moduł w taki sposób, żeby ściany, okna i elewacja dojechały bez uszkodzeń.' },
      { tytul: 'Ostatnie metry do działki', opis: 'Przed przyjazdem sprawdzamy, czy droga jest dość szeroka, czy nie przeszkadzają gałęzie i linie energetyczne i czy jest gdzie ustawić dźwig.' },
    ],
    pamietaj: 'W wymiarach uwzględnij wszystko, co wystaje poza bryłę: okap, taras czy schody.',
    naczepy: ['tiefbett', 'niskopodwozie'],
    zezwolenie: 'Moduł domu jest zwykle szerszy od zwykłej naczepy, więc zezwolenie jest potrzebne w większości przewozów. Gdy zestaw ma ponad 3,2 m szerokości, jedzie z nim pilot.',
    doWyceny: [
      'Wymiary każdego modułu razem z okapem, tarasem i schodami',
      'Masa modułów',
      'Adres producenta i adres działki',
      'Opis dojazdu do działki',
      'Czy na miejscu będzie dźwig',
    ],
    pytania: [
      { p: 'Kiedy na przewóz domu potrzebne jest zezwolenie?', o: 'Wtedy, gdy dom jest szerszy albo wyższy, niż dopuszczają przepisy. Uzyskanie zezwolenia bierzemy na siebie.' },
      { p: 'Co, jeśli do działki prowadzi tylko gruntowa droga?', o: 'Dojazd oglądamy, zanim przyjmiemy zlecenie. Jeżeli okaże się zbyt słaby, szukamy innego wyjścia, na przykład przeładunku dźwigiem.' },
      { p: 'Kto rozładowuje dom na działce?', o: 'Rozładunek odbywa się dźwigiem i ustalamy go razem z przewozem. Wcześniej sprawdzamy, czy na działce jest dla dźwigu miejsce.' },
      { p: 'Czy przewozicie także kontenery biurowe?', o: 'Tak. Poza domami modułowymi i mobilnymi wozimy kontenery biurowe oraz moduły hal.' },
    ],
  },
  {
    klucz: 'fabryki',
    nazwa: 'Relokacja fabryk',
    h1: 'Przenosimy fabryki i linie produkcyjne',
    opis: 'Linie produkcyjne, a w nich prasy, obrabiarki i transformatory.',
    lead: 'Relokacja zakładu to nie jeden przewóz, tylko dziesiątki ładunków, każdy o innych wymiarach. Układamy je w jeden plan, żeby produkcja stała możliwie krótko.',
    zdjecia: [
      { plik: '11', alt: 'Żółto-niebieska ciężarówka skręca z ciężką maszyną na wieloosiowej naczepie' },
      { plik: '77', alt: 'Biała stalowa konstrukcja na naczepie za czerwoną ciężarówką' },
      { plik: '84', alt: 'Beżowe zasobniki na kruszywo na czerwonej naczepie' },
    ],
    dane: [
      ['Naczepa', 'dobieramy osobno do każdej maszyny'],
      ['Załadunek', 'dźwigiem albo wózkiem'],
      ['Zezwolenie', 'potrzebne przy większych elementach'],
      ['Do wyceny', 'lista maszyn wraz z wymiarami'],
    ],
    przewozimy: [
      'Linie produkcyjne',
      'Prasy i obrabiarki',
      'Wtryskarki',
      'Transformatory i generatory',
      'Konstrukcje stalowe',
    ],
    kroki: [
      { tytul: 'Najpierw spis maszyn', opis: 'Na początku powstaje lista wszystkich maszyn z wymiarami i masą. To z niej wiemy, jakich naczep potrzeba oraz w jakiej kolejności mają wyjeżdżać.' },
      { tytul: 'Zabezpieczamy przed drogą', opis: 'Maszynom w transporcie szkodzą wilgoć i drgania, więc zabezpieczamy je przed jednym i drugim. Delikatne części owijamy i wieziemy oddzielnie.' },
      { tytul: 'Wieziemy i ustawiamy', opis: 'Do przewozu używamy wszystkich rodzajów naczep, od plandek po niskie podwozia. Po dojechaniu ustawiamy maszyny w nowym miejscu.' },
    ],
    pamietaj: 'Zanim ktokolwiek zacznie demontaż, trzeba mieć ustalone terminy i zezwolenia. Zmiany wprowadzane później kosztują czas i pieniądze.',
    naczepy: [],
    zezwolenie: 'Zezwolenie jest potrzebne tylko dla większych elementów. Ustalamy to na podstawie listy maszyn, a wnioski składamy, zanim zacznie się demontaż.',
    doWyceny: [
      'Lista maszyn z wymiarami i masą',
      'Adres obecnego i nowego zakładu',
      'Termin demontażu i termin uruchomienia',
      'Które elementy są delikatne',
      'Czy na miejscu jest dźwig albo wózek',
    ],
    pytania: [
      { p: 'Czy bierzecie całe linie, czy tylko pojedyncze maszyny?', o: 'Jedno i drugie. Wozimy pojedyncze maszyny, a także elementy ponadgabarytowe całych linii.' },
      { p: 'Czy przewieziecie zakład do innego kraju?', o: 'Tak. Relokacje prowadzimy w Polsce, ale też między krajami Europy.' },
      { p: 'Od czego zaczyna się relokacja?', o: 'Od spisu maszyn z wymiarami i masą. Na jego podstawie ustalamy naczepy i kolejność wyjazdów.' },
      { p: 'Czy ustawiacie maszyny w nowym zakładzie?', o: 'Tak. Po przewiezieniu ustawiamy maszyny w nowym miejscu.' },
    ],
  },
  {
    klucz: 'lesne',
    nazwa: 'Maszyny leśne',
    h1: 'Przewozimy maszyny leśne',
    opis: 'Harwestery i forwardery, a oprócz nich skidery i rębaki.',
    lead: 'Po maszyny jeździmy do lasu, do serwisów i do Skandynawii. Zanim wyślemy zestaw, upewniamy się, że w ogóle da się tam dojechać.',
    zdjecia: [
      { plik: '93', alt: 'Zielony harwester na czerwonej naczepie w słoneczny dzień' },
    ],
    dane: [
      ['Naczepa', 'niskopodwozie albo tiefbett'],
      ['Załadunek', 'po najazdach'],
      ['Zezwolenie', 'decydują szerokość i wysokość'],
      ['Do wyceny', 'model maszyny albo wymiary i masa'],
    ],
    przewozimy: ['Harwestery', 'Forwardery', 'Skidery', 'Rębaki', 'Ciągniki gąsienicowe'],
    kroki: [
      { tytul: 'Czy zestaw dojedzie', opis: 'Oceniamy nośność drogi leśnej, zakręty i skrzyżowania. Chodzi o to, żeby zestaw nie zatrzymał się w połowie trasy.' },
      { tytul: 'Żuraw składamy', opis: 'Żuraw ustawiamy w pozycji transportowej i mocujemy. W ten sposób maszyna jest tak niska, jak to możliwe.' },
      { tytul: 'Naczepa pod szerokość kół', opis: 'Maszyny na dużych kołach z łańcuchami albo na gąsienicach często są szersze, niż pozwala norma. Dlatego naczepę dobieramy właśnie pod ich szerokość.' },
    ],
    pamietaj: 'Podając masę, dolicz głowicę i cały osprzęt. Maszyna bez nich jest lżejsza i mogłaby trafić na inną naczepę.',
    naczepy: ['niskopodwozie', 'tiefbett'],
    zezwolenie: 'O zezwoleniu decydują szerokość i wysokość maszyny na naczepie. Duże koła z łańcuchami i gąsienice łatwo wychodzą poza normę, dlatego żuraw składamy, a naczepę dobieramy pod szerokość kół.',
    doWyceny: [
      'Marka i model maszyny',
      'Masa razem z głowicą i osprzętem',
      'Szerokość na kołach albo na gąsienicach',
      'Gdzie stoi maszyna i jaki jest do niej dojazd',
      'Dokąd ma trafić',
    ],
    pytania: [
      { p: 'Czy zabierzecie maszynę wprost z miejsca pracy w lesie?', o: 'Tak, o ile zestaw jest w stanie tam wjechać. Sprawdzamy to, zanim przyjmiemy zlecenie.' },
      { p: 'Z jakich krajów przywozicie maszyny leśne?', o: 'Najczęściej są to Szwecja, Finlandia, Norwegia i Niemcy.' },
      { p: 'Na jakiej naczepie jedzie harwester?', o: 'Na niskopodwoziu albo na tiefbetcie. Wybór zależy od masy maszyny i od szerokości jej kół.' },
      { p: 'Jak przygotować maszynę do transportu?', o: 'Wystarczy złożyć żuraw. Mocujemy go w pozycji transportowej, żeby maszyna była możliwie niska.' },
    ],
  },
];
