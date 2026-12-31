import test from 'node:test';
import assert from 'node:assert/strict';
import { bladTekst, formatuj, licznik, mailto, sprawdzTelefon } from './kontakt.ts';

test('polski numer: 9 cyfr, także z kierunkowym i kreskami', () => {
  for (const v of ['600100200', '600 100 200', '600-100-200', '+48 600 100 200', '0048600100200', '48 600 100 200']) assert.ok(sprawdzTelefon(v).ok, v);
  for (const [v, powod] of [['', 'pusty'], ['abc', 'pusty'], ['600 100 20', 'zaMalo'], ['600 100 2000', 'zaDuzo'], ['+48 600 100 20', 'zaMalo']] as const) {
    assert.deepEqual([sprawdzTelefon(v).ok, sprawdzTelefon(v).powod], [false, powod], v);
  }
});

test('zagraniczny numer przechodzi tylko z kierunkowym', () => {
  for (const v of ['+49 30 1234567', '0049 30 1234567', '+44 7700 900123']) assert.ok(sprawdzTelefon(v).ok, v);
  assert.equal(sprawdzTelefon('+49 30').powod, 'zagraniczny');
  assert.equal(sprawdzTelefon('07700 900123').ok, false);
  assert.match(bladTekst(sprawdzTelefon('07700 900123'), true), /country code/);
  assert.match(bladTekst(sprawdzTelefon('07700 900123'), false), /z kierunkowym/);
});

test('licznik cyfr i zapis numeru', () => {
  assert.equal(licznik('600 10', false), '5 z 9');
  for (const v of ['', '+49 30', '0049', '600 100 2000']) assert.equal(licznik(v, false), '', v);
  assert.equal(licznik('600 10', true), '');
  assert.equal(formatuj('600100200'), '600 100 200');
  assert.equal(formatuj('+49301234567'), '+49301234567');
});

test('mail awaryjny ma temat, numer i wymiary, a nie ma pól technicznych', () => {
  const m = new URL(mailto({ jezyk: 'pl', www: '', telefon: '600 100 200', opis: 'Prośba o telefon: Jachty i łodzie', dlugosc: '12', uwagi: 'Wysłano ze strony x' }));
  assert.equal(m.pathname, 'biuro@transportgabarytowy.pl');
  assert.equal(m.searchParams.get('subject'), 'Prośba o telefon: Jachty i łodzie');
  assert.equal(m.searchParams.get('body'), 'Telefon: 600 100 200\nDługość (m): 12\nWysłano ze strony x');
});

test('wymiary przykładu przechodzą w adresie do konfiguratora bez zmian', async () => {
  const { doAdresu, zAdresu } = await import('./link.ts');
  const { USLUGI_PL } = await import('./uslugi-pl.ts');
  for (const u of USLUGI_PL) {
    const { nazwa: _n, ...l } = u.przyklad;
    assert.deepEqual(zAdresu(doAdresu({ ...l, ksztalt: 'zbiornik' })), { ...l, ksztalt: 'zbiornik' }, u.klucz);
  }
  assert.equal(zAdresu(''), null);
  assert.equal(zAdresu('?dl=abc&szer=3&wys=3&masa=2'), null);
});

test('mail awaryjny z wyceny: trasa i kontakt, a gdy nie ma opisu ładunku, temat mówi, o co chodzi', () => {
  const m = new URL(mailto({ jezyk: 'pl', www: '', telefon: '600 100 200', opis: '', zaladunek: 'Kraków', rozladunek: 'Hamburg', termin: '15.01.2027', imie: 'Jan Kowalski', email: 'jan@firma.pl', waga: '20', uwagi: 'Wysłano ze strony x' }));
  assert.equal(m.searchParams.get('subject'), 'Zapytanie o wycenę');
  assert.equal(m.searchParams.get('body'), 'Telefon: 600 100 200\nImię i nazwisko: Jan Kowalski\nE-mail: jan@firma.pl\nSkąd: Kraków\nDokąd: Hamburg\nData załadunku: 15.01.2027\nMasa (t): 20\nWysłano ze strony x');
});
