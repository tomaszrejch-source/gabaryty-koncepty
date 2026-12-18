# Transport Gabarytowy – 5 koncepcji strony

Pięć statycznych wersji strony (HTML i CSS, bez frameworka). Każda leży w osobnym folderze, a `index.html` w katalogu głównym to spis wersji.

| Folder | Koncepcja | Zakładki i sekcje | Najważniejsze |
|---|---|---|---|
| `1-minimal/` | Minimal w stylu Starlink | Usługi, Jak to działa, Tabor, Dlaczego my, Zezwolenia, Kontakt | Ciemny start na pełnym zdjęciu, liczby, wycena w trzech kliknięciach |
| `2-kalkulator/` | Kalkulator | Kalkulator, Co wozimy, Jak liczymy cenę, FAQ, Kontakt | Sprawdzenie ładunku (długość, szerokość, wysokość, masa), gotowa wiadomość e-mail |
| `3-tabor/` | Tabor jak katalog | Katalog, filtry ładunków, Lista zestawów, Kontakt | Filtry (maszyny, ciężkie, płyny i sypkie itd.), pełna lista z ładownością, standard osobno |
| `4-galeria/` | Galeria transportów | Galeria, filtry po typie ładunku, Kontakt | 35 zdjęć, podgląd na pełny ekran (strzałki, Esc) |
| `5-poradnik/` | Poradnik | Co to jest, Kiedy zezwolenie, Jak wygląda przewóz, Zezwolenia, Eskorta i pilotaż, Od czego zależy cena, Najczęstsze pytania, Kontakt | Spis treści z boku, pięć kroków, cztery limity, pytania i odpowiedzi |

## Wspólne dla wszystkich wersji (`wspolne/`)

- **Darmowa wycena** – osobna zakładka z pełnym formularzem (ładunek, trasa, kontakt) i „Zostaw numer – oddzwonimy” na starcie strony.
- **Numer telefonu jak na transportgabarytowy.pl**: polski numer musi mieć 9 cyfr (+48 można dopisać), zagraniczny z kierunkowym. Przy złym numerze strona przewija do pola, ustawia w nim kursor i pisze przy nim, czego brakuje („6 z 9 cyfr”). Po wyjściu z pola numer zapisuje się jako 600 100 200.
- Zapytania idą do `wycena.php` na transportgabarytowy.pl (jak formularz na stronie); gdy się nie uda – link do wysłania e-mailem.
- Liczby liczą się przy przewinięciu, sekcje pojawiają się płynnie, na telefonie stały pasek „Zadzwoń / Darmowa wycena”.

## Jak obejrzeć

- Lokalnie: otwórz `index.html` w przeglądarce.
- Na GitHub Pages: w repozytorium wejdź w Settings → Pages, wybierz gałąź `main` i folder `/ (root)`.

## Uwagi przed publikacją

- Dane kontaktowe i zestawy (ładowność, osie) pochodzą z repozytorium strony transportgabarytowy.pl. Przed publikacją sprawdź je z aktualną stroną.
- Zdjęcia wyglądają na zewnętrzne. Przed publikacją potwierdź prawa do każdego z nich.
- Czcionki Inter i Oswald ładują się z Google Fonts. Bez dostępu do tej usługi strona używa czcionek zastępczych.
- Limity ponadgabarytowe (16,5 m, 2,55 m, 4 m, 40 t) są podane według GDDKiA, tak jak na stronie firmy.
