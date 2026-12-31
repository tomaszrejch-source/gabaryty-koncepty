import test from 'node:test';
import assert from 'node:assert/strict';
import { PL } from './pl.ts';
import { EN } from './en.ts';
import { USLUGI_PL } from './uslugi-pl.ts';
import { USLUGI_EN } from './uslugi-en.ts';
import { OBRAZY } from './obrazy.ts';
import { KLUCZE_NACZEP, KLUCZE_SERWISU, KLUCZE_USLUG, PLIKI, PODSTRONY, SEKCJE, ZAKLADKI, sekcjaDla, type Klucz } from './strony.ts';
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

test('mapa stron: 27 stron w każdym języku, nazwy plików się nie powtarzają', () => {
  const klucze = Object.keys(PLIKI) as Klucz[];
  assert.equal(klucze.length, 27);
  for (const j of ['pl', 'en'] as const) {
    const nazwy = klucze.map((k) => PLIKI[k][j]);
    assert.equal(new Set(nazwy).size, nazwy.length);
    assert.ok(nazwy.every((n) => /^[a-z-]+\.html$/.test(n)), nazwy.join());
  }
  const wszystkie = klucze.flatMap((k) => [PLIKI[k].pl, PLIKI[k].en]);
  assert.equal(new Set(wszystkie).size, 54);
});

test('każda podstrona należy do jednej zakładki', () => {
  for (const s of SEKCJE) {
    assert.equal(sekcjaDla(s), s);
    for (const k of PODSTRONY[s]) assert.equal(sekcjaDla(k), s, k);
  }
  assert.equal(sekcjaDla('home'), null);
  assert.equal(sekcjaDla('kontakt'), 'kontakt');
  assert.equal(SEKCJE.reduce((n, s) => n + PODSTRONY[s].length, 0), 20);
});

test('każdy ładunek ma stronę i te same zdjęcia w obu językach', () => {
  assert.deepEqual(USLUGI_PL.map((u) => u.klucz), [...KLUCZE_USLUG]);
  USLUGI_PL.forEach((u, i) => {
    assert.deepEqual(USLUGI_EN[i].zdjecia.map((z) => z.plik), u.zdjecia.map((z) => z.plik));
    assert.ok(u.zdjecia.length >= 1);
  });
  for (const t of [PL, EN]) assert.deepEqual(Object.keys(t.ladunkiKrotko), [...KLUCZE_USLUG]);
});

test('każda naczepa i każdy zestaw mają nazwę, a strony naczep pokrywają cały tabor', () => {
  for (const t of [PL, EN]) {
    assert.deepEqual(Object.keys(t.rodziny).sort(), [...RODZINY].sort());
    assert.deepEqual(Object.keys(t.zestawy).sort(), ZESTAWY.map((z) => z.id).sort());
    assert.deepEqual(Object.keys(t.naczepy), [...KLUCZE_NACZEP]);
    // każda rodzina i każdy zestaw jest na dokładnie jednej stronie
    assert.deepEqual(KLUCZE_NACZEP.flatMap((k) => t.naczepy[k].rodziny).sort(), [...RODZINY].sort());
    assert.deepEqual(KLUCZE_NACZEP.flatMap((k) => t.naczepy[k].zestawy).sort(), ZESTAWY.map((z) => z.id).sort());
    for (const k of KLUCZE_NACZEP) {
      const n = t.naczepy[k];
      for (const id of n.zestawy) assert.ok((n.rodziny as string[]).includes(zestaw(id).rodzina), `${k}: ${id}`);
    }
  }
});

test('liczby w tekstach o naczepach zgadzają się z tabelą zestawów', () => {
  const tony = (k: (typeof KLUCZE_NACZEP)[number]) => PL.naczepy[k].zestawy.map((id) => zestaw(id).ton);
  assert.deepEqual([Math.min(...tony('niskopodwozia')), Math.max(...tony('niskopodwozia'))], [25, 70]);
  assert.deepEqual(tony('vario'), [60, 80]);
  assert.deepEqual([Math.min(...tony('tiefbetty')), Math.max(...tony('tiefbetty'))], [48, 75]);
  assert.deepEqual(tony('kesselbrucke'), [100]);
  assert.equal(PL.naczepy.niskopodwozia.zestawy.length, 6);
  assert.equal(PL.naczepy.tiefbetty.zestawy.length, 3);
  assert.equal(zestaw('kessel').osie, 8);
  assert.deepEqual(zestaw('kessel').szer, [3, 4.8]);
  for (const t of [PL, EN]) {
    assert.equal(t.naczepy.niskopodwozia.znak, '25–70 t');
    assert.equal(t.naczepy.vario.znak, '60–80 t');
    assert.equal(t.naczepy.tiefbetty.znak, '48–75 t');
  }
});

test('ładunki przy naczepach zgadzają się z opisem ładunku („Naczepa: …”)', () => {
  const slowa: Record<string, string> = { niskopodwozia: 'niskopodwozie', tiefbetty: 'tiefbett', kesselbrucke: 'Kesselbrücke' };
  for (const u of USLUGI_PL) {
    const opis = u.dane.find(([a]) => a === 'Naczepa')?.[1] ?? '';
    for (const k of KLUCZE_NACZEP) {
      const jest = (PL.naczepy[k].ladunki as string[]).includes(u.klucz);
      assert.equal(jest, k in slowa && opis.includes(slowa[k]), `${u.klucz} / ${k}: „${opis}”`);
      assert.deepEqual(EN.naczepy[k].ladunki, PL.naczepy[k].ladunki);
    }
  }
});

test('każde zdjęcie użyte na stronie istnieje', () => {
  const pliki = [
    PL.home.foto,
    PL.cta.foto,
    ...PL.home.panele.map((p) => p.foto),
    ...SEKCJE.map((s) => PL.sekcje[s].foto),
    ...KLUCZE_SERWISU.map((k) => PL.serwis[k].foto),
    PL.firmaStrona.jak.foto,
    PL.firmaStrona.pytania.foto,
    PL.wycenaStrona.foto,
    ...USLUGI_PL.flatMap((u) => u.zdjecia.map((z) => z.plik)),
  ];
  for (const p of pliki) assert.ok(OBRAZY[p], `brak zdjęcia ${p}`);
  // w obu językach te same zdjęcia i te same kadry
  const kadry = (t: typeof PL) => JSON.stringify([t.home.foto, t.home.punkt, t.home.panele.map((p) => [p.sekcja, p.foto, p.punkt]), SEKCJE.map((s) => [t.sekcje[s].foto, t.sekcje[s].punkt]), KLUCZE_SERWISU.map((k) => [t.serwis[k].foto, t.serwis[k].punkt]), t.firmaStrona.jak.foto, t.firmaStrona.pytania.foto, t.cta.foto]);
  assert.equal(kadry(EN), kadry(PL));
});

test('strona startowa prowadzi do czterech zakładek, po jednej na panel', () => {
  for (const t of [PL, EN]) assert.deepEqual(t.home.panele.map((p) => p.sekcja), [...SEKCJE]);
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
  assert.equal(PL.piloci.nazwy.length, 3);
  for (const t of [PL, EN]) {
    const pilot = teksty([t.piloci, t.serwis.pilotaz, t.pytaniaStrona]).filter((s) => /pilot|escort/i.test(s)).join(' ');
    assert.ok(!/wysoko|height|4,5|4,7|4\.5|4\.7/.test(pilot), pilot);
  }
});

test('strona nie obiecuje usług, których firma nie potwierdziła', () => {
  // Wzorzec układu (Baumann) ma też montaż, dźwigi i magazynowanie. Tu ich nie ma: dźwig tylko „organizujemy”.
  const wszystko = [...teksty(PL), ...teksty(USLUGI_PL)].join('\n').toLowerCase();
  for (const zle of ['montujemy', 'montaż wykon', 'magazynujemy', 'magazynowani', 'składujemy', 'wynajmujemy', 'wynajem', 'własny dźwig', 'nasze dźwigi', 'nasz dźwig']) assert.ok(!wszystko.includes(zle), zle);
  const all = [...teksty(EN), ...teksty(USLUGI_EN)].join('\n').toLowerCase();
  for (const zle of ['we assemble', 'we install', 'we store', 'warehous', 'crane hire', 'our crane', 'our own crane']) assert.ok(!all.includes(zle), zle);
});

test('twarde spacje: krótkie słowa i jednostki nie zostają na końcu wiersza', async () => {
  const { twarde } = await import('./spacje.ts');
  assert.equal(twarde('Do 300 t i 6,5 m szerokości'), 'Do 300\u00a0t i\u00a06,5\u00a0m szerokości');
  assert.equal(twarde('W Polsce i w całej Europie.'), 'W\u00a0Polsce i\u00a0w\u00a0całej Europie.');
  assert.equal(twarde('2,48 × 2,7 m'), '2,48\u00a0×\u00a02,7\u00a0m');
  assert.equal(twarde('300 ton to dużo'), '300\u00a0ton to dużo');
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
    assert.ok(t.wycena.drobne.length > 20 && t.wycena.wyslij.length > 3 && t.wycenaStrona.haslo.length > 20);
    assert.deepEqual(Object.keys(t.zakladki), [...ZAKLADKI]);
  }
  assert.deepEqual([EN.wycenaStrona.foto, EN.wycenaStrona.punkt], [PL.wycenaStrona.foto, PL.wycenaStrona.punkt]);
  assert.deepEqual(ZAKLADKI.slice(-2), ['wycena', 'kontakt']);
  assert.deepEqual([PLIKI.wycena.pl, PLIKI.wycena.en], ['wycena.html', 'quote.html']);
});
