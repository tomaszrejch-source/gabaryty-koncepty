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
    opis: 'Firma transportowa od ładunków ponadnormatywnych: maszyny, zbiorniki, jachty, domy modułowe i części wiatraków. Zabieramy do 300 t i 6,5 m szerokości. Zostaw numer, oddzwonimy.',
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
      'Jeździmy od 2007 roku',
      'Cała Polska i Europa',
      'Zezwolenia i pilotów załatwiamy sami',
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
    lead: 'Jeździmy po Polsce i po całej Europie. Od 2007 roku.',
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
    numerTekst: 'Podaj numer telefonu. Oddzwonimy, ustalimy wymiary, masę i trasę, a potem bezpłatnie wycenimy przewóz.',
    numerTelefon: 'Wolisz zadzwonić od razu?',
    wszystkiePytania: 'Wszystkie pytania',
    calyOpis: 'Zobacz wszystkie kroki',
    liczbyTytul: 'Firma w liczbach',
  },

  cta: {
    tytul: 'Trzeba przewieźć coś dużego?',
    tekst: 'Podaj numer telefonu. Zadzwonimy i bezpłatnie wycenimy przewóz.',
  },

  wycenaStrona: {
    tytul: 'Wycena transportu',
    lead: 'Napisz, co i dokąd trzeba przewieźć, a przygotujemy bezpłatną wycenę. Jeśli wolisz, zostaw tylko numer telefonu.',
  },

  firmaStrona: {
    nazwa: 'O firmie', // na pasku podzakładek
    tytul: 'O firmie',
    lead: 'Od 2007 roku wozimy ładunki, które nie mieszczą się w zwykłych przepisach.',
    akapity: [
      'Transport Gabarytowy to firma transportowa. Zajmujemy się przewozami ponadnormatywnymi: wozimy to, co jest za duże albo za ciężkie na zwykły transport.',
      'Bierzemy na siebie cały przewóz i wszystko, co się z nim wiąże: zezwolenia, objazd trasy, eskortę policji i ekspertyzy mostów.',
      'Zlecają nam przewozy duże firmy i osoby prywatne. Działamy również razem z przewoźnikami z Polski i z zagranicy.',
    ],
    foto: '83',
    fotoAlt: 'Biało-czerwony autobus na czerwonej niskiej naczepie',
    wartosciTytul: 'Co stoi za naszą pracą',
    wartosci: [
      { ikona: 'kalendarz', tytul: 'Doświadczenie', opis: 'Jeździmy od 2007 roku. Nie ma dwóch takich samych gabarytów, więc każdy przewóz planujemy od zera.' },
      { ikona: 'naczepa', tytul: 'Własna flota', opis: 'Własne naczepy kupujemy od lat: mamy firanki, tiefbetty i Kesselbrücke.' },
      { ikona: 'kierownica', tytul: 'Kierowcy od gabarytów', opis: 'Ładunki wychodzące poza normę to ich codzienna praca.' },
      { ikona: 'dokument', tytul: 'Papiery bierzemy na siebie', opis: 'Załatwiamy zezwolenia, objazd trasy, eskortę policji i ekspertyzy mostów. Klient nie musi odwiedzać żadnego urzędu.' },
      { ikona: 'rozmowa', tytul: 'Stały kontakt', opis: 'Zlecenie prowadzi jedna osoba. Od załadunku do rozładunku masz od niej bieżące informacje.' },
      { ikona: 'swiat', tytul: 'Sieć partnerów', opis: 'To ona pozwala nam jeździć po całej Europie.' },
    ],
    liczbyTytul: 'Firma w liczbach',
    kierunkiTytul: 'Dokąd jeździmy',
  },

  flotaStrona: {
    tytul: 'Flota',
    lead: 'Mamy szesnaście typów zestawów. O tym, który pojedzie, decydują masa, wymiary i trasa.',
    skoki: 'Grupy naczep',
    grupy: [
      { id: 'standardowe', nazwa: 'Naczepy standardowe', opis: 'Trzy rodzaje naczep z plandeką oraz otwarta platforma. Na ładunki w normie i takie, które przekraczają ją nieznacznie.', rodziny: ['firanka', 'mega', 'firanka-poszerzana', 'platforma'], zestawy: [] },
      { id: 'niskopodwozia', nazwa: 'Zestawy z niskopodwoziami', opis: 'Pokład nisko nad drogą i najazdy z tyłu. Maszyna wjeżdża na naczepę sama.', rodziny: ['niskopodwozie'], zestawy: ['semi-2', 'nisko-3', 'nisko-4', 'semi-4', 'nisko-5', 'nisko-6'] },
      { id: 'vario', nazwa: 'Zestawy z naczepami Vario', opis: 'Pokład, który rozsuwa się na szerokość. Pod ładunki ciężkie i szerokie.', rodziny: ['vario'], zestawy: ['vario-5', 'vario-6'] },
      { id: 'tiefbetty', nazwa: 'Zestawy z tiefbettami', opis: 'Część ładunkowa leży nisko między osiami. To naczepa na wysokie ładunki, przy których walczy się o centymetry.', rodziny: ['tiefbett'], zestawy: ['tief-4', 'tief-r', 'tief-w'] },
      { id: 'kesselbrucke', nazwa: 'Kesselbrücke', opis: 'Belki naczepy obejmują zbiornik z boków, a on sam jedzie tuż nad asfaltem.', rodziny: ['kesselbrucke'], zestawy: ['kessel'] },
    ] satisfies GrupaFloty[],
    osie: 'Osie',
    uwaga: 'Dla cięższych ładunków, aż do 300 t, robimy osobną wycenę.',
    nieWiesz: 'Trudno wybrać naczepę? Podaj numer, a my dopasujemy ją do ładunku.',
  },

  uslugiStrona: {
    tytul: 'Usługi',
    lead: 'Każdy ładunek dostaje własny plan, w którym ustalamy naczepę, trasę, zezwolenia i sposób mocowania.',
    ladunkiTytul: 'Co przewozimy',
    wKazdymTytul: 'W każdym przewozie',
    wKazdym: [
      'Naczepa dobrana do masy, wymiarów i dojazdu na miejsce',
      'Trasa sprawdzona pod kątem wiaduktów, mostów, rond i zwężeń',
      'Zezwolenia polskie i zagraniczne, dla każdego kraju na trasie',
      'Samochody pilotujące, a dla największych ładunków także eskorta policji',
      'Mocowanie ładunku i pomoc przy załadunku',
      'Jeden opiekun zlecenia',
    ],
    zezwolenia: { tytul: 'Zezwolenia i pilotaż', tekst: 'Kto składa wnioski, kto sprawdza trasę i kiedy jedzie pilot. Zobacz, jak to wygląda.' },
  },

  zezwoleniaStrona: {
    tytul: 'Zezwolenia i pilotaż',
    lead: 'Wnioski składamy sami, trasę sprawdzamy sami, a pilotów i eskortę policji zamawiamy wtedy, gdy są potrzebni.',
    akapity: [
      'Rodzaj zezwolenia wynika z wymiarów, masy i dróg, którymi pojedzie zestaw. Wszystkie wnioski składamy sami, również w krajach leżących na trasie.',
      'Prostszy przejazd udaje się zwykle załatwić w kilka dni. Przy największych gabarytach trwa to dłużej, więc dobrze jest zgłosić się z wyprzedzeniem.',
    ],
    coTytul: 'Co załatwiamy',
    co: [
      'Wnioski i zezwolenia',
      'Trasa sprawdzona i objechana',
      'Samochody pilotów',
      'Eskortę policji przy największych ładunkach',
      'Ekspertyzę mostu, jeśli zestaw jest zbyt ciężki, by przejechać bez niej',
    ],
    pilociTytul: 'Kiedy jedzie pilot',
    skokKategorie: 'Kategorie zezwoleń',
    pilociUwaga: 'Pod uwagę bierze się wymiary i masę całego zestawu: ciągnika, naczepy i ładunku.',
    foto: '44',
    fotoAlt: 'Samochód pilota jedzie za zestawem ze zbiornikiem na łuku drogi',
  },

  // Strona ładunku w wersji rozwiniętej: pod rzędem usług jest pasek z działami strony.
  ladunekStrona: {
    foto: 'Zdjęcia',
    naczepa: 'Naczepa',
    inne: 'Pozostałe ładunki',
    sekcje: 'Na tej stronie',
    skoki: { co: 'Ładunki', jak: 'Przebieg', naczepy: 'Naczepy', zezwolenia: 'Zezwolenie', wycena: 'Do wyceny', zdjecia: 'Zdjęcia', pytania: 'Pytania' },
    naczepyTytul: 'Na czym to jedzie',
    naczepyOsobno: 'Do tego ładunku naczepę dobieramy za każdym razem osobno. Wszystkie nasze zestawy są opisane na stronie floty.',
    flota: 'Zobacz całą flotę',
    wFlocie: 'Zestawy i ładowności',
    zezwolenieTytul: 'Zezwolenie i pilot',
    zezwolenieWiecej: 'Kategorie zezwoleń i pilotaż',
    wycenaTytul: 'Co podać do wyceny',
    wycenaTekst: 'Im więcej wiemy, tym szybciej podamy cenę. Jeśli czegoś nie znasz, wystarczy sam numer telefonu.',
    wycenaPrzycisk: 'Wyceń ten przewóz',
  },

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
