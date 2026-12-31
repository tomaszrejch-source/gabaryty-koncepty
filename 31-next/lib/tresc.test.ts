import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PL } from './pl.ts';
import { EN } from './en.ts';
import { USLUGI_PL } from './uslugi-pl.ts';
import { USLUGI_EN } from './uslugi-en.ts';
import { KLUCZE_USLUG, PLIKI, ZAKLADKI } from './strony.ts';
import { RODZINY, ZESTAWY } from './zestawy.ts';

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

test('każdy ładunek ma stronę, te same zdjęcia i te same wymiary przykładu w obu językach', () => {
  assert.deepEqual(USLUGI_PL.map((u) => u.klucz), [...KLUCZE_USLUG]);
  USLUGI_PL.forEach((u, i) => {
    const e = USLUGI_EN[i];
    assert.ok(PLIKI[u.klucz].pl.endsWith('.html') && PLIKI[u.klucz].en.endsWith('.html'));
    assert.deepEqual(e.zdjecia.map((z) => z.plik), u.zdjecia.map((z) => z.plik));
    const { nazwa: _a, ...a } = u.przyklad;
    const { nazwa: _b, ...b } = e.przyklad;
    assert.deepEqual(a, b);
  });
});

test('każda naczepa i każdy zestaw mają nazwę', () => {
  for (const t of [PL, EN]) {
    assert.deepEqual(Object.keys(t.rodziny).sort(), [...RODZINY].sort());
    assert.deepEqual(Object.keys(t.zestawy).sort(), ZESTAWY.map((z) => z.id).sort());
  }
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

test('limity i progi pilotów w tekstach zgadzają się z obliczeniami', () => {
  const kod = readFileSync(new URL('./dobor.ts', import.meta.url), 'utf8');
  assert.match(kod, /d\.dl > 30 \|\| d\.szer > 3\.6 \|\| d\.wys > 4\.7 \|\| d\.masa > 80/);
  assert.match(kod, /d\.dl > 23 \|\| d\.szer > 3\.2 \|\| d\.wys > 4\.5 \|\| d\.masa > 60/);
  assert.deepEqual(PL.zezwoleniaStrona.piloci.progi1, ['23 m', '3,2 m', '60 t']);
  assert.deepEqual(PL.zezwoleniaStrona.piloci.progi2, ['30 m', '3,6 m', '80 t']);
});

test('twarde spacje: krótkie słowa i jednostki nie zostają na końcu wiersza', async () => {
  const { twarde } = await import('./spacje.ts');
  assert.equal(twarde('Do 300 t i 6,5 m szerokości'), 'Do 300\u00a0t i\u00a06,5\u00a0m szerokości');
  assert.equal(twarde('W Polsce i w całej Europie.'), 'W\u00a0Polsce i\u00a0w\u00a0całej Europie.');
  assert.equal(twarde('2,48 × 2,7 m'), '2,48\u00a0×\u00a02,7\u00a0m');
  assert.equal(twarde('300 ton to dużo'), '300\u00a0ton to dużo');
  assert.equal(twarde('4 metry i 5 minut'), '4 metry i\u00a05 minut');
});

test('mapa stron: 16 stron w każdym języku, nazwy plików się nie powtarzają', () => {
  const klucze = Object.keys(PLIKI);
  assert.equal(klucze.length, 16);
  const wszystkie = Object.values(PLIKI).flatMap((p) => [p.pl, p.en]);
  assert.equal(new Set(wszystkie).size, 32);
});

test('wycena: zakładka w menu przed Kontaktem, trzy kroki po wysłaniu i te same pola w obu językach', () => {
  assert.deepEqual(ZAKLADKI.slice(-2), ['wycena', 'kontakt']);
  assert.deepEqual([PLIKI.wycena.pl, PLIKI.wycena.en], ['wycena.html', 'quote.html']);
  for (const t of [PL, EN]) {
    assert.deepEqual(Object.keys(t.zakladki), [...ZAKLADKI]);
    assert.equal(t.wycena.dalej.length, 3);
    assert.ok(t.wycena.oddzwonimy.includes('{tel}'));
    assert.ok(t.wycena.drobne.length > 20 && t.wycena.wyslij.length > 3 && t.wycenaStrona.lead.length > 20);
  }
});
