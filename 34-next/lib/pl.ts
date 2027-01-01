// Treść strony nr 34 po polsku. Fakty pochodzą z transportgabarytowy.pl (te same co na stronach nr 30–33).
// Układ jest wzorowany na jrcompany.net.br, teksty są napisane od nowa.
// Typ Tresc powstaje z tego pliku, więc wersja angielska musi mieć dokładnie te same pola.
import type { KluczUslugi } from './strony.ts';
import type { IdZestawu, Rodzina } from './zestawy.ts';
import { PRZEJETE_PL } from './przejete-pl.ts';

// Nagłówek w dwóch częściach: druga jest niebieska. W ciemnym panelu części są trzy, niebieska jest środkowa.
type Dwie = [string, string];
type Trzy = [string, string, string];
type Rzad = { ikona: string; tytul: string; opis: string };

type GrupaFloty = {
  id: string; // nazwa zakładki na stronie Flota
  nazwa: string;
  opis: string;
  rodziny: Rodzina[];
  zestawy: IdZestawu[]; // pusta lista: naczepy standardowe, bez tabeli zestawów
};

export const PL = {
  lang: 'pl' as 'pl' | 'en',
  nazwa: 'Transport Gabarytowy',
  meta: {
    tytul: 'Transport Gabarytowy: przewozy ponadnormatywne w Polsce i w Europie',
    opis: 'Wozimy maszyny, zbiorniki, jachty, domy modułowe i części wiatraków od 2007 roku. Masz do dyspozycji zestawy do 300 t, a zezwolenia i pilotów załatwiamy za Ciebie. Wycena nic nie kosztuje.',
  },
  pomin: 'Przejdź do treści',
  doGory: 'Do góry',
  menu: 'Menu',
  menuOtworz: 'Otwórz menu',
  menuZamknij: 'Zamknij menu',
  podstrony: 'Strony w tej zakładce',
  jezyk: { etykieta: 'English version', skrot: 'EN' },
  zakladki: {
    home: 'Start',
    firma: 'O firmie',
    uslugi: 'Usługi',
    flota: 'Flota',
    zezwolenia: 'Zezwolenia',
    wycena: 'Wycena',
    kontakt: 'Kontakt',
  },
  start: 'Start',
  zadzwon: 'Zadzwoń',
  zostawNumer: 'Zostaw numer',
  wiecej: 'Więcej',

  home: {
    nadtytul: 'Transport ponadgabarytowy',
    tytul: ['Przewozimy to, co', 'nie mieści się w normie.'] as Dwie,
    lead: 'Twoją maszynę, zbiornik, jacht, dom modułowy albo część wiatraka przewieziemy zestawem do 300 t. Jeździmy od 2007 roku, a zezwolenia i pilotów bierzemy na siebie.',
    foto: '6',
    fotoAlt: 'Szary zbiornik za biało-granatową ciężarówką na mokrej ulicy',
    drugi: 'Zobacz, co przewozimy',
    uslugi: {
      nadtytul: 'Co przewozimy',
      tytul: ['Osiem rodzajów ładunków,', 'każdy z osobnym planem.'] as Dwie,
      tekst: 'Dla Twojego ładunku wybierzemy naczepę, trasę, zezwolenia i mocowanie.',
      przycisk: 'Wszystkie usługi',
      karuzela: 'Rodzaje ładunków',
      poprzednie: 'Przesuń w lewo',
      nastepne: 'Przesuń w prawo',
    },
    jak: {
      nadtytul: 'Jak pracujemy',
      tytul: ['Od telefonu', 'do rozładunku', 'w sześciu krokach.'] as Trzy,
      tekst: 'Jeden opiekun prowadzi zlecenie od pierwszej rozmowy do rozładunku.',
      przycisk: 'Zobacz wszystkie kroki',
      rzedy: [
        { ikona: 'telefon', tytul: 'Wycena', opis: 'Wypełniasz formularz albo zostawiasz sam numer. Oddzwaniamy, pytamy o resztę i podajemy konkretną kwotę.' },
        { ikona: 'dokument', tytul: 'Formalności', opis: 'Składamy wnioski o zezwolenia, sprawdzamy trasę i umawiamy pilotów.' },
        { ikona: 'naczepa', tytul: 'Przewóz', opis: 'Mocujemy ładunek, jedziemy i dajemy Ci znać na każdym etapie.' },
      ] as Rzad[],
    },
    wiecej: {
      nadtytul: 'Warto wiedzieć',
      tytul: ['Flota, zezwolenia', 'i odpowiedzi na pytania.'] as Dwie,
      karty: [
        { klucz: 'flota', foto: '17', tytul: 'Flota', opis: 'Szesnaście typów zestawów, od firanki po Kesselbrücke.' },
        { klucz: 'zezwolenia', foto: '20', tytul: 'Zezwolenia i pilotaż', opis: 'Pięć kategorii zezwoleń i progi, od których jedzie pilot.' },
        { klucz: 'pytania', foto: '7', tytul: 'Pytania i odpowiedzi', opis: 'Cena, zezwolenia, przewóz i zagranica. Krótko i konkretnie.' },
      ] as { klucz: 'flota' | 'zezwolenia' | 'pytania'; foto: string; tytul: string; opis: string }[],
    },
  },

  // Pas ze zdjęciem na końcu każdej strony.
  cta: {
    tytul: 'Czeka Cię przewóz czegoś dużego?',
    tekst: 'Zostaw numer. Oddzwonimy i policzymy przewóz za darmo.',
    foto: '102', // zdjęcie w tle, ozdobne
  },

  wycenaStrona: {
    nadtytul: 'Wycena transportu',
    tytul: ['Podaj szczegóły,', 'a cenę poznasz za darmo.'] as Dwie,
    lead: 'Wystarczy numer telefonu. Im więcej podasz, tym szybciej dostaniesz cenę.',
    foto: '92',
    fotoAlt: 'Szara maszyna drogowa na czerwonej naczepie za białą ciężarówką',
    formNadtytul: 'Formularz',
    dalejNadtytul: 'Po wysłaniu',
  },

  firmaStrona: {
    nazwa: 'O firmie', // na pasku pod nagłówkiem i w stopce
    nadtytul: 'Kim jesteśmy',
    tytul: ['Od 2007 roku wozimy', 'ładunki ponadnormatywne.'] as Dwie,
    lead: 'Twoje maszyny, zbiorniki, jachty, domy modułowe i części wiatraków dowozimy po Polsce i po całej Europie.',
    foto: '19',
    fotoAlt: 'Łopata uniesiona na specjalnym stelażu obok budynku',
    firma: {
      nadtytul: 'Firma',
      tytul: ['Transport', 'Gabarytowy'] as Dwie,
      podNadtytul: 'Co robimy',
      podTytul: 'Przewóz zaplanowany od początku do końca',
      akapity: [
        'Transport Gabarytowy to firma transportowa. Naszą specjalnością są przewozy ponadnormatywne, czyli ładunki większe albo cięższe, niż pozwalają zwykłe przepisy.',
        'Przewóz planujemy od początku do końca, razem z formalnościami: zezwoleniami, objazdem trasy, eskortą policji i ekspertyzami mostów.',
        'Pracują z nami duże firmy i klienci indywidualni. Współpracujemy też z przewoźnikami krajowymi i zagranicznymi.',
      ],
      foto: '9',
      fotoAlt: 'Czerwona ciężarówka z długim, niskim zestawem przy trawniku',
    },
    filary: {
      nadtytul: 'Na czym się opieramy',
      tytul: ['Doświadczenie,', 'własna flota', 'i stały kontakt.'] as Trzy,
      tekst: 'Sześć rzeczy, które są w każdym naszym przewozie.',
      rzedy: [
        { ikona: 'kalendarz', tytul: 'Doświadczenie', opis: 'Jeździmy od 2007 roku i wiemy, że Twój przewóz będzie inny niż poprzednie. Dlatego dostanie osobny plan.' },
        { ikona: 'naczepa', tytul: 'Własna flota', opis: 'Od lat inwestujemy we własne naczepy, od firanek po tiefbetty i Kesselbrücke.' },
        { ikona: 'kierownica', tytul: 'Kierowcy od gabarytów', opis: 'Znają ładunki ponadnormatywne, bo wożą je na co dzień.' },
        { ikona: 'dokument', tytul: 'Formalności po naszej stronie', opis: 'Zezwolenia, objazd trasy, eskortę policji i ekspertyzy mostów załatwiamy bez Twojego udziału.' },
        { ikona: 'rozmowa', tytul: 'Stały kontakt', opis: 'Jeden opiekun zlecenia. Wiesz, co się dzieje, od załadunku po rozładunek.' },
        { ikona: 'swiat', tytul: 'Sieć partnerów', opis: 'Dzięki niej jeździmy po całej Europie.' },
      ] as Rzad[],
    },
    formalnosci: {
      nadtytul: 'Zezwolenia i piloci',
      tytul: ['Formalności bierzemy', 'na siebie.'] as Dwie,
      tekst: 'Sami ustalamy, jakie zezwolenie pasuje do Twojego ładunku i trasy. Do urzędów chodzimy my, nie Ty.',
      przycisk: 'Zezwolenia i pilotaż',
      lista: [
        { ikona: 'dokument', tytul: 'Wnioski i zezwolenia', opis: 'Składamy komplet wniosków, także w każdym kraju na trasie.' },
        { ikona: 'trasa', tytul: 'Sprawdzenie i objazd trasy', opis: 'Wiadukty, mosty, ronda, zwężenia i naciski osi.' },
        { ikona: 'pilot', tytul: 'Samochody pilotów', opis: 'Jeden albo dwa, zależnie od wymiarów i masy zestawu.' },
        { ikona: 'tarcza', tytul: 'Eskorta policji', opis: 'Przy największych ładunkach.' },
        { ikona: 'most', tytul: 'Ekspertyza mostu', opis: 'Potrzebna, kiedy masa zestawu nie pozwala na zwykły przejazd przez most.' },
      ] as Rzad[],
    },
    kierunki: {
      nadtytul: 'Dokąd jeździmy',
      tytul: ['Polska', 'i cała Europa.'] as Dwie,
      tekst: 'Twoją maszynę przywieziemy też z Anglii, Niemiec, Skandynawii albo ze Wschodu: jeździmy tam regularnie.',
    },
  },

  jakNaglowek: {
    nadtytul: 'Jak pracujemy',
    tytul: ['Od pierwszego telefonu', 'do rozładunku.'] as Dwie,
    foto: '102',
    fotoAlt: 'Łopata wiatraka za zieloną ciężarówką na łuku drogi',
    krokiNadtytul: 'Krok po kroku',
    krokiTytul: ['Sześć kroków', 'po kolei.'] as Dwie,
    przygotujNadtytul: 'Przed rozmową',
  },

  pytaniaNaglowek: {
    nadtytul: 'Pytania i odpowiedzi',
    tytul: ['Odpowiedzi', 'na najczęstsze pytania.'] as Dwie,
    foto: '7',
    fotoAlt: 'Niebieski tramwaj na naczepie za zieloną ciężarówką',
    sekcjaNadtytul: 'Tematy',
    sekcjaTytul: ['Wybierz temat,', 'który Cię interesuje.'] as Dwie,
    zakladki: 'Tematy pytań',
    brak: 'Nie ma tu Twojego pytania? Zadzwoń albo zostaw numer.',
  },

  uslugiStrona: {
    nadtytul: 'Usługi',
    tytul: ['Do każdego ładunku', 'robimy osobny plan.'] as Dwie,
    lead: 'Wybierz rodzaj ładunku i zobacz, jak go przewieziemy.',
    foto: '91',
    fotoAlt: 'Żółte wozidło przegubowe na czerwonej naczepie',
    wszystkie: 'Wszystkie usługi',
    lista: {
      nadtytul: 'Co przewozimy',
      tytul: ['Osiem rodzajów', 'ładunków.'] as Dwie,
    },
    wKazdym: {
      nadtytul: 'W każdym przewozie',
      tytul: ['Sześć rzeczy,', 'które robimy zawsze.'] as Dwie,
      tekst: 'Bez względu na to, czy wieziemy koparkę, jacht czy segment wieży.',
      przycisk: 'Zezwolenia i pilotaż',
      lista: [
        { ikona: 'naczepa', tytul: 'Dobór naczepy', opis: 'Dopasowana do masy, wymiarów i dojazdu do Ciebie.' },
        { ikona: 'trasa', tytul: 'Sprawdzenie trasy', opis: 'Znamy wiadukty, mosty, ronda i zwężenia, zanim ruszymy.' },
        { ikona: 'dokument', tytul: 'Zezwolenia', opis: 'Polskie i zagraniczne, we wszystkich krajach po drodze.' },
        { ikona: 'pilot', tytul: 'Piloci', opis: 'A przy największych ładunkach eskorta policji.' },
        { ikona: 'lancuch', tytul: 'Mocowanie i załadunek', opis: 'Mocujemy ładunek i pomagamy przy załadunku.' },
        { ikona: 'rozmowa', tytul: 'Jeden opiekun', opis: 'Prowadzi zlecenie od początku do końca.' },
      ] as Rzad[],
    },
  },

  ladunekStrona: {
    nadtytul: 'Usługi',
    coTytul: 'Co wozimy',
    jakNadtytul: 'Jak to robimy',
    jakTytul: ['Jak', 'to robimy', 'krok po kroku.'] as Trzy,
    fotoNadtytul: 'Zdjęcia',
    fotoTytul: ['Tak to wygląda', 'w trasie.'] as Dwie,
    pytaniaNadtytul: 'Pytania',
    inneNadtytul: 'Pozostałe ładunki',
    inneTytul: ['Wozimy też', 'inne ładunki.'] as Dwie,
  },

  flotaStrona: {
    nadtytul: 'Flota',
    tytul: ['Szesnaście typów zestawów,', 'od firanki po Kesselbrücke.'] as Dwie,
    lead: 'Ty podajesz masę, wymiary i trasę, a my wybieramy naczepę.',
    foto: '17',
    fotoAlt: 'Ciężka maszyna budowlana na wieloosiowej naczepie za białą ciężarówką',
    sekcjaNadtytul: 'Naczepy',
    sekcjaTytul: ['Pięć grup,', 'jedna dobrana do ładunku.'] as Dwie,
    zakladki: 'Grupy naczep',
    grupy: [
      { id: 'standardowe', nazwa: 'Naczepy standardowe', opis: 'Trzy naczepy pod plandeką i jedna otwarta platforma. Wybieramy je, gdy Twój ładunek jest w normie albo przekracza ją minimalnie.', rodziny: ['firanka', 'mega', 'firanka-poszerzana', 'platforma'], zestawy: [] },
      { id: 'niskopodwozia', nazwa: 'Niskopodwozia', opis: 'Niska naczepa z najazdami, na którą maszyna wjeżdża sama.', rodziny: ['niskopodwozie'], zestawy: ['semi-2', 'nisko-3', 'nisko-4', 'semi-4', 'nisko-5', 'nisko-6'] },
      { id: 'vario', nazwa: 'Naczepy Vario', opis: 'Rozsuwany pokład dla ładunków, które są i ciężkie, i szerokie.', rodziny: ['vario'], zestawy: ['vario-5', 'vario-6'] },
      { id: 'tiefbetty', nazwa: 'Tiefbetty', opis: 'Pokład schodzi nisko między osie, więc wysoki ładunek zyskuje cenne centymetry.', rodziny: ['tiefbett'], zestawy: ['tief-4', 'tief-r', 'tief-w'] },
      { id: 'kesselbrucke', nazwa: 'Kesselbrücke', opis: 'Zbiornik jedzie między belkami naczepy, bardzo nisko nad drogą.', rodziny: ['kesselbrucke'], zestawy: ['kessel'] },
    ] satisfies GrupaFloty[],
    osie: 'Osie',
    uwaga: 'Masz cięższy ładunek? Do 300 t policzymy go osobno.',
    nieWiesz: 'Nie wiesz, która naczepa pasuje? Zostaw numer, dobierzemy ją za Ciebie.',
  },

  zezwoleniaStrona: {
    nazwa: 'Zezwolenia i pilotaż', // tytuł strony w wyszukiwarce i temat prośby o telefon
    nadtytul: 'Zezwolenia i pilotaż',
    tytul: ['Wnioski, trasa i piloci', 'są po naszej stronie.'] as Dwie,
    lead: 'Ty nie składasz żadnych wniosków. Zezwolenie załatwimy pod Twój ładunek i trasę.',
    foto: '20',
    fotoAlt: 'Dwa białe zbiorniki i samochód pilota na poboczu',
    wstepNadtytul: 'Jak to wygląda',
    wstepTytul: 'Komplet wniosków składamy za Ciebie',
    akapity: [
      'Sprawdzamy, jakiego zezwolenia wymaga Twój ładunek i trasa. Wnioski składamy za Ciebie w Polsce i w każdym kraju po drodze.',
      'Na proste zezwolenie czekasz zwykle kilka dni. Przy największych ładunkach potrzeba więcej czasu, więc daj nam znać jak najwcześniej.',
    ],
    foto2: '12',
    foto2Alt: 'Szerokie płyty na rozsuwanej naczepie za czarno-czerwoną ciężarówką',
    sekcjaNadtytul: 'Przepisy w skrócie',
    sekcjaTytul: ['Pięć kategorii zezwoleń', 'i progi dla pilotów.'] as Dwie,
    zakladki: {
      etykieta: 'Tematy',
      kategorie: 'Kategorie zezwoleń',
      piloci: 'Kiedy jedzie pilot',
      co: 'Co załatwiamy',
    },
    pilociUwaga: 'Liczą się wymiary i masa całego zestawu, razem z naczepą.',
    co: [
      { ikona: 'dokument', tytul: 'Wnioski i zezwolenia', opis: 'Polskie i zagraniczne, we wszystkich krajach po drodze.' },
      { ikona: 'trasa', tytul: 'Sprawdzenie i objazd trasy', opis: 'Wiadukty, mosty, ronda, zwężenia i naciski osi.' },
      { ikona: 'pilot', tytul: 'Samochody pilotów', opis: 'Jeden albo dwa, zależnie od wymiarów i masy zestawu.' },
      { ikona: 'tarcza', tytul: 'Eskorta policji', opis: 'Przy największych ładunkach.' },
      { ikona: 'most', tytul: 'Ekspertyza mostu', opis: 'Potrzebna, kiedy masa zestawu nie pozwala na zwykły przejazd przez most.' },
    ] as Rzad[],
  },

  kontaktNaglowek: {
    nadtytul: 'Kontakt',
    tytul: ['Opowiedz nam', 'o swoim ładunku.'] as Dwie,
  },

  stopka: {
    oFirmie: 'O firmie',
    oFirmieTekst: 'Transport Gabarytowy to firma transportowa. Od 2007 roku wozimy ładunki ponadnormatywne w Polsce i w całej Europie.',
    skroty: 'Na skróty',
    uslugi: 'Usługi',
    kontakt: 'Kontakt',
    prawa: 'Strona próbna nr 34.',
  },

  ...PRZEJETE_PL,
};

export type Tresc = typeof PL;
export type { KluczUslugi, Dwie, Trzy, Rzad };
