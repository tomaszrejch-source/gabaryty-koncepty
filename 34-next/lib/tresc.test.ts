import test from 'node:test';
import assert from 'node:assert/strict';
import { PL } from './pl.ts';
import { EN } from './en.ts';
import { USLUGI_PL } from './uslugi-pl.ts';
import { USLUGI_EN } from './uslugi-en.ts';
import { OBRAZY } from './obrazy.ts';
import { KLUCZE_FIRMY, KLUCZE_USLUG, PLIKI, ZAKLADKI, rodzenstwo, zakladkaDla, type Klucz } from './strony.ts';
import { RODZINY, ZESTAWY, zestaw } from './zestawy.ts';

type Drzewo = unknown;
function ksztalt(x: Drzewo, sciezka = ''): string[] {
  if (Array.isArray(x)) return x.flatMap((e, i) => ksztalt(e, `${sciezka}[${i}]`));
  if (x && typeof x === 'object') return Object.entries(x).flatMap(([k, v]) => ksztalt(v, `${sciezka}.${k}`));
  return [`${sciezka}:${typeof x}`];
}
function teksty(x: Drzewo): string[] {
  if (typeof x === 'string') return [x];
  if (Array.isArray(x)) return x.flatMap(teksty);
  if (x && typeof x === 'object') return Object.values(x).flatMap(teksty);
  return [];
}

test('PL i EN mają te same pola i tyle samo pozycji na listach', () => {
  assert.deepEqual(ksztalt(EN), ksztalt(PL));
  assert.equal(USLUGI_EN.length, USLUGI_PL.length);
  USLUGI_PL.forEach((u, i) => assert.deepEqual(ksztalt(USLUGI_EN[i]), ksztalt(u), u.klucz));
});

test('mapa stron: 17 stron w każdym języku, nazwy plików się nie powtarzają', () => {
  const klucze = Object.keys(PLIKI) as Klucz[];
  assert.equal(klucze.length, 17);
  const wszystkie = klucze.flatMap((k) => [PLIKI[k].pl, PLIKI[k].en]);
  assert.equal(new Set(wszystkie).size, 34);
  assert.ok(wszystkie.every((n) => /^[a-z-]+\.html$/.test(n)), wszystkie.join());
});

test('każda strona należy do jednej z sześciu zakładek, a pasek pod górą strony ma jej sąsiadów', () => {
  assert.equal(zakladkaDla('home'), null);
  for (const z of ZAKLADKI) assert.equal(zakladkaDla(z), z);
  for (const k of KLUCZE_USLUG) assert.equal(zakladkaDla(k), 'uslugi');
  assert.equal(zakladkaDla('jak'), 'firma');
  assert.equal(zakladkaDla('pytania'), 'firma');
  for (const k of KLUCZE_FIRMY) assert.deepEqual(rodzenstwo(k), [...KLUCZE_FIRMY]);
  for (const k of ['uslugi', ...KLUCZE_USLUG] as const) assert.deepEqual(rodzenstwo(k), ['uslugi', ...KLUCZE_USLUG]);
  for (const k of ['home', 'flota', 'zezwolenia', 'wycena', 'kontakt'] as const) assert.deepEqual(rodzenstwo(k), []);
});

test('nagłówki z niebieską częścią: dwie albo trzy niepuste części, w menu siedem pozycji', () => {
  for (const t of [PL, EN]) {
    const dwie = [t.home.tytul, t.home.uslugi.tytul, t.home.wiecej.tytul, t.firmaStrona.tytul, t.firmaStrona.firma.tytul, t.firmaStrona.formalnosci.tytul, t.firmaStrona.kierunki.tytul, t.jakNaglowek.tytul, t.jakNaglowek.krokiTytul, t.pytaniaNaglowek.tytul, t.pytaniaNaglowek.sekcjaTytul, t.uslugiStrona.tytul, t.uslugiStrona.lista.tytul, t.uslugiStrona.wKazdym.tytul, t.ladunekStrona.fotoTytul, t.ladunekStrona.inneTytul, t.flotaStrona.tytul, t.flotaStrona.sekcjaTytul, t.zezwoleniaStrona.tytul, t.zezwoleniaStrona.sekcjaTytul, t.wycenaStrona.tytul, t.kontaktNaglowek.tytul];
    for (const x of dwie) assert.ok(x.length === 2 && x.every((c) => c.trim().length > 1), x.join('|'));
    for (const x of [t.home.jak.tytul, t.firmaStrona.filary.tytul, t.ladunekStrona.jakTytul]) assert.ok(x.length === 3 && x.every((c) => c.trim().length > 1), x.join('|'));
    assert.deepEqual(Object.keys(t.zakladki), ['home', ...ZAKLADKI]);
  }
});

test('każdy ładunek ma stronę i te same zdjęcia w obu językach', () => {
  assert.deepEqual(USLUGI_PL.map((u) => u.klucz), [...KLUCZE_USLUG]);
  USLUGI_PL.forEach((u, i) => assert.deepEqual(USLUGI_EN[i].zdjecia.map((z) => z.plik), u.zdjecia.map((z) => z.plik)));
});

test('flota: każda rodzina naczep i każdy zestaw jest w dokładnie jednej grupie', () => {
  for (const t of [PL, EN]) {
    const g = t.flotaStrona.grupy;
    assert.deepEqual(g.flatMap((x) => x.rodziny).sort(), [...RODZINY].sort());
    assert.deepEqual(g.flatMap((x) => x.zestawy).sort(), ZESTAWY.map((z) => z.id).sort());
    for (const x of g) for (const id of x.zestawy) assert.ok((x.rodziny as string[]).includes(zestaw(id).rodzina), `${x.id}: ${id}`);
    assert.equal(new Set(g.map((x) => x.id)).size, g.length);
    assert.deepEqual(Object.keys(t.rodziny).sort(), [...RODZINY].sort());
    assert.deepEqual(Object.keys(t.zestawy).sort(), ZESTAWY.map((z) => z.id).sort());
  }
  assert.deepEqual(EN.flotaStrona.grupy.map((x) => [x.id, x.rodziny, x.zestawy]), PL.flotaStrona.grupy.map((x) => [x.id, x.rodziny, x.zestawy]));
});

test('każde zdjęcie użyte na stronie istnieje i jest to samo w obu językach', () => {
  const zdjecia = (t: typeof PL) => [t.home.foto, t.cta.foto, t.firmaStrona.foto, t.firmaStrona.firma.foto, t.jakNaglowek.foto, t.pytaniaNaglowek.foto, t.uslugiStrona.foto, t.flotaStrona.foto, t.zezwoleniaStrona.foto, t.zezwoleniaStrona.foto2, t.wycenaStrona.foto, ...t.home.wiecej.karty.map((k) => k.foto)];
  for (const p of [...zdjecia(PL), ...USLUGI_PL.flatMap((u) => u.zdjecia.map((z) => z.plik))]) assert.ok(OBRAZY[p], `brak zdjęcia ${p}`);
  assert.deepEqual(zdjecia(EN), zdjecia(PL));
  assert.deepEqual(EN.home.wiecej.karty.map((k) => k.klucz), PL.home.wiecej.karty.map((k) => k.klucz));
});

test('liczby firmy i rzędy z ikoną: cztery liczby, a każda ikona istnieje', async () => {
  const liczby = PL.liczby.lista.map((x) => x.liczba).join(' ');
  for (const fakt of ['300 t', '6,5 m', '16', '2007']) assert.ok(liczby.includes(fakt), fakt);
  assert.equal(PL.liczby.lista.length, 4);
  const ikony = ['strzalka', 'strzalkaLewa', 'strzalkaSkos', 'kalendarz', 'ptaszek', 'wstecz', 'dalej', 'dokument', 'swiat', 'mail', 'pinezka', 'menu', 'rozmowa', 'minus', 'kierunek', 'telefon', 'plus', 'trasa', 'tarcza', 'lancuch', 'uwaga', 'zamknij', 'kierownica', 'naczepa', 'pilot', 'most'];
  for (const t of [PL, EN]) {
    const rzedy = [...t.home.jak.rzedy, ...t.firmaStrona.filary.rzedy, ...t.firmaStrona.formalnosci.lista, ...t.uslugiStrona.wKazdym.lista, ...t.zezwoleniaStrona.co];
    for (const r of rzedy) assert.ok(ikony.includes(r.ikona), `nieznana ikona ${r.ikona}`);
    assert.equal(t.firmaStrona.filary.rzedy.length, 6);
  }
  assert.deepEqual(EN.zezwoleniaStrona.co.map((r) => r.ikona), PL.zezwoleniaStrona.co.map((r) => r.ikona));
});

test('teksty: bez pustych pól, podwójnych spacji i angielskich liczb w polskim tekście', () => {
  for (const s of [...teksty(PL), ...teksty(USLUGI_PL)]) {
    assert.ok(s.trim().length > 0);
    assert.ok(!/ {2}/.test(s), s);
    assert.ok(!/\d\.\d+ ?(m|t)\b/.test(s), `kropka zamiast przecinka: ${s}`);
  }
  for (const s of [...teksty(EN), ...teksty(USLUGI_EN)]) {
    assert.ok(s.trim().length > 0 && !/ {2}/.test(s), s);
    assert.ok(!/\d,\d+ ?(m|t)\b/.test(s), `przecinek zamiast kropki: ${s}`);
    assert.ok(!/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(s), `polska litera: ${s}`);
  }
});

test('progi pilotów: długość, szerokość i masa, bez wysokości', () => {
  assert.deepEqual(PL.piloci.progi1, ['23 m', '3,2 m', '60 t']);
  assert.deepEqual(PL.piloci.progi2, ['30 m', '3,6 m', '80 t']);
  assert.deepEqual(EN.piloci.progi1, ['23 m', '3.2 m', '60 t']);
  assert.deepEqual(EN.piloci.progi2, ['30 m', '3.6 m', '80 t']);
  for (const t of [PL, EN]) {
    const pilot = teksty([t.piloci, t.zezwoleniaStrona, t.pytaniaStrona]).filter((s) => /pilot|escort/i.test(s)).join(' ');
    assert.ok(!/wysoko|height|4,5|4,7|4\.5|4\.7/.test(pilot), pilot);
  }
});

test('strona nie obiecuje usług, których firma nie potwierdziła', () => {
  // Wzorzec układu (J.R. Company) ma też własne dźwigi, podnoszenie ładunków, linie osi modułowych, certyfikat ISO i magazyn. Tu ich nie ma.
  const wszystko = [...teksty(PL), ...teksty(USLUGI_PL)].join('\n').toLowerCase();
  for (const zle of ['iso 9001', 'certyfik', 'własny dźwig', 'nasze dźwigi', 'podnosimy', 'montujemy', 'magazynowani', 'zestawy modułowe', 'osie modułowe', 'linie osi', 'inżynier', 'spmt', '25 lat']) assert.ok(!wszystko.includes(zle), zle);
  const all = [...teksty(EN), ...teksty(USLUGI_EN)].join('\n').toLowerCase();
  for (const zle of ['iso 9001', 'certif', 'our crane', 'own crane', 'we lift', 'we assemble', 'warehous', 'modular axle', 'modular set', 'axle line', 'engineer', 'spmt', '25 years']) assert.ok(!all.includes(zle), zle);
});

test('twarde spacje: krótkie słowa i jednostki nie zostają na końcu wiersza', async () => {
  const { twarde } = await import('./spacje.ts');
  assert.equal(twarde('Do 300 t i 6,5 m szerokości'), 'Do 300\u00a0t i\u00a06,5\u00a0m szerokości');
  assert.equal(twarde('W Polsce i w całej Europie.'), 'W\u00a0Polsce i\u00a0w\u00a0całej Europie.');
});

test('opisy stron dla wyszukiwarki: całe zdania, od 40 do 200 znaków, tytuły się nie powtarzają', async () => {
  const { metaDla } = await import('./meta.ts');
  const tytuly = new Set<string>();
  for (const j of ['pl', 'en'] as const) {
    for (const k of Object.keys(PLIKI) as Klucz[]) {
      const m = metaDla(j, k);
      const opis = String(m.description);
      assert.ok(opis.length >= 40 && opis.length <= 200, `${j}/${k}: ${opis.length} znaków`);
      assert.match(opis, /[.!?]$/, `${j}/${k}: ${opis}`);
      assert.ok(!tytuly.has(String(m.title)), `powtórzony tytuł ${m.title}`);
      tytuly.add(String(m.title));
    }
  }
});

test('wycena: trzy kroki po wysłaniu, te same w obu językach, i zakładka w menu przed Kontaktem', () => {
  for (const t of [PL, EN]) {
    assert.equal(t.wycena.dalej.length, 3);
    assert.ok(t.wycena.oddzwonimy.includes('{tel}'));
    assert.ok(t.wycena.drobne.length > 20 && t.wycena.wyslij.length > 3);
  }
  assert.deepEqual(ZAKLADKI.slice(-2), ['wycena', 'kontakt']);
  assert.deepEqual([PLIKI.wycena.pl, PLIKI.wycena.en], ['wycena.html', 'quote.html']);
});
