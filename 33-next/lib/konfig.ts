// Adres folderu z obrazkami i czcionkami względem strony.
// '' – 33.frachty.com i artefakt (pliki leżą obok index.html),
// '../' – repozytorium (strona leży w folderze 33/, a img/ i fonts/ są w korzeniu repo).
// Czytane tylko w komponentach serwerowych i w korzeniach układu, nigdy w komponentach klienta.
export const BAZA: string = process.env.KONCEPCJA_BAZA ?? '';
