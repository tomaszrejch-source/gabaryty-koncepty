// Strona statyczna (pliki HTML, CSS i JS). Wynik z folderu out/ kopiujemy do 1-minimal/ w repozytorium
// albo do folderu artefaktu. Adres do plików (img, fonts, wspolne) ustawia zmienna KONCEPCJA_BAZA.
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  assetPrefix: './',
};

export default nextConfig;
