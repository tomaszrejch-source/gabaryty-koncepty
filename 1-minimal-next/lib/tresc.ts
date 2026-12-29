// Treść strony w dwóch językach. Oba słowniki mają tę samą strukturę.
// Liczby, numery i nazwy plików zdjęć są wspólne; zdjęcia leżą w ../img/ (repo) albo w img/ (artefakt).

export type Zakladka = 'uslugi' | 'realizacje' | 'tabor' | 'zezwolenia' | 'pytania';
export const ZAKLADKI: Zakladka[] = ['uslugi', 'realizacje', 'tabor', 'zezwolenia', 'pytania'];

export type Ikona = 'kalendarz' | 'ciezarowka' | 'osoba' | 'dokumenty' | 'kontakt' | 'siec';

export type Tresc = {
  lang: 'pl' | 'en';
  tytulStrony: string;
  opisStrony: string;
  logo: string;
  telefon: string;
  email: string;
  nawZakladki: string;
  nawJezyk: string;
  zakladki: Record<Zakladka, string>;
  hero: {
    h1: [string, string];
    lead: string;
    przyciskUslugi: string;
    przyciskWycena: string;
    liczby: [string, string][];
    zdjeciaWTle: string;
    zdjecie: string;
  };
  uslugi: {
    tytul: string;
    sub: string;
    zapytaj: string;
    kafle: { tytul: string; opis: string; plik: string; alt: string }[];
    kierunkiTytul: string;
    kierunki: string[];
    dlaczegoTytul: string;
    dlaczegoSub: string;
    wartosci: { ikona: Ikona; tytul: string; opis: string }[];
    krokiTytul: string;
    krokiSub: string;
    kroki: { tytul: string; opis: string }[];
  };
  realizacje: {
    tytul: string;
    sub: string;
    zdjecia: { plik: string; alt: string; podpis: string }[];
  };
  tabor: {
    tytul: string;
    sub: string;
    karty: { plik: string; alt: string; tytul: string; dane: [string, string][] }[];
    podtytulCaly: string;
    tabelaOpis: string;
    tabelaNaglowki: string[];
    zestawy: string[][];
    podtytulStd: string;
    std: [string, string][];
  };
  zezwolenia: {
    tytul: string;
    sub: string;
    granice: [string, string][];
    punkty: string[];
    uwaga1: string;
    linkTekst: string;
    uwaga2: string;
    plik: string;
    alt: string;
  };
  pytania: {
    tytul: string;
    sub: string;
    pozycje: { pytanie: string; odpowiedz: string }[];
  };
  wycena: {
    tytul: string;
    sub: string;
    pasmoAlt: string;
    dalejTytul: string;
    dalej: [string, string][];
    dalejPytanie: string;
  };
  form: {
    aria: string;
    pulapka: string;
    czescLadunek: string;
    rodzajEtykieta: string;
    rodzaje: string[];
    opis: string;
    opisPodp: string;
    dlugosc: string;
    dlugoscPodp: string;
    szerokosc: string;
    szerokoscPodp: string;
    wysokosc: string;
    wysokoscPodp: string;
    masa: string;
    masaPodp: string;
    czescTrasa: string;
    skad: string;
    dokad: string;
    miejscePodp: string;
    termin: string;
    terminPodp: string;
    czescKontakt: string;
    telefon: string;
    telefonPodp: string;
    email: string;
    emailPodp: string;
    imie: string;
    uwagi: string;
    uwagiPodp: string;
    wyslij: string;
    wysylam: string;
    drobne: string;
  };
  oddzwon: {
    tekst: string;
    opis: string;
    etykieta: string;
    przycisk: string;
    aria: string;
  };
  sukces: { tytul: string; tekst: string; tekstKoniec: string; jeszcze: string };
  blad: { tekst: string; mail: string; albo: string };
  pasek: { zadzwon: string; wycena: string };
  stopka: {
    haslo: string;
    nawStopka: string;
    strona: string;
    kontakt: string;
    wycena: string;
    wersje: string;
    wersjaPl: string;
    wersjaEn: string;
  };
};

export const PL: Tresc = {
  lang: 'pl',
  tytulStrony: 'Transport Gabarytowy – transport ponadgabarytowy w Polsce i w Europie',
  opisStrony:
    'Transport ponadgabarytowy i nienormatywny w Polsce i w Europie. Działamy od 2007 roku. Darmowa wycena.',
  logo: 'Transport Gabarytowy',
  telefon: '+48 781 654 698',
  email: 'biuro@transportgabarytowy.pl',
  nawZakladki: 'Zakładki strony',
  nawJezyk: 'Wersja językowa',
  zakladki: {
    uslugi: 'Usługi',
    realizacje: 'Realizacje',
    tabor: 'Tabor',
    zezwolenia: 'Zezwolenia',
    pytania: 'Pytania',
  },
  hero: {
    h1: ['Ponadgabarytowe?', 'Przewieziemy.'],
    lead:
      'Transport ładunków ponadgabarytowych i nienormatywnych w Polsce i w całej Europie. Działamy od 2007 roku.',
    przyciskUslugi: 'Co przewozimy',
    przyciskWycena: 'Darmowa wycena',
    liczby: [
      ['ładowność zestawu', '300 t'],
      ['szerokość ładunku', '6,5 m'],
      ['typów zestawów', '16'],
      ['na rynku od', '2007'],
    ],
    zdjeciaWTle: 'Zdjęcia w tle',
    zdjecie: 'Zdjęcie',
  },
  uslugi: {
    tytul: 'Co przewozimy',
    sub: 'Od koparki po łopatę wiatraka. Każdy przewóz planujemy od zapytania do dostawy.',
    zapytaj: 'Zapytaj o ten transport',
    kafle: [
      { tytul: 'Maszyny rolnicze', opis: 'Kombajny, ciągniki, siewniki, opryskiwacze – bezpiecznie i na czas.', plik: '49', alt: 'Żółta maszyna rolnicza na czerwonej naczepie' },
      { tytul: 'Maszyny leśne', opis: 'Harwestery, forwardery i rębaki na niskopodwoziach.', plik: '37', alt: 'Zielony ciągnik gąsienicowy na naczepie' },
      { tytul: 'Elementy wiatraków', opis: 'Łopaty, segmenty wież i części elektrowni wiatrowych.', plik: '14', alt: 'Łopata wiatraka na naczepie przy domu' },
      { tytul: 'Zbiorniki i silosy', opis: 'Zbiorniki, cysterny i silosy o dużych średnicach.', plik: '76', alt: 'Biały zbiornik na naczepie' },
      { tytul: 'Jachty i łodzie', opis: 'Ostrożny przewóz jednostek pływających w kraju i z zagranicy.', plik: '67', alt: 'Łódź motorowa na naczepie' },
      { tytul: 'Domy modułowe', opis: 'Domki, kontenery i obiekty o nietypowej szerokości.', plik: '42', alt: 'Biały dom na niskopodwoziu' },
      { tytul: 'Relokacja fabryk', opis: 'Linie produkcyjne i maszyny przemysłowe – od demontażu po ustawienie.', plik: '15', alt: 'Duży transformator na naczepie modułowej' },
      { tytul: 'Maszyny budowlane', opis: 'Koparki, ładowarki, spycharki, kruszarki, żurawie, wiertnice i maszyny drogowe.', plik: '81', alt: 'Koparka na niskopodwoziu' },
    ],
    kierunkiTytul: 'Kierunki przewozów',
    kierunki: ['Polska', 'Niemcy', 'Anglia', 'Skandynawia', 'Wschód', 'Cała Europa'],
    dlaczegoTytul: 'Dlaczego my',
    dlaczegoSub: 'Przewozimy ładunki, których nie da się zapakować na zwykłą naczepę.',
    wartosci: [
      { ikona: 'kalendarz', tytul: 'Doświadczenie', opis: 'Od 2007 roku. Każdy transport nienormatywny jest inny – podchodzimy do niego indywidualnie i kompleksowo.' },
      { ikona: 'ciezarowka', tytul: 'Specjalistyczny tabor', opis: 'Od lat inwestujemy we własną flotę – od niskopodwozi po zestawy modułowe 300 t.' },
      { ikona: 'osoba', tytul: 'Wykwalifikowana kadra', opis: 'Doświadczeni kierowcy specjalizujący się w przewozie ładunków niestandardowych.' },
      { ikona: 'dokumenty', tytul: 'Formalności po naszej stronie', opis: 'Zezwolenia, objazd trasy, eskorta policji, ekspertyzy mostowe – załatwiamy wszystko.' },
      { ikona: 'kontakt', tytul: 'Stały kontakt', opis: 'Jeden opiekun zlecenia i informacja na każdym etapie – od załadunku po rozładunek.' },
      { ikona: 'siec', tytul: 'Sieć kontaktów', opis: 'Kilkanaście lat w branży i sieć partnerów, dzięki której działamy szybko w całej Europie.' },
    ],
    krokiTytul: 'Od zapytania do dostawy',
    krokiSub: 'Cztery etapy od pierwszej rozmowy do rozładunku.',
    kroki: [
      { tytul: 'Zapytanie', opis: 'Wystarczy telefon albo formularz – wymiary, waga i trasa. Możesz zostawić sam numer, oddzwonimy.' },
      { tytul: 'Darmowa wycena', opis: 'Dobieramy naczepę, planujemy przejazd i podajemy konkretną cenę – bez opłat.' },
      { tytul: 'Zezwolenia i eskorta', opis: 'Załatwiamy zezwolenia, objazd trasy, eskortę policji i ekspertyzy mostowe.' },
      { tytul: 'Załadunek i dostawa', opis: 'Organizujemy załadunek, przewóz i rozładunek – terminowo i bezpiecznie.' },
    ],
  },
  realizacje: {
    tytul: 'Realizacje',
    sub: 'Zdjęcia z naszych przewozów. Każdy ładunek wymaga innego zestawu i innego zezwolenia.',
    zdjecia: [
      { plik: '3', alt: 'Łopata wiatraka na naczepie', podpis: 'Łopata wiatraka na naczepie' },
      { plik: '6', alt: 'Biały zbiornik na naczepie', podpis: 'Biały zbiornik na naczepie' },
      { plik: '20', alt: 'Zbiornik z pojazdem eskorty', podpis: 'Zbiornik z pojazdem eskorty' },
      { plik: '35', alt: 'Duży zbiornik na naczepie nocą', podpis: 'Zbiornik na naczepie nocą' },
      { plik: '57', alt: 'Żółty dźwig na niskopodwoziu', podpis: 'Dźwig na niskopodwoziu' },
      { plik: '63', alt: 'Zielony kombajn na niskopodwoziu', podpis: 'Kombajn na niskopodwoziu' },
      { plik: '71', alt: 'Jacht na naczepie', podpis: 'Jacht na naczepie' },
      { plik: '90', alt: 'Długa konstrukcja stalowa na naczepie', podpis: 'Konstrukcja stalowa na naczepie' },
      { plik: '91', alt: 'Wywrotka na niskopodwoziu', podpis: 'Wywrotka na niskopodwoziu' },
    ],
  },
  tabor: {
    tytul: 'Naczepa do każdego ładunku',
    sub: 'Od niskopodwozi po zestawy modułowe 300 t. Naczepę dobieramy do masy, wymiarów i trasy.',
    karty: [
      { plik: '59', alt: 'Dwa ciągniki na niskopodwoziu', tytul: 'Ciągnik rolniczy', dane: [['Naczepa', 'niskopodwozie 3–4 osie'], ['Ładowność', 'do 45 t'], ['Szerokość', 'do 3,0 m']] },
      { plik: '69', alt: 'Żółty kombajn na niskopodwoziu', tytul: 'Harwester', dane: [['Naczepa', 'niskopodwozie 4-osiowe'], ['Ładowność', 'do 45 t'], ['Szerokość', 'do 3,0 m']] },
      { plik: '80', alt: 'Zbiornik na niskopodwoziu', tytul: 'Zbiornik', dane: [['Naczepa', 'Tiefbett / Kesselbrücke'], ['Ładowność', 'do 100 t'], ['Szerokość', 'do 4,8 m']] },
      { plik: '89', alt: 'Duży niebieski element na niskopodwoziu modułowym', tytul: 'Twój ładunek?', dane: [['Naczepa', 'dobierzemy za Ciebie'], ['Ładowność', 'do 300 t'], ['Zasięg', 'cała Europa']] },
    ],
    podtytulCaly: 'Cały tabor',
    tabelaOpis: 'Zestawy transportowe: ładowność, szerokość i wysokość pokładu',
    tabelaNaglowki: ['Zestaw', 'Ładowność', 'Szerokość', 'Wysokość pokładu'],
    zestawy: [
      ['Semi-trailer 2-osiowy', '25 t', '2,75–3,40 m', '0,9 m'],
      ['Niskopodwozie 3-osiowe', '32 t', '2,5 m', '1,05–1,25 m'],
      ['Niskopodwozie 4-osiowe', '45 t', '2,5–3,0 m', '0,9 m'],
      ['Semi 4-osiowa, wysoki pokład', '48 t', '2,5 m', '1,35 m'],
      ['Tiefbett 4-osiowy', '48 t', '2,75–3,75 m', '1,0 m'],
      ['Tiefbett rozsuwany', '48 t', '2,85–3,84 m', '0,9 m'],
      ['Niskopodwozie 5-osiowe', '60 t', '2,5–3,0 m', '0,9 m'],
      ['Vario 5-osiowe poszerzane', '60 t', '2,75–3,25 m', '1,0 m'],
      ['Niskopodwozie 6-osiowe', '70 t', '3,0 m', '0,94 m'],
      ['Tiefbett z wózkiem', '75 t', '2,75–3,40 m', '1,0 m'],
      ['Vario Max 6-osiowe', '80 t', '2,75–3,20 m', '0,94 m'],
      ['Kesselbrücke', '100 t', '3,0–4,8 m', '0,8–1,4 m'],
      ['Zestaw modułowy 120 t', '120 t', '3,0–4,8 m', '0,8–1,4 m'],
      ['Moduły THP z wózkiem', '160 t', '3,0–3,5 m', '0,8–1,4 m'],
      ['Moduły THP 190 t', '190 t', '3,0–3,5 m', '0,8–1,4 m'],
      ['Zestaw modułowy 300 t', '300 t', '3,0–3,5 m', '0,8–1,4 m'],
    ],
    podtytulStd: 'Standardowy tabor',
    std: [
      ['Firanka / BDE', 'szer. 2,48 m · wys. 2,7 m'],
      ['Mega', 'szer. 2,48 m · wys. 3,0 m'],
      ['Firanka poszerzana', 'szer. 3,0 m · wys. 3,0 m'],
      ['Platforma 13,6 m', 'szer. 2,48 m'],
      ['Cysterna', 'szer. 2,48 m · wys. 2,7 m'],
      ['Silos', 'szer. 2,48 m · wys. 2,7 m'],
      ['Wywrotka', 'materiały sypkie'],
    ],
  },
  zezwolenia: {
    tytul: 'Zezwolenia załatwiamy za Ciebie',
    sub: 'Ładunek jest ponadgabarytowy, gdy przekracza którykolwiek z tych parametrów.',
    granice: [
      ['Długość zestawu: ciągnik z naczepą', '16,5 m'],
      ['Wysokość', '4 m'],
      ['Szerokość', '2,55 m'],
      ['Masa całkowita', '40 t'],
    ],
    punkty: [
      'Zezwolenia kategorii I–VII',
      'Objazd i analiza trasy',
      'Pilotowanie i eskorta',
      'Załadunek i zabezpieczenie ładunku',
      'Polska i cała Europa',
    ],
    uwaga1:
      'W Polsce zestaw ciągnika z naczepą może mieć 16,5 m długości, a pojazd z przyczepą 18,75 m. Przed przejazdem weryfikujemy trasę: wiadukty, mosty, ronda, zwężenia i ograniczenia nacisku osi. Gdy przepisy tego wymagają, zapewniamy pilotaż, a przy największych gabarytach – eskortę policji.',
    linkTekst: 'Podaj wymiary w formularzu',
    uwaga2: ', a sprawdzimy, czy ładunek wymaga zezwolenia.',
    plik: '44',
    alt: 'Samochód eskorty obok ciężarówki z długim ładunkiem',
  },
  pytania: {
    tytul: 'Najczęstsze pytania',
    sub: 'Krótkie odpowiedzi. Po cenę napisz albo zadzwoń.',
    pozycje: [
      { pytanie: 'Kiedy ładunek jest ponadgabarytowy?', odpowiedz: 'Gdy przekracza którykolwiek z parametrów: długość 16,5 m (ciągnik z naczepą), szerokość 2,55 m, wysokość 4 m lub masę całkowitą 40 t. Wtedy potrzebna jest specjalna naczepa i zezwolenia – i tym właśnie się zajmujemy.' },
      { pytanie: 'Co przewozicie?', odpowiedz: 'Maszyny budowlane, rolnicze, leśne, produkcyjne i przemysłowe, pojazdy cięższe niż dopuszczalne normy, jachty i łodzie, elementy elektrowni wiatrowych, zbiorniki oraz wyposażenie całych fabryk.' },
      { pytanie: 'Czy załatwiacie zezwolenia i formalności?', odpowiedz: 'Tak. Planujemy przewóz od początku do końca, razem z zezwoleniami, objazdem trasy, eskortą policji i ekspertyzami mostowymi.' },
      { pytanie: 'Czy przewozicie maszyny z zagranicy?', odpowiedz: 'Tak – regularnie z Anglii, Niemiec, Skandynawii i ze Wschodu, a dzięki sieci partnerów działamy w całej Europie.' },
      { pytanie: 'Ile kosztuje wycena?', odpowiedz: 'Nic. Wypełnij formularz albo zadzwoń – podamy wstępną wycenę zlecenia.' },
      { pytanie: 'Czy pracujecie z klientami indywidualnymi?', odpowiedz: 'Tak. Współpracują z nami zarówno duże firmy, jak i klienci indywidualni.' },
    ],
  },
  wycena: {
    tytul: 'Wycena transportu i kontakt',
    sub: 'Zaczynamy od wymiarów i masy ładunku oraz adresów załadunku i rozładunku. Wystarczy sam numer telefonu.',
    pasmoAlt: 'Czerwony ciągnik z długą łopatą wiatraka przy polu',
    dalejTytul: 'Co dalej?',
    dalej: [
      ['Oddzwaniamy', 'Dopytamy o ładunek i trasę.'],
      ['Dobieramy zestaw', 'Naczepa, zezwolenia, eskorta i trasa przejazdu.'],
      ['Podajemy cenę', 'Konkretna wycena, bez opłat.'],
    ],
    dalejPytanie: 'Wolisz od razu porozmawiać?',
  },
  form: {
    aria: 'Formularz darmowej wyceny',
    pulapka: 'Nie wypełniaj',
    czescLadunek: '1. Ładunek',
    rodzajEtykieta: 'Rodzaj ładunku',
    rodzaje: ['Maszyna budowlana', 'Maszyna rolnicza', 'Maszyna leśna', 'Element wiatraka', 'Zbiornik lub silos', 'Konstrukcja stalowa', 'Dom modułowy', 'Jacht lub łódź', 'Inny ładunek'],
    opis: 'Co przewozimy',
    opisPodp: 'np. koparka 30 t',
    dlugosc: 'Długość (m)',
    dlugoscPodp: '16,5',
    szerokosc: 'Szerokość (m)',
    szerokoscPodp: '2,55',
    wysokosc: 'Wysokość (m)',
    wysokoscPodp: '4',
    masa: 'Masa (t)',
    masaPodp: '40',
    czescTrasa: '2. Trasa',
    skad: 'Skąd',
    dokad: 'Dokąd',
    miejscePodp: 'miasto, kraj',
    termin: 'Termin załadunku',
    terminPodp: 'np. połowa stycznia',
    czescKontakt: '3. Kontakt',
    telefon: 'Telefon',
    telefonPodp: '600 100 200',
    email: 'E-mail',
    emailPodp: 'nazwa@firma.pl',
    imie: 'Imię i nazwisko albo firma',
    uwagi: 'Uwagi',
    uwagiPodp: 'Wszystko, co warto wiedzieć: warunki załadunku, dostęp do placu. Zdjęcia możesz wysłać mailem.',
    wyslij: 'Wyślij zapytanie',
    wysylam: 'Wysyłam…',
    drobne: 'Wystarczy sam numer telefonu, resztę ustalimy w rozmowie. Wycena jest bezpłatna.',
  },
  oddzwon: {
    tekst: 'Wolisz rozmowę? Zostaw numer, oddzwonimy.',
    opis: 'Prośba o oddzwonienie',
    etykieta: 'Twój numer telefonu',
    przycisk: 'Oddzwońcie',
    aria: 'Zostaw numer, oddzwonimy',
  },
  sukces: {
    tytul: 'Dziękujemy!',
    tekst: 'Oddzwonimy na numer',
    tekstKoniec: 'z wyceną.',
    jeszcze: 'Wyślij kolejne zapytanie',
  },
  blad: { tekst: 'Nie udało się wysłać.', mail: 'Wyślij e-mailem', albo: 'albo zadzwoń:' },
  pasek: { zadzwon: 'Zadzwoń', wycena: 'Darmowa wycena' },
  stopka: {
    haslo: 'Mamy moc do bycia najlepszymi.',
    nawStopka: 'Zakładki w stopce',
    strona: 'Strona',
    kontakt: 'Kontakt',
    wycena: 'Darmowa wycena',
    wersje: 'Wersje',
    wersjaPl: 'Wersja polska',
    wersjaEn: 'Wersja angielska',
  },
};

export const EN: Tresc = {
  lang: 'en',
  tytulStrony: 'Transport Gabarytowy – oversize transport in Poland and Europe',
  opisStrony:
    'Oversize and non-standard transport in Poland and across Europe. Operating since 2007. Free quote.',
  logo: 'Transport Gabarytowy',
  telefon: '+48 781 654 698',
  email: 'biuro@transportgabarytowy.pl',
  nawZakladki: 'Page sections',
  nawJezyk: 'Language',
  zakladki: {
    uslugi: 'Services',
    realizacje: 'Our moves',
    tabor: 'Fleet',
    zezwolenia: 'Permits',
    pytania: 'Questions',
  },
  hero: {
    h1: ['Oversize?', 'We’ll move it.'],
    lead:
      'Transport of oversize and non-standard loads across Poland and throughout Europe. Operating since 2007.',
    przyciskUslugi: 'What we move',
    przyciskWycena: 'Free quote',
    liczby: [
      ['load capacity of a set', '300 t'],
      ['load width', '6.5 m'],
      ['types of sets', '16'],
      ['in business since', '2007'],
    ],
    zdjeciaWTle: 'Background photos',
    zdjecie: 'Photo',
  },
  uslugi: {
    tytul: 'What we move',
    sub: 'From an excavator to a wind turbine blade. We plan each move from the first enquiry to delivery.',
    zapytaj: 'Ask about this transport',
    kafle: [
      { tytul: 'Agricultural machines', opis: 'Combines, tractors, seeders and sprayers – safely and on time.', plik: '49', alt: 'Yellow agricultural machine on a red trailer' },
      { tytul: 'Forestry machines', opis: 'Harvesters, forwarders and chippers on low-loaders.', plik: '37', alt: 'Green tracked tractor on a trailer' },
      { tytul: 'Wind turbine parts', opis: 'Blades, tower sections and parts of wind power plants.', plik: '14', alt: 'Wind turbine blade on a trailer by a house' },
      { tytul: 'Tanks and silos', opis: 'Tanks, tankers and silos with large diameters.', plik: '76', alt: 'White tank on a trailer' },
      { tytul: 'Yachts and boats', opis: 'Careful transport of boats within Poland and from abroad.', plik: '67', alt: 'Motorboat on a trailer' },
      { tytul: 'Modular houses', opis: 'Houses, containers and objects of non-standard width.', plik: '42', alt: 'White house on a low-loader' },
      { tytul: 'Factory relocation', opis: 'Production lines and industrial machines – from dismantling to installation.', plik: '15', alt: 'Large transformer on a modular trailer' },
      { tytul: 'Construction machines', opis: 'Excavators, loaders, bulldozers, crushers, cranes, drilling rigs and road machines.', plik: '81', alt: 'Excavator on a low-loader' },
    ],
    kierunkiTytul: 'Routes we run',
    kierunki: ['Poland', 'Germany', 'England', 'Scandinavia', 'Eastern Europe', 'All of Europe'],
    dlaczegoTytul: 'Why us',
    dlaczegoSub: 'We move loads that don’t fit on a regular trailer.',
    wartosci: [
      { ikona: 'kalendarz', tytul: 'Experience', opis: 'Since 2007. Every non-standard transport is different, so we approach each one individually and end to end.' },
      { ikona: 'ciezarowka', tytul: 'Specialised fleet', opis: 'For years we have invested in our own fleet, from low-loaders to 300 t modular sets.' },
      { ikona: 'osoba', tytul: 'Skilled crew', opis: 'Experienced drivers who specialise in non-standard loads.' },
      { ikona: 'dokumenty', tytul: 'Paperwork on our side', opis: 'Permits, route surveys, police escort, bridge assessments – we arrange it all.' },
      { ikona: 'kontakt', tytul: 'Steady contact', opis: 'One account manager and updates at every stage, from loading to unloading.' },
      { ikona: 'siec', tytul: 'Network of contacts', opis: 'Over a decade in the industry and a partner network that lets us act quickly across Europe.' },
    ],
    krokiTytul: 'From enquiry to delivery',
    krokiSub: 'Four steps, from the first call to unloading.',
    kroki: [
      { tytul: 'Enquiry', opis: 'Call or fill in the form: dimensions, weight and route. You can leave just your number and we will call back.' },
      { tytul: 'Free quote', opis: 'We choose the trailer, plan the move and give you a specific price, with no fees.' },
      { tytul: 'Permits and escort', opis: 'We arrange permits, route surveys, police escort and bridge assessments.' },
      { tytul: 'Loading and delivery', opis: 'We organise loading, transport and unloading – on time and safely.' },
    ],
  },
  realizacje: {
    tytul: 'Our moves',
    sub: 'Photos from our moves. Every load needs a different set of trailers and a different permit.',
    zdjecia: [
      { plik: '3', alt: 'Wind turbine blade on a trailer', podpis: 'Wind turbine blade on a trailer' },
      { plik: '6', alt: 'White tank on a trailer', podpis: 'White tank on a trailer' },
      { plik: '20', alt: 'Tank with an escort vehicle', podpis: 'Tank with an escort vehicle' },
      { plik: '35', alt: 'Large tank on a trailer at night', podpis: 'Tank on a trailer at night' },
      { plik: '57', alt: 'Yellow crane on a low-loader', podpis: 'Yellow crane on a low-loader' },
      { plik: '63', alt: 'Green combine harvester on a low-loader', podpis: 'Green combine harvester on a low-loader' },
      { plik: '71', alt: 'Yacht on a trailer', podpis: 'Yacht on a trailer' },
      { plik: '90', alt: 'Long steel structure on a trailer', podpis: 'Steel structure on a trailer' },
      { plik: '91', alt: 'Dump truck on a low-loader', podpis: 'Dump truck on a low-loader' },
    ],
  },
  tabor: {
    tytul: 'A trailer for every load',
    sub: 'From low-loaders to 300 t modular sets. We match the trailer to the weight, dimensions and route.',
    karty: [
      { plik: '59', alt: 'Two tractors on a low-loader', tytul: 'Agricultural tractor', dane: [['Trailer', 'low-loader, 3–4 axles'], ['Capacity', 'up to 45 t'], ['Width', 'up to 3.0 m']] },
      { plik: '69', alt: 'Yellow combine harvester on a low-loader', tytul: 'Harvester', dane: [['Trailer', 'low-loader, 4 axles'], ['Capacity', 'up to 45 t'], ['Width', 'up to 3.0 m']] },
      { plik: '80', alt: 'Tank on a low-loader', tytul: 'Tank', dane: [['Trailer', 'Tiefbett / Kesselbrücke'], ['Capacity', 'up to 100 t'], ['Width', 'up to 4.8 m']] },
      { plik: '89', alt: 'Large blue element on a modular low-loader', tytul: 'Your load?', dane: [['Trailer', 'we will choose one for you'], ['Capacity', 'up to 300 t'], ['Reach', 'all of Europe']] },
    ],
    podtytulCaly: 'Whole fleet',
    tabelaOpis: 'Transport sets: capacity, width and deck height',
    tabelaNaglowki: ['Set', 'Capacity', 'Width', 'Deck height'],
    zestawy: [
      ['Semi-trailer, 2 axles', '25 t', '2.75–3.40 m', '0.9 m'],
      ['Low-loader, 3 axles', '32 t', '2.5 m', '1.05–1.25 m'],
      ['Low-loader, 4 axles', '45 t', '2.5–3.0 m', '0.9 m'],
      ['Semi-trailer, 4 axles, high deck', '48 t', '2.5 m', '1.35 m'],
      ['Tiefbett, 4 axles', '48 t', '2.75–3.75 m', '1.0 m'],
      ['Telescopic Tiefbett', '48 t', '2.85–3.84 m', '0.9 m'],
      ['Low-loader, 5 axles', '60 t', '2.5–3.0 m', '0.9 m'],
      ['Widened Vario, 5 axles', '60 t', '2.75–3.25 m', '1.0 m'],
      ['Low-loader, 6 axles', '70 t', '3.0 m', '0.94 m'],
      ['Tiefbett with dolly', '75 t', '2.75–3.40 m', '1.0 m'],
      ['Vario Max, 6 axles', '80 t', '2.75–3.20 m', '0.94 m'],
      ['Kesselbrücke', '100 t', '3.0–4.8 m', '0.8–1.4 m'],
      ['Modular set 120 t', '120 t', '3.0–4.8 m', '0.8–1.4 m'],
      ['THP modules with dolly', '160 t', '3.0–3.5 m', '0.8–1.4 m'],
      ['THP modules 190 t', '190 t', '3.0–3.5 m', '0.8–1.4 m'],
      ['Modular set 300 t', '300 t', '3.0–3.5 m', '0.8–1.4 m'],
    ],
    podtytulStd: 'Standard fleet',
    std: [
      ['Curtain-sider / BDE', 'width 2.48 m · height 2.7 m'],
      ['Mega', 'width 2.48 m · height 3.0 m'],
      ['Widened curtain-sider', 'width 3.0 m · height 3.0 m'],
      ['Flatbed 13.6 m', 'width 2.48 m'],
      ['Tanker', 'width 2.48 m · height 2.7 m'],
      ['Silo', 'width 2.48 m · height 2.7 m'],
      ['Tipper', 'bulk materials'],
    ],
  },
  zezwolenia: {
    tytul: 'We handle the permits',
    sub: 'A load is oversize when it exceeds any of these limits.',
    granice: [
      ['Length of truck and trailer', '16.5 m'],
      ['Height', '4 m'],
      ['Width', '2.55 m'],
      ['Total weight', '40 t'],
    ],
    punkty: [
      'Permits, categories I–VII',
      'Route survey and analysis',
      'Pilot vehicles and escort',
      'Loading and securing the load',
      'Poland and all of Europe',
    ],
    uwaga1:
      'In Poland a truck with a trailer can be up to 16.5 m long, and a vehicle with a drawbar trailer up to 18.75 m. Before each move we check the route: overpasses, bridges, roundabouts, narrow sections and axle load limits. Where the rules require it, we provide pilot vehicles, and for the largest loads a police escort.',
    linkTekst: 'Enter the dimensions in the form',
    uwaga2: ' and we will check whether your load needs a permit.',
    plik: '44',
    alt: 'Escort car next to a truck carrying a long load',
  },
  pytania: {
    tytul: 'Frequently asked questions',
    sub: 'Short answers. For a price, write to us or call.',
    pozycje: [
      { pytanie: 'When is a load oversize?', odpowiedz: 'When it exceeds any of these: length 16.5 m (truck with trailer), width 2.55 m, height 4 m or total weight 40 t. Then a special trailer and permits are needed, and that is what we take care of.' },
      { pytanie: 'What do you carry?', odpowiedz: 'Construction, agricultural, forestry, production and industrial machines, vehicles heavier than the usual limits, yachts and boats, wind power plant parts, tanks and whole factory equipment.' },
      { pytanie: 'Do you arrange permits and paperwork?', odpowiedz: 'Yes. We plan the move from start to finish, including permits, route surveys, police escort and bridge assessments.' },
      { pytanie: 'Do you transport machines from abroad?', odpowiedz: 'Yes – regularly from England, Germany, Scandinavia and the East, and thanks to our partner network we operate across Europe.' },
      { pytanie: 'How much does a quote cost?', odpowiedz: 'Nothing. Fill in the form or call, and we will give you a preliminary quote for the job.' },
      { pytanie: 'Do you work with private customers?', odpowiedz: 'Yes. Both large companies and private customers work with us.' },
    ],
  },
  wycena: {
    tytul: 'Transport quote and contact',
    sub: 'We start with the dimensions and weight of the load and the loading and unloading addresses. Your phone number is enough.',
    pasmoAlt: 'Red truck with a long wind turbine blade by a field',
    dalejTytul: 'What happens next?',
    dalej: [
      ['We call back', 'We ask about the load and the route.'],
      ['We choose the set', 'Trailer, permits, escort and route.'],
      ['We give the price', 'A specific quote, with no fees.'],
    ],
    dalejPytanie: 'Prefer to talk right away?',
  },
  form: {
    aria: 'Free quote form',
    pulapka: 'Leave this empty',
    czescLadunek: '1. Load',
    rodzajEtykieta: 'Type of load',
    rodzaje: ['Construction machine', 'Agricultural machine', 'Forestry machine', 'Wind turbine part', 'Tank or silo', 'Steel structure', 'Modular house', 'Yacht or boat', 'Other load'],
    opis: 'What are we moving',
    opisPodp: 'e.g. 30 t excavator',
    dlugosc: 'Length (m)',
    dlugoscPodp: '16.5',
    szerokosc: 'Width (m)',
    szerokoscPodp: '2.55',
    wysokosc: 'Height (m)',
    wysokoscPodp: '4',
    masa: 'Weight (t)',
    masaPodp: '40',
    czescTrasa: '2. Route',
    skad: 'From',
    dokad: 'To',
    miejscePodp: 'city, country',
    termin: 'Loading date',
    terminPodp: 'e.g. mid-January',
    czescKontakt: '3. Contact',
    telefon: 'Phone',
    telefonPodp: '600 100 200',
    email: 'E-mail',
    emailPodp: 'name@company.com',
    imie: 'Name or company',
    uwagi: 'Notes',
    uwagiPodp: 'Anything worth knowing: loading conditions, site access. You can send photos by e-mail.',
    wyslij: 'Send request',
    wysylam: 'Sending…',
    drobne: 'Your phone number is enough. We will settle the details on the call. The quote is free.',
  },
  oddzwon: {
    tekst: 'Prefer a call? Leave your number and we will call you back.',
    opis: 'Callback request',
    etykieta: 'Your phone number',
    przycisk: 'Call me back',
    aria: 'Leave your number, we will call you back',
  },
  sukces: {
    tytul: 'Thank you!',
    tekst: 'We will call you back on',
    tekstKoniec: 'with the quote.',
    jeszcze: 'Send another request',
  },
  blad: { tekst: 'Could not send the request.', mail: 'Send by e-mail', albo: 'or call:' },
  pasek: { zadzwon: 'Call', wycena: 'Free quote' },
  stopka: {
    haslo: 'We have what it takes to be the best.',
    nawStopka: 'Sections in footer',
    strona: 'Site',
    kontakt: 'Contact',
    wycena: 'Free quote',
    wersje: 'Versions',
    wersjaPl: 'Polish version',
    wersjaEn: 'English version',
  },
};
