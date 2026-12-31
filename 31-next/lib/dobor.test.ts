import test from 'node:test';
import assert from 'node:assert/strict';
import { dobierz, pilotDla, zezwolenieDla, type Ladunek } from './dobor.ts';
import { ZESTAWY } from './zestawy.ts';

const l = (dl: number, szer: number, wys: number, masa: number): Ladunek => ({ dl, szer, wys, masa });

test('progi pilotów: rozporządzenie Dz.U. 2023 poz. 2487, § 2 (dopiero przekroczenie, a nie równość)', () => {
  const norma = { dl: 23, szer: 3.2, wys: 4.5, masa: 60 };
  assert.equal(pilotDla(norma), 0);
  assert.equal(pilotDla({ ...norma, dl: 23.1 }), 1);
  assert.equal(pilotDla({ ...norma, szer: 3.21 }), 1);
  assert.equal(pilotDla({ ...norma, wys: 4.51 }), 1);
  assert.equal(pilotDla({ ...norma, masa: 60.1 }), 1);
  const dwa = { dl: 30, szer: 3.6, wys: 4.7, masa: 80 };
  assert.equal(pilotDla(dwa), 1);
  assert.equal(pilotDla({ ...dwa, dl: 30.1 }), 2);
  assert.equal(pilotDla({ ...dwa, szer: 3.61 }), 2);
  assert.equal(pilotDla({ ...dwa, wys: 4.71 }), 2);
  assert.equal(pilotDla({ ...dwa, masa: 80.1 }), 2);
});

test('kategorie zezwoleń: tabela GDDKiA I–V', () => {
  assert.equal(zezwolenieDla({ dl: 16.5, szer: 2.55, wys: 4, masa: 40 }), 'brak');
  assert.equal(zezwolenieDla({ dl: 16.5, szer: 3.2, wys: 4.3, masa: 40 }), 'II');
  assert.equal(zezwolenieDla({ dl: 23, szer: 2.55, wys: 4, masa: 40 }), 'II');
  assert.equal(zezwolenieDla({ dl: 23, szer: 3.4, wys: 4.3, masa: 40 }), 'III-IV');
  assert.equal(zezwolenieDla({ dl: 30, szer: 3, wys: 4.3, masa: 40 }), 'III-IV');
  assert.equal(zezwolenieDla({ dl: 20, szer: 3, wys: 4, masa: 60 }), 'IV');
  assert.equal(zezwolenieDla({ dl: 20, szer: 3, wys: 4, masa: 60.5 }), 'V');
  assert.equal(zezwolenieDla({ dl: 20, szer: 3.5, wys: 4, masa: 38 }), 'V');
  assert.equal(zezwolenieDla({ dl: 20, szer: 3, wys: 4.4, masa: 38 }), 'V');
});

test('zwykłe ładunki jadą zwykłą naczepą i bez zezwolenia', () => {
  const a = dobierz(l(6, 2.4, 2.5, 10));
  assert.deepEqual([a.rodzina, a.zezwolenie, a.pilot], ['firanka', 'brak', 0]);
  const b = dobierz(l(10, 2.45, 2.95, 12));
  assert.deepEqual([b.rodzina, b.zezwolenie, b.pilot], ['mega', 'brak', 0]);
  const c = dobierz(l(15, 2.4, 1.2, 18));
  assert.equal(c.rodzina, 'platforma');
  assert.equal(c.zezwolenie, 'II'); // zestaw dłuższy niż 16,5 m
});

test('ciągnik rolniczy: poszerzana firanka, zezwolenie kat. II, bez pilota', () => {
  const a = dobierz(l(6, 2.9, 2.9, 9));
  assert.deepEqual([a.rodzina, a.zezwolenie, a.pilot], ['firanka-poszerzana', 'II', 0]);
});

test('koparka 22 t: niskopodwozie 4-osiowe, kat. IV, bez pilota', () => {
  const a = dobierz(l(9.5, 3, 3.1, 22));
  assert.deepEqual([a.zestaw?.id, a.wysokosc, a.zezwolenie, a.pilot], ['nisko-4', 4, 'IV', 0]);
});

test('duża koparka 36 t: tiefbett, jeden pilot, bo szerokość przekracza 3,2 m', () => {
  const a = dobierz(l(11, 3.3, 3.3, 36));
  assert.deepEqual([a.zestaw?.id, a.wysokosc, a.zezwolenie, a.pilot], ['tief-4', 4.3, 'IV', 1]);
});

test('kombajn: tiefbett z niższym pokładem, kat. V, jeden pilot', () => {
  const a = dobierz(l(8.5, 3.5, 3.8, 16));
  assert.deepEqual([a.zestaw?.id, a.wysokosc, a.zezwolenie, a.pilot], ['tief-r', 4.7, 'V', 1]);
});

test('dom modułowy szeroki na 4 m: dwóch pilotów', () => {
  const a = dobierz(l(12, 4, 3.4, 15));
  assert.deepEqual([a.rodzina, a.zezwolenie, a.pilot], ['tiefbett', 'V', 2]);
});

test('zbiornik o średnicy 4,2 m: Kesselbrücke, dwóch pilotów', () => {
  const a = dobierz(l(14, 4.2, 4.2, 28));
  assert.deepEqual([a.rodzina, a.wysokosc, a.zezwolenie, a.pilot], ['kesselbrucke', 5, 'V', 2]);
});

test('łopata wiatraka i 150 ton: zestaw dobierany osobno', () => {
  assert.equal(dobierz(l(60, 3.5, 3.5, 14)).rodzina, null);
  const b = dobierz(l(8, 3.5, 3.5, 150));
  assert.deepEqual([b.rodzina, b.poza, b.zezwolenie, b.pilot], [null, false, 'V', 2]);
});

test('ponad 300 t albo ponad 6,5 m: więcej, niż firma podaje jako maksimum', () => {
  assert.equal(dobierz(l(10, 3, 3, 301)).poza, true);
  assert.equal(dobierz(l(10, 6.6, 3, 40)).poza, true);
  assert.equal(dobierz(l(10, 6.5, 3, 300)).poza, false);
});

test('w całym zakresie suwaków: zestaw zawsze uniesie ładunek, a większy ładunek nigdy nie ma łagodniejszych wymagań', () => {
  const waga = { brak: 0, II: 1, 'III-IV': 2, IV: 3, V: 4 } as const;
  let sprawdzone = 0;
  for (const dl of [1, 6, 9.5, 13.6, 14, 16, 20, 29, 31, 60])
    for (const szer of [0.5, 2.4, 2.48, 2.5, 2.9, 3, 3.3, 3.5, 3.6, 4.1, 4.8, 5.8, 6.5, 7])
      for (const wys of [0.5, 2.7, 2.8, 2.95, 3, 3.1, 3.3, 3.9, 4.6, 5])
        for (const masa of [0.5, 10, 24, 25, 32, 33, 45, 48, 60, 70, 75, 80, 100, 101, 300, 301]) {
          const d = dobierz(l(dl, szer, wys, masa));
          sprawdzone += 1;
          if (d.zestaw) assert.ok(d.zestaw.ton >= masa, `${d.zestaw.id} nie uniesie ${masa} t`);
          if (d.rodzina && !d.zestaw) assert.ok(masa <= 24);
          assert.ok(d.wysokosc >= wys);
          // szerszy o 1 m ładunek nie może dostać łagodniejszego zezwolenia
          const w = dobierz(l(dl, szer + 1, wys, masa));
          assert.ok(waga[w.zezwolenie] >= waga[d.zezwolenie], `szerokość ${szer} → ${szer + 1}: ${d.zezwolenie} → ${w.zezwolenie} (dl ${dl}, wys ${wys}, masa ${masa})`);
          assert.ok(w.pilot >= d.pilot || w.poza, `pilot przy szerokości ${szer} → ${szer + 1}`);
        }
  assert.ok(sprawdzone > 20000);
});

test('tabela zestawów zgadza się z obecną stroną firmy', () => {
  assert.equal(ZESTAWY.length, 12);
  assert.deepEqual(ZESTAWY.map((z) => z.ton), [25, 32, 45, 48, 48, 48, 60, 60, 70, 75, 80, 100]);
});
