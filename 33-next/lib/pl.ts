// Treść strony nr 33 po polsku. Fakty pochodzą z transportgabarytowy.pl (te same co na stronach nr 30–32).
// Układ jest wzorowany na bedmet.pl, teksty są napisane od nowa.
// Typ Tresc powstaje z tego pliku, więc wersja angielska musi mieć dokładnie te same pola.
import type { KluczPaska, KluczUslugi } from './strony.ts';
import type { IdZestawu, Rodzina } from './zestawy.ts';
import { PRZEJETE_PL } from './przejete-pl.ts';

type GrupaFloty = {
  id: string; // kotwica na stronie Flota
  nazwa: string;
  opis: string;
  rodziny: Rodzina[];
  zestawy: IdZestawu[]; // pusta lista: naczepy standardowe, bez tabeli zestawów
};

export const PL = {
  lang: 'pl' as 'pl' | 'en',
  nazwa: 'Transport Gabarytowy',
  meta: {
    tytul: 'Transport Gabarytowy: przewozy ponadnormatywne od 2007 roku',
    opis: 'Przewozimy maszyny, zbiorniki, jachty, domy modułowe i części wiatraków. Zestawy do 300 t, zezwolenia i piloci po naszej stronie. Zostaw numer, oddzwonimy.',
  },
  pomin: 'Przejdź do treści',
  doGory: 'Do góry',
  menu: 'Menu',
  menuOtworz: 'Otwórz menu',
  menuZamknij: 'Zamknij menu',
  jezyki: 'Język strony',
  jezyk: { etykieta: 'English version', skrot: 'EN', ten: 'PL', tenEtykieta: 'Wersja polska' },
  zakladki: {
    firma: 'Firma',
    flota: 'Flota',
    uslugi: 'Usługi',
    galeria: 'Galeria',
    wycena: 'Wycena',
    kontakt: 'Kontakt',
  },
  start: 'Start',
  zadzwon: 'Zadzwoń',
  zostawNumer: 'Zostaw numer',
  sciezka: 'Ścieżka strony',
  wiecej: 'Więcej',

  // Pasek pod nagłówkiem: żółta etykieta i fakty o firmie.
  pasek: {
    etykieta: 'W skrócie',
    zatrzymaj: 'Zatrzymaj pasek',
    wznow: 'Uruchom pasek',
    pozycje: [
      'Zestawy do 300 t',
      'Ładunki do 6,5 m szerokości',
      '16 typów zestawów',
      'W trasie od 2007 roku',
      'Polska i cała Europa',
      'Zezwolenia i piloci po naszej stronie',
      'Wycena za darmo',
    ],
  },

  // Rząd rysunków pod paskiem. Pierwszy wiersz nazwy jest ciemny, drugi szary.
  pasekUslug: {
    etykieta: 'Co przewozimy',
    nazwy: {
      budowlane: ['Maszyny', 'budowlane'],
      rolnicze: ['Maszyny', 'rolnicze'],
      zbiorniki: ['Zbiorniki', 'i silosy'],
      wiatraki: ['Elementy', 'wiatraków'],
      jachty: ['Jachty', 'i łodzie'],
      domy: ['Domy', 'modułowe'],
      fabryki: ['Relokacja', 'fabryk'],
      lesne: ['Maszyny', 'leśne'],
      zezwolenia: ['Zezwolenia', 'i pilotaż'],
    } satisfies Record<KluczPaska, [string, string]>,
  },

  home: {
    h1: 'Przewozy ponadnormatywne',
    lead: 'W Polsce i w całej Europie, od 2007 roku.',
    pokaz: 'Zdjęcie',
    poprzednie: 'Poprzednie zdjęcie',
    nastepne: 'Następne zdjęcie',
    zdjecia: [
      { plik: '44', alt: 'Samochód pilota jedzie za zestawem ze zbiornikiem na łuku drogi', punkt: '60% 50%' },
      { plik: '14', alt: 'Długa łopata wiatraka przejeżdża między kamiennymi domami', punkt: '50% 60%' },
      { plik: '4', alt: 'Parowóz na niskiej naczepie za zielono-niebieską ciężarówką', punkt: '55% 55%' },
      { plik: '51', alt: 'Żółta koparka na niskiej naczepie za zieloną ciężarówką', punkt: '50% 60%' },
      { plik: '67', alt: 'Biało-granatowa motorówka na czerwonej naczepie', punkt: '50% 45%' },
    ],
    // Cztery kolorowe zakładki nad ciemnym polem.
    zakladki: {
      etykieta: 'Najważniejsze rzeczy',
      wozimy: 'Co wozimy',
      jak: 'Jak pracujemy',
      numer: 'Szybki kontakt',
      pytania: 'Pytania',
    },
    numerTytul: 'Zadzwonimy do Ciebie',
    numerTekst: 'Zostaw numer. Oddzwonimy, zapytamy o wymiary, masę i trasę i policzymy przewóz za darmo.',
    numerTelefon: 'Wolisz zadzwonić od razu?',
    wszystkiePytania: 'Wszystkie pytania',
    calyOpis: 'Zobacz wszystkie kroki',
    liczbyTytul: 'Firma w liczbach',
  },

  cta: {
    tytul: 'Masz coś dużego do przewiezienia?',
    tekst: 'Zostaw numer. Oddzwonimy i policzymy przewóz za darmo.',
  },

  wycenaStrona: {
    tytul: 'Wycena transportu',
    lead: 'Opisz ładunek i trasę, a policzymy przewóz za darmo. Wystarczy sam numer telefonu.',
  },

  firmaStrona: {
    nazwa: 'O firmie', // na pasku podzakładek
    tytul: 'O firmie',
    lead: 'Od 2007 roku wozimy ładunki, które nie mieszczą się w zwykłych przepisach.',
    akapity: [
      'Transport Gabarytowy to firma transportowa. Naszą specjalnością są przewozy ponadnormatywne, czyli ładunki większe albo cięższe, niż pozwalają zwykłe przepisy.',
      'Przewóz planujemy od początku do końca, razem z formalnościami: zezwoleniami, objazdem trasy, eskortą policji i ekspertyzami mostów.',
      'Pracują z nami duże firmy i klienci indywidualni. Współpracujemy też z przewoźnikami krajowymi i zagranicznymi.',
    ],
    foto: '83',
    fotoAlt: 'Biało-czerwony autobus na czerwonej niskiej naczepie',
    wartosciTytul: 'Na czym się opieramy',
    wartosci: [
      { ikona: 'kalendarz', tytul: 'Doświadczenie', opis: 'Od 2007 roku. Każdy taki przewóz jest inny, dlatego do każdego robimy osobny plan.' },
      { ikona: 'naczepa', tytul: 'Własna flota', opis: 'Od lat inwestujemy we własne naczepy, od firanek po tiefbetty i Kesselbrücke.' },
      { ikona: 'kierownica', tytul: 'Kierowcy od gabarytów', opis: 'Specjalizują się w ładunkach, które nie mieszczą się w normie.' },
      { ikona: 'dokument', tytul: 'Formalności po naszej stronie', opis: 'Zezwolenia, objazd trasy, eskorta policji i ekspertyzy mostów. Ty nie chodzisz do żadnego urzędu.' },
      { ikona: 'rozmowa', tytul: 'Stały kontakt', opis: 'Jeden opiekun zlecenia. Wiesz, co się dzieje, od załadunku po rozładunek.' },
      { ikona: 'swiat', tytul: 'Sieć partnerów', opis: 'Dzięki niej jeździmy po całej Europie.' },
    ],
    liczbyTytul: 'Firma w liczbach',
    kierunkiTytul: 'Dokąd jeździmy',
  },

  flotaStrona: {
    tytul: 'Flota',
    lead: 'Szesnaście typów zestawów. Naczepę dobieramy do masy, wymiarów i trasy.',
    skoki: 'Grupy naczep',
    grupy: [
      { id: 'standardowe', nazwa: 'Naczepy standardowe', opis: 'Trzy naczepy z plandeką i otwarta platforma. Gdy ładunek mieści się w normie albo wystaje tylko trochę.', rodziny: ['firanka', 'mega', 'firanka-poszerzana', 'platforma'], zestawy: [] },
      { id: 'niskopodwozia', nazwa: 'Zestawy z niskopodwoziami', opis: 'Niski pokład i najazdy. Maszyna wjeżdża o własnych siłach.', rodziny: ['niskopodwozie'], zestawy: ['semi-2', 'nisko-3', 'nisko-4', 'semi-4', 'nisko-5', 'nisko-6'] },
      { id: 'vario', nazwa: 'Zestawy z naczepami Vario', opis: 'Szeroki, rozsuwany pokład do ciężkich i szerokich ładunków.', rodziny: ['vario'], zestawy: ['vario-5', 'vario-6'] },
      { id: 'tiefbetty', nazwa: 'Zestawy z tiefbettami', opis: 'Pokład obniżony między osiami. Na wysokie ładunki, gdy liczy się każdy centymetr.', rodziny: ['tiefbett'], zestawy: ['tief-4', 'tief-r', 'tief-w'] },
      { id: 'kesselbrucke', nazwa: 'Kesselbrücke', opis: 'Zbiornik leży między belkami naczepy, tuż nad drogą.', rodziny: ['kesselbrucke'], zestawy: ['kessel'] },
    ] satisfies GrupaFloty[],
    osie: 'Osie',
    uwaga: 'Cięższe ładunki, do 300 t, liczymy osobno.',
    nieWiesz: 'Nie wiesz, która naczepa pasuje? Zostaw numer, dobierzemy ją za Ciebie.',
  },

  uslugiStrona: {
    tytul: 'Usługi',
    lead: 'Do każdego ładunku robimy osobny plan: naczepa, trasa, zezwolenia i sposób mocowania.',
    ladunkiTytul: 'Co przewozimy',
    wKazdymTytul: 'W każdym przewozie',
    wKazdym: [
      'Dobór naczepy do masy, wymiarów i dojazdu',
      'Sprawdzenie trasy: wiadukty, mosty, ronda i zwężenia',
      'Zezwolenia w Polsce i w każdym kraju na trasie',
      'Piloci, a przy największych ładunkach eskorta policji',
      'Mocowanie ładunku i pomoc przy załadunku',
      'Jeden opiekun zlecenia',
    ],
    zezwolenia: { tytul: 'Zezwolenia i pilotaż', tekst: 'Wnioski, trasa, piloci i eskorta. Zobacz, jak to wygląda.' },
  },

  zezwoleniaStrona: {
    tytul: 'Zezwolenia i pilotaż',
    lead: 'Wnioski, trasa, piloci i eskorta policji są po naszej stronie.',
    akapity: [
      'Zezwolenie dobieramy do wymiarów, masy i dróg na trasie. Składamy komplet wniosków, także w każdym kraju, przez który jedzie zestaw.',
      'Przy prostszych przejazdach to zwykle kilka dni. Największe gabaryty wymagają więcej czasu, dlatego warto odezwać się wcześniej.',
    ],
    coTytul: 'Co załatwiamy',
    co: [
      'Wnioski i zezwolenia',
      'Sprawdzenie i objazd trasy',
      'Samochody pilotów',
      'Eskortę policji przy największych ładunkach',
      'Ekspertyzę mostu, gdy zestaw jest za ciężki na zwykły przejazd',
    ],
    pilociTytul: 'Kiedy jedzie pilot',
    pilociUwaga: 'Liczą się wymiary i masa całego zestawu, razem z naczepą.',
    foto: '44',
    fotoAlt: 'Samochód pilota jedzie za zestawem ze zbiornikiem na łuku drogi',
  },

  ladunekStrona: { foto: 'Zdjęcia', naczepa: 'Naczepa', inne: 'Pozostałe ładunki' },

  galeriaStrona: {
    tytul: 'Galeria',
    lead: 'Zdjęcia z naszych przewozów. Wybierz rodzaj ładunku albo obejrzyj wszystkie.',
    filtry: 'Rodzaj ładunku',
    wszystkie: 'Wszystkie',
    powieksz: 'Powiększ zdjęcie',
    poprzednie: 'Poprzednie zdjęcie',
    nastepne: 'Następne zdjęcie',
    zamknij: 'Zamknij',
    licznik: '{nr} z {ile}',
    doStrony: 'Zobacz stronę ładunku',
  },

  stopka: {
    dane: 'Przewozy ponadnormatywne. W trasie od 2007 roku.',
    kontakt: 'Kontakt',
    nawFirma: 'Stopka: firma',
    nawUslugi: 'Stopka: usługi',
    prawa: 'Strona próbna nr 33.',
  },

  ...PRZEJETE_PL,
};

export type Tresc = typeof PL;
export type { KluczUslugi };
