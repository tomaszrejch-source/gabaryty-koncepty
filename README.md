# Transport Gabarytowy – 5 koncepcji strony

Pięć statycznych wersji strony: HTML, CSS i zwykły JavaScript, bez frameworka. `index.html` w katalogu głównym to spis wersji.

| Folder | Koncepcja | Zakładki | Najważniejsze |
|---|---|---|---|
| `1-minimal/` | Ciemny ekran | Usługi, Tabor, Jak działamy, Zezwolenia, Pytania, Wycena, Kontakt | Pełnoekranowe zdjęcie, jedna sekcja naraz, „zostaw numer” na starcie |
| `2-kalkulator/` | Plac | Kalkulator, Co wozimy, Cena, Pytania, Wycena, Kontakt | Trzy kroki: rodzaj ładunku, wymiary, dane; wynik i gotowy e-mail |
| `3-tabor/` | Lista zestawów | Tabor, Standardowy tabor, Usługi, Zezwolenia, Wycena, Kontakt | Liczby firmy na starcie, szesnaście zestawów z tonażem, filtry grup, zdjęcie grupy zmienia się po najechaniu |
| `4-galeria/` | Ściana zdjęć | Wszystkie, sześć kategorii z licznikami, Usługi, Wycena, Kontakt | 35 zdjęć z podpisami, powiększenie ze strzałkami i Escape |
| `5-poradnik/` | Rysunek | Osiem rozdziałów z numerami, Wycena, Kontakt | Tytuł i spis treści z boku, rysunek z wymiarami, zdjęcie w rozdziale 1, pięć kroków przewozu |

## Wspólne (`wspolne/`)

- `wycena.js` i `wycena.css` są używane przez wszystkie pięć wersji.
- Każdy formularz ma pole `telefon`. Przy złym numerze skrypt pokazuje, czego brakuje, i przewija do pola.
- Zapytania idą na `wycena.php` w transportgabarytowy.pl. Gdy wysyłka się nie uda, pokazuje się link do wysłania e-mailem.
- Na telefonie pojawia się pasek „Zadzwoń / Darmowa wycena”.

## Czcionki

- Czcionki są w `fonts/` i ładują się z własnych plików. Google Fonts nie są używane.
- Każdy folder ma `LICENSE.txt` (SIL Open Font License).
- Foldery: `instrument-sans`, `archivo`, `barlow-condensed`, `barlow`, `literata`, `schibsted-grotesk`.

## Jak obejrzeć

- Lokalnie: uruchom `python3 -m http.server` w tym folderze i otwórz `http://localhost:8000`.
- GitHub Pages: Settings → Pages, gałąź `main`, folder `/ (root)`.

## Uwagi przed wyborem

- Zdjęcia w `img/` (40 plików) pochodzą z przesłanego zestawu. Prawa do nich nie są potwierdzone.
- Adres firmy nie jest na żadnej stronie. Adres z repozytorium transportgabarytowy.pl ma kod pocztowy, który nie pasuje do Krakowa. Do sprawdzenia.
- Skrypt wymaga 9 cyfr w polskim numerze. Na transportgabarytowy.pl reguła jest inna (7 cyfr). Do uzgodnienia.
- Limity 16,5 m, 2,55 m, 4 m i 40 t są podane według GDDKiA, tak jak na stronie firmy.
- Ładowność i wymiary zestawów pochodzą z `lib/dane.ts` w repozytorium strony.
