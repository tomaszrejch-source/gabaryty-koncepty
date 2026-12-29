# Transport Gabarytowy – 5 koncepcji strony

Pięć wersji strony do wyboru. Każda ma zakładki na wszystkich podstronach. Nie ma menu rozwijanych ani harmonijek.

Podgląd (GitHub Pages z gałęzi `main`): https://tomaszrejch-source.github.io/gabaryty-koncepty/

## Wersje

| Folder | Wersja | Co pokazuje | Układ wzorowany na |
|---|---|---|---|
| `1-minimal/` | Styl dużych firm | Zdjęcie na całą szerokość na starcie, kafle usług, realizacje, tabor, zezwolenia, pytania i wycena. Wersja polska (`index.html`) i angielska (`en.html`) | Silvasti: start ze zdjęciem i dwoma przyciskami, kafle usług ze zdjęciami, stopka z kontaktem. Zakładki zamiast rozwijanych menu |
| `2-kalkulator/` | Kalkulator wymiarów | Na starcie pytanie, czy ładunek jest ponadgabarytowy; wynik trafia do wyceny | Collett & Sons: bloki usług i wyraźne wezwanie do kontaktu |
| `3-tabor/` | Tabor i zestawy | Szesnaście zestawów z ładownością, filtry grup, podgląd zdjęcia | Felbermayr: opis działu i szeroki pas zdjęcia |
| `4-galeria/` | Ściana zdjęć | Realizacje w równej siatce, filtry, powiększanie ze strzałkami | Felbermayr: siatka realizacji i powiększanie; Sarens: lista usług |
| `5-poradnik/` | Poradnik | Rozdziały z zakładkami, spis treści z boku, zdjęcia przy tekście | Mammoet: narracja o trasie i przejazdach |

Inspiracje dotyczą tylko układu. Teksty są napisane od nowa na podstawie danych firmy. Nie skopiowano żadnego tekstu ani zdjęcia z cudzych stron.

## Pliki wspólne

- `wspolne/wycena.js` i `wspolne/wycena.css` to formularz wyceny, ten sam co na transportgabarytowy.pl. Zapytanie idzie na adres strony. Gdy wysyłka się nie uda, pokazuje się link do wysłania e-mailem.
- `wspolne/zakladki.js` pokazuje jedną sekcję naraz i wybiera ją adresem z `#`.
- `fonts/` to czcionki z własnych plików. Każdy folder ma `LICENSE.txt` (SIL Open Font License).
- `img/` to zdjęcia z zestawu firmy (40 plików).

## Jak obejrzeć lokalnie

W tym folderze uruchom `python3 -m http.server 8000`, a potem otwórz http://localhost:8000

## Przebudowa 1-minimal w Next.js

`1-minimal/` jest zbudowany z folderu `1-minimal-next/` (Next.js, eksport statyczny). Źródła są w `app/` (strony PL i EN), `components/` (nagłówek, zakładki i wycena), `lib/` (treść obu wersji i sprawdzanie telefonu) oraz `styles/strona.css`.

Jak przebudować (w folderze `1-minimal-next/`, najpierw `npm install`):

1. `rm -rf .next out && KONCEPCJA_BAZA='../' npx next build`
2. Z folderu `out/` przepisać do `1-minimal/` pliki `index.html`, `en.html` i folder `_next/`. Pliki `*.txt`, `404.html` i folder `en/` nie są potrzebne.

Zmienna `KONCEPCJA_BAZA` mówi, skąd brać zdjęcia, czcionki i `wycena.css`: `'../'` dla repozytorium, pusta wartość dla artefaktu (wtedy pliki leżą obok HTML). Artefakt nie przyjmuje nazw zaczynających się od `_`, więc wersja do artefaktu ma folder `next/` i manifesty bez podkreślnika. Plik `.nojekyll` w głównym folderze musi zostać, żeby GitHub Pages nie pomijał folderu `_next`.

## Do sprawdzenia przed wyborem

1. Prawa do zdjęć nie są potwierdzone. Trzeba ustalić, czy firma może je publikować.
2. Adres w `lib/dane.ts` to ul. Zawiła 65, 05-825 Kraków. Kod 05-825 nie pasuje do Krakowa, bo kody Krakowa zaczynają się od 30 i 31. W konceptach adresu nie ma.
3. Harwester: karta na stronie podaje do 48 t, a tabela zestawów 45 t dla niskopodwozia 4-osiowego. Koncepty pokazują 45 t. Trzeba wybrać jedną wartość.
4. Skrypt wyceny wymaga 9 cyfr w polskim numerze. Strona transportgabarytowy.pl ma inną regułę (7 cyfr). Trzeba je ujednolicić przed wdrożeniem.
5. Granice zwykłego transportu (16,5 m, 2,55 m, 4 m, 40 t) są z danych firmy, według GDDKiA. Warto sprawdzić, czy są aktualne.
6. Progi pilotażu (23 m, 3,2 m, 4,5 m, 60 t) oraz to, kto wydaje zezwolenia, są z tekstów na stronie firmy. Przed publikacją sprawdzić z aktualnymi przepisami.
7. Wysyłka formularza nie była testowana na prawdziwym serwerze.
8. Wersja angielska (`1-minimal/en.html`) jest tłumaczeniem polskiej. Warto, żeby przeczytał ją ktoś, kto pisze po angielsku. Komunikaty formularza też są po angielsku, a w zgłoszeniu idzie `jezyk: en`.
9. W zestawie zdjęć nie ma harwestera ani żadnej maszyny leśnej (sprawdzone na wszystkich 40 zdjęciach). Kafel „Maszyny leśne” w `1-minimal/` pokazuje zielony ciągnik gąsienicowy (zdjęcie 37), a karta „Harwester” kombajn (zdjęcie 69). Potrzebne jest zdjęcie harwestera.

## Źródło treści

`lib/dane.ts` i `lib/oferta.ts` w repozytorium strony transportgabarytowy.pl: liczby, zestawy, usługi, kroki przewozu, pytania i wartości firmy.
