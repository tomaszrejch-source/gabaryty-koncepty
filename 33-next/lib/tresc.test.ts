import test from 'node:test';
import assert from 'node:assert/strict';
import { PL } from './pl.ts';
import { EN } from './en.ts';
import { USLUGI_PL } from './uslugi-pl.ts';
import { USLUGI_EN } from './uslugi-en.ts';
import { OBRAZY } from './obrazy.ts';
import { KLUCZE_USLUG, PASEK_USLUG, PLIKI, ZAKLADKI, zakladkaDla, type Klucz } from './strony.ts';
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

test('mapa stron: 18 stron w każdym języku, nazwy plików się nie powtarzają', () => {
  const klucze = Object.keys(PLIKI) as Klucz[];
  assert.equal(klucze.length, 18);
  const wszystkie = klucze.flatMap((k) => [PLIKI[k].pl, PLIKI[k].en]);
  assert.equal(new Set(wszystkie).size, 36);
  assert.ok(wszystkie.every((n) => /^[a-z-]+\.html$/.test(n)), wszystkie.join());
});

test('każda strona należy do jednej z sześciu zakładek', () => {
  assert.equal(zakladkaDla('home'), null);
  for (const z of ZAKLADKI) assert.equal(zakladkaDla(z), z);
  for (const k of KLUCZE_USLUG) assert.equal(zakladkaDla(k), 'uslugi');
  assert.equal(zakladkaDla('zezwolenia'), 'uslugi');
  assert.equal(zakladkaDla('jak'), 'firma');
  assert.equal(zakladkaDla('pytania'), 'firma');
});

test('pasek usług ma dziewięć pozycji z nazwą w dwóch wierszach', () => {
  assert.equal(PASEK_USLUG.length, 9);
  for (const t of [PL, EN]) {
    assert.deepEqual(Object.keys(t.pasekUslug.nazwy), [...PASEK_USLUG]);
    for (const [a, b] of Object.values(t.pasekUslug.nazwy)) assert.ok(a.length > 2 && b.length > 2);
  }
  // nazwa na pasku to ta sama nazwa co na stronie ładunku, tylko złamana na dwa wiersze
  USLUGI_PL.forEach((u) => assert.equal(PL.pasekUslug.nazwy[u.klucz].join(' '), u.nazwa));
  USLUGI_EN.forEach((u) => assert.equal(EN.pasekUslug.nazwy[u.klucz].join(' '), u.nazwa));
});

test('każdy ładunek ma stronę i te same zdjęcia w obu językach', () => {
  assert.deepEqual(USLUGI_PL.map((u) => u.klucz), [...KLUCZE_USLUG]);
  USLUGI_PL.forEach((u, i) => assert.deepEqual(USLUGI_EN[i].zdjecia.map((z) => z.plik), u.zdjecia.map((z) => z.plik)));
});

test('rozwinięta strona ładunku: naczepy z floty, lista do wyceny i cztery pytania, tak samo w obu językach', () => {
  const grupy = PL.flotaStrona.grupy;
  USLUGI_PL.forEach((u, i) => {
    const e = USLUGI_EN[i];
    assert.deepEqual(e.naczepy, u.naczepy, `${u.klucz}: te same naczepy w obu językach`);
    for (const r of u.naczepy) {
      assert.ok(r in PL.rodziny, `${u.klucz}: rodzina naczep ${r} istnieje`);
      assert.ok(grupy.some((g) => (g.rodziny as string[]).includes(r)), `${u.klucz}: naczepa ${r} jest w jednej z grup floty`);
    }
    // wiersz „Naczepa” w karcie z danymi mówi o tych samych naczepach co dział „Na czym to jedzie”
    for (const r of u.naczepy) assert.ok(u.dane[0][1].toLowerCase().includes(PL.rodziny[r].nazwa.toLowerCase().slice(0, 7)), `${u.klucz}: ${u.dane[0][1]} a ${r}`);
    assert.equal(u.doWyceny.length, 5, `${u.klucz}: pięć pozycji do wyceny`);
    assert.equal(e.doWyceny.length, 5);
    assert.equal(u.pytania.length, 4, `${u.klucz}: cztery pytania`);
    assert.equal(e.pytania.length, 4);
    assert.ok(u.zezwolenie.length > 60 && e.zezwolenie.length > 60, `${u.klucz}: zdanie o zezwoleniu`);
    assert.equal(new Set(u.pytania.map((x) => x.p)).size, 4, `${u.klucz}: pytania się nie powtarzają`);
  });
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

test('każde zdjęcie użyte na stronie istnieje, a pokaz ma te same zdjęcia w obu językach', () => {
  const pliki = [...PL.home.zdjecia.map((z) => z.plik), PL.firmaStrona.foto, PL.zezwoleniaStrona.foto, ...USLUGI_PL.flatMap((u) => u.zdjecia.map((z) => z.plik))];
  for (const p of pliki) assert.ok(OBRAZY[p], `brak zdjęcia ${p}`);
  assert.deepEqual(EN.home.zdjecia.map((z) => [z.plik, z.punkt]), PL.home.zdjecia.map((z) => [z.plik, z.punkt]));
  assert.equal(EN.firmaStrona.foto, PL.firmaStrona.foto);
  assert.equal(EN.zezwoleniaStrona.foto, PL.zezwoleniaStrona.foto);
  assert.equal(new Set(PL.home.zdjecia.map((z) => z.plik)).size, PL.home.zdjecia.length);
});

test('fakty na pasku zgadzają się z liczbami firmy', () => {
  const pasek = PL.pasek.pozycje.join(' | ');
  for (const fakt of ['300 t', '6,5 m', '16 typów', '2007']) assert.ok(pasek.includes(fakt), fakt);
  const liczby = PL.liczby.lista.map((x) => x.liczba).join(' ');
  for (const fakt of ['300 t', '6,5 m', '16', '2007']) assert.ok(liczby.includes(fakt), fakt);
  assert.equal(PL.pasek.pozycje.length, EN.pasek.pozycje.length);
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
  // Wzorzec układu (Bedmet) ma też transport morski, kolejowy i śródlądowy, przeładunek, magazynowanie i platformy SPMT. Tu ich nie ma.
  const wszystko = [...teksty(PL), ...teksty(USLUGI_PL)].join('\n').toLowerCase();
  for (const zle of ['morski', 'kolejow', 'śródlądow', 'spmt', 'magazynowani', 'usługi przeładunk', 'montujemy', 'własny dźwig', 'nasze dźwigi']) assert.ok(!wszystko.includes(zle), zle);
  const all = [...teksty(EN), ...teksty(USLUGI_EN)].join('\n').toLowerCase();
  for (const zle of ['sea freight', 'railway', 'by rail', 'inland water', 'spmt', 'warehous', 'transshipment', 'we assemble', 'our crane']) assert.ok(!all.includes(zle), zle);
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
    assert.ok(t.wycena.drobne.length > 20 && t.wycena.wyslij.length > 3 && t.wycenaStrona.lead.length > 20);
    assert.deepEqual(Object.keys(t.zakladki), [...ZAKLADKI]);
  }
  assert.deepEqual(ZAKLADKI.slice(-2), ['wycena', 'kontakt']);
  assert.deepEqual([PLIKI.wycena.pl, PLIKI.wycena.en], ['wycena.html', 'quote.html']);
});
