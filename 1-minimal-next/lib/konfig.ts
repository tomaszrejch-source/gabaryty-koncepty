// Adres folderu z obrazkami, czcionkami i wspólnym formularzem względem strony.
// '' – wersja w artefakcie (pliki leżą obok index.html),
// '../' – wersja w repozytorium (strona leży w folderze 1-minimal/, a img/ i fonts/ są w korzeniu repo).
// Czytane tylko w komponentach serwerowych i w korzeniach układu, nigdy w komponentach klienta.
export const BAZA: string = process.env.KONCEPCJA_BAZA ?? '';

// Ścieżka do zdjęcia z folderu img/ (sam numer pliku, bez rozszerzenia).
export function zdjecie(plik: string): string {
  return `${BAZA}img/${plik}.jpg`;
}
