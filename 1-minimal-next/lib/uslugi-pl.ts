// Osiem podstron rodzajów ładunków, po polsku. Liczby (2,55 m, 4 m, 40 t, 16,5 m) pochodzą z zakładki Zezwolenia.
// Teksty są robocze i do sprawdzenia z firmą.
import type { Usluga } from './typy';

export const USLUGI_PL: Usluga[] = [
  {
    klucz: 'rolnicze',
    nazwa: 'Maszyny rolnicze',
    kafel: 'Kombajny, ciągniki, siewniki i opryskiwacze – bezpiecznie i na czas.',
    kafelFoto: '49',
    kafelAlt: 'Żółta maszyna rolnicza na czerwonej naczepie',
    lead:
      'Kombajny, ciągniki i maszyny uprawowe jeździmy często w sezonie, dlatego termin ustalamy z wyprzedzeniem. Wiele z nich przekracza 2,55 m szerokości, więc trasę sprawdzamy przed wyjazdem.',
    tloFoto: '63',
    tloAlt: 'Zielony kombajn na niskopodwoziu',
    trescFoto: '69',
    trescAlt: 'Żółto-niebieski kombajn na czerwonej ciężarówce',
    przewozimy: [
      'Kombajny zbożowe i kukurydziane',
      'Ciągniki z maszynami doczepianymi',
      'Siewniki, pługi i brony',
      'Prasy i przyczepy zbierające',
      'Opryskiwacze i rozsiewacze',
    ],
    jak: [
      {
        tytul: 'Termin pod sezon',
        opis: 'W żniwa i na siew maszyny są potrzebne od zaraz. Podajemy termin z wyprzedzeniem, żeby zdążyć z zezwoleniami.',
      },
      {
        tytul: 'Trasa przez wsie i drogi',
        opis: 'Sprawdzamy mosty, wiadukty i zwężenia. Jeśli trzeba, wybieramy inną drogę.',
      },
      {
        tytul: 'Załadunek i mocowanie',
        opis: 'Maszynę ustawiamy i mocujemy na naczepie zgodnie z jej dokumentacją, a po dostawie sprawdzamy, czy nic się nie przesunęło.',
      },
    ],
    uwaga:
      'Podaj wymiary maszyny w transporcie, a nie tylko podczas pracy. Wiele maszyn składa się na czas przewozu i wtedy są mniejsze.',
  },
  {
    klucz: 'lesne',
    nazwa: 'Maszyny leśne',
    kafel: 'Harwestery, forwardery i rębaki na niskopodwoziach.',
    kafelFoto: '37',
    kafelAlt: 'Zielony ciągnik gąsienicowy na naczepie za szarą ciężarówką',
    lead:
      'Harwestery, forwardery i rębaki jeżdżą po drogach leśnych i w trudnym terenie. Dobieramy naczepę do masy maszyny i nośności drogi, bo nie każda trasa to wytrzyma.',
    tloFoto: '37',
    tloAlt: 'Zielony ciągnik gąsienicowy na naczepie za szarą ciężarówką',
    trescFoto: null,
    trescAlt: '',
    przewozimy: [
      'Harwestery i forwardery',
      'Rębaki i zrębarki',
      'Ciągniki zrywkowe i gąsienicowe',
      'Głowice i osprzęt do harwesterów',
    ],
    jak: [
      {
        tytul: 'Nacisk na oś',
        opis: 'Przy ciężkich maszynach liczy się nacisk na oś. Sprawdzamy, czy trasa i mosty go wytrzymają, zanim podamy cenę.',
      },
      {
        tytul: 'Wąskie drogi dojazdowe',
        opis: 'Przed przejazdem sprawdzamy szerokość drogi i promień skrętu. Na krętych odcinkach jedziemy wolniej, a w razie potrzeby z pilotem.',
      },
      {
        tytul: 'Załadunek na placu',
        opis: 'Najlepiej ładować na utwardzonym placu. Gdy go nie ma, ustalamy z Tobą miejsce i dojazd przed przyjazdem zestawu.',
      },
    ],
    uwaga:
      'Podaj masę maszyny razem z osprzętem. Sama maszyna bez głowicy waży mniej i to zmienia dobór zestawu.',
  },
  {
    klucz: 'wiatraki',
    nazwa: 'Elementy wiatraków',
    kafel: 'Łopaty, segmenty wież i gondole elektrowni wiatrowych.',
    kafelFoto: '14',
    kafelAlt: 'Łopata wiatraka na naczepie przy kamiennym domu',
    lead:
      'Łopaty, segmenty wież i gondole przewozimy na długich naczepach z osią sterowaną. Dzięki temu łatwiej skręcić na ciasnym zakręcie i przejechać przez wieś.',
    tloFoto: '19',
    tloAlt: 'Łopata wiatraka na czerwonej naczepie modułowej przy budynku',
    trescFoto: '22',
    trescAlt: 'Biały segment wieży wiatraka na tle nieba',
    przewozimy: [
      'Łopaty wirnika',
      'Segmenty wież',
      'Gondole i piasty',
      'Części serwisowe elektrowni wiatrowych',
    ],
    jak: [
      {
        tytul: 'Długa naczepa i skręt',
        opis: 'Łopata jest długa, więc liczy się promień skrętu. Dobieramy naczepę z osią sterowaną i sprawdzamy każdy zakręt na trasie.',
      },
      {
        tytul: 'Mocowanie na podporach',
        opis: 'Łopaty i segmenty mocujemy na podporach dopasowanych do ich kształtu, żeby nie uszkodzić powierzchni.',
      },
      {
        tytul: 'Przejazd przez miasto',
        opis: 'Na rondach i wąskich ulicach wybieramy objazd albo planujemy przejazd wtedy, gdy jest mniej ruchu.',
      },
    ],
    uwaga:
      'Łopata często wystaje daleko poza naczepę, z przodu albo z tyłu. Zawsze podaj długość całego ładunku, a nie tylko naczepy.',
  },
  {
    klucz: 'zbiorniki',
    nazwa: 'Zbiorniki i silosy',
    kafel: 'Zbiorniki, cysterny i silosy o dużej średnicy.',
    kafelFoto: '76',
    kafelAlt: 'Biały silos na naczepie',
    lead:
      'Zbiorniki, cysterny i silosy o dużej średnicy wozimy na niskopodwoziach i naczepach Kesselbrücke. Średnica powyżej 2,55 m wymaga zezwolenia, a przewóz materiałów niebezpiecznych – dodatkowych uprawnień.',
    tloFoto: '35',
    tloAlt: 'Duży zbiornik na naczepie nocą',
    trescFoto: '6',
    trescAlt: 'Szary zbiornik na naczepie za niebieską ciężarówką DAF',
    przewozimy: [
      'Zbiorniki stalowe i nierdzewne',
      'Cysterny',
      'Silosy i zasobniki',
      'Kolumny i reaktory',
      'Pojemniki technologiczne',
    ],
    jak: [
      {
        tytul: 'Średnica i masa',
        opis: 'Podajemy średnicę, wysokość i masę zbiornika. Od tego zależy naczepa, liczba podpór i to, czy potrzebne jest zezwolenie.',
      },
      {
        tytul: 'Podpory pod zbiornik',
        opis: 'Zbiornik leży na podporach, które rozkładają masę. Dobieramy ich liczbę do długości i ciężaru.',
      },
      {
        tytul: 'Mosty i wiadukty',
        opis: 'Wysokie zbiorniki często wymagają objazdu. Sprawdzamy wiadukty, ronda i linie energetyczne na całej trasie.',
      },
    ],
    uwaga:
      'Jeśli zbiornik przewoził materiały niebezpieczne, powiedz nam o tym przed wyceną. Bez tej informacji nie podamy ceny.',
  },
  {
    klucz: 'jachty',
    nazwa: 'Jachty i łodzie',
    kafel: 'Ostrożny przewóz jachtów i łodzi w kraju i z zagranicy.',
    kafelFoto: '67',
    kafelAlt: 'Biała motorówka na czerwonej przyczepie',
    lead:
      'Jachty, motorówki i łodzie wiozą się na przyczepach. O przejeździe pod wiaduktami i liniami energetycznymi decyduje wysokość z masztem, dlatego potrzebujemy wymiarów, a najlepiej zdjęcia.',
    tloFoto: '71',
    tloAlt: 'Biały jacht żaglowy na naczepie',
    trescFoto: '94',
    trescAlt: 'Czerwona ciężarówka z motorówką na długiej naczepie',
    przewozimy: [
      'Jachty żaglowe z masztem',
      'Motorówki i łodzie wędkarskie',
      'Jednostki sprowadzane z zagranicy',
      'Przewóz do portu, stoczni lub na zimowisko',
    ],
    jak: [
      {
        tytul: 'Wysokość z masztem',
        opis: 'Mierzymy wysokość z masztem, bo to ona decyduje o wiaduktach i trasie. Łódź bywa niska sama, a z masztem przekracza limit.',
      },
      {
        tytul: 'Zabezpieczenie kadłuba',
        opis: 'Łódź mocujemy pasami i podporami, żeby kadłub nie był obciążony podczas jazdy.',
      },
      {
        tytul: 'Odbiór i dostawa',
        opis: 'Ustalamy z Tobą godzinę odbioru i miejsce dostawy, żeby łódź nie czekała na placu.',
      },
    ],
    uwaga:
      'Maszt powyżej 4 m to już ponadgabaryt. Podaj wysokość z masztem, nawet gdy łódź stoi na przyczepie.',
  },
  {
    klucz: 'domy',
    nazwa: 'Domy modułowe',
    kafel: 'Moduły domów, kontenery i pawilony o nietypowej szerokości.',
    kafelFoto: '42',
    kafelAlt: 'Biały moduł domu na niskopodwoziu o zachodzie słońca',
    lead:
      'Moduły domów, kontenery i pawilony przewozimy w całości. Moduł szerszy niż 2,55 m wymaga zezwolenia i objazdu trasy. Wąski dojazd na działkę planujemy osobno.',
    tloFoto: '26',
    tloAlt: 'Szary moduł domu na niebieskiej ciężarówce na autostradzie',
    trescFoto: null,
    trescAlt: '',
    przewozimy: [
      'Moduły mieszkalne z wyposażeniem',
      'Domki i pawilony',
      'Kontenery i biura budowy',
      'Obiekty o nietypowej szerokości',
    ],
    jak: [
      {
        tytul: 'Wymiary każdego modułu',
        opis: 'Podajemy wymiary każdego modułu z osobna. Szerokość decyduje o zezwoleniu i o tym, czy trzeba zmienić trasę.',
      },
      {
        tytul: 'Dojazd na działkę',
        opis: 'Sprawdzamy, czy droga i brama mieszczą moduł. Na wąskich uliczkach ustalamy godzinę wjazdu z wyprzedzeniem.',
      },
      {
        tytul: 'Dźwig i montaż',
        opis: 'Ustalamy z ekipą montażową, kiedy moduł ma dojechać, żeby dźwig stał gotowy.',
      },
    ],
    uwaga:
      'Moduł ma często elementy wystające, np. taras albo okap. Podaj wymiary razem z nimi, a nie tylko samej bryły.',
  },
  {
    klucz: 'fabryki',
    nazwa: 'Relokacja fabryk',
    kafel: 'Linie produkcyjne i maszyny przemysłowe – od demontażu po ustawienie.',
    kafelFoto: '15',
    kafelAlt: 'Duży transformator na naczepie modułowej',
    lead:
      'Przenosimy linie produkcyjne i maszyny przemysłowe z jednego zakładu do drugiego. Zaczynamy od demontażu, a kończymy na ustawieniu na nowym miejscu.',
    tloFoto: '15',
    tloAlt: 'Transformator na naczepie modułowej',
    trescFoto: '89',
    trescAlt: 'Duży niebieski pierścień przemysłowy na naczepie modułowej',
    przewozimy: [
      'Linie produkcyjne i ich części',
      'Transformatory i rozdzielnice',
      'Prasy, tokarki i obrabiarki',
      'Konstrukcje stalowe i belki',
      'Wyposażenie hal i magazynów',
    ],
    jak: [
      {
        tytul: 'Plan przeprowadzki',
        opis: 'Ustalamy kolejność demontażu i terminy, żeby produkcja stała jak najkrócej.',
      },
      {
        tytul: 'Demontaż i oznaczenia',
        opis: 'Maszyny rozbieramy, oznaczamy i zabezpieczamy. Dokumentujemy, co stało gdzie, żeby łatwiej je potem złożyć.',
      },
      {
        tytul: 'Przewóz i ustawienie',
        opis: 'Każdy element jedzie na naczepie dobranej do jego wymiarów i masy. Na miejscu pomagamy przy ustawieniu.',
      },
    ],
    uwaga:
      'Zezwolenia i terminy przewozu ustal przed rozpoczęciem demontażu. Późniejsze zmiany kosztują czas i pieniądze.',
  },
  {
    klucz: 'budowlane',
    nazwa: 'Maszyny budowlane',
    kafel: 'Koparki, ładowarki, spycharki, dźwigi, kruszarki i wiertnice.',
    kafelFoto: '81',
    kafelAlt: 'Żółta koparka gąsienicowa na niskopodwoziu',
    lead:
      'Koparki, ładowarki, spycharki, kruszarki, dźwigi i wiertnice przewozimy na niskopodwoziach. Ramię składamy do transportu, a wysokość po złożeniu decyduje o tym, czy przejazd wymaga zezwolenia.',
    tloFoto: '81',
    tloAlt: 'Żółta koparka gąsienicowa na niskopodwoziu',
    trescFoto: '91',
    trescAlt: 'Żółta wywrotka przegubowa na niskopodwoziu',
    przewozimy: [
      'Koparki i ładowarki',
      'Spycharki i równiarki',
      'Dźwigi samojezdne',
      'Kruszarki i wiertnice',
      'Walce i maszyny drogowe',
    ],
    jak: [
      {
        tytul: 'Wysokość po złożeniu',
        opis: 'Składamy ramię i osprzęt do transportu. Sprawdzamy, czy zestaw mieści się w limicie wysokości.',
      },
      {
        tytul: 'Załadunek po rampach',
        opis: 'Maszyny gąsienicowe wjeżdżają na naczepę po rampach. Koła i elementy wystające zabezpieczamy przed przesunięciem.',
      },
      {
        tytul: 'Masa i dojazd',
        opis: 'Ciężka maszyna wymaga naczepy z odpowiednią liczbą osi. Sprawdzamy też dojazd na plac budowy.',
      },
    ],
    uwaga:
      'Wysokość powyżej 4 m i masa powyżej 40 t to już ponadgabaryt. Podaj wymiary po złożeniu i masę z osprzętem.',
  },
];
