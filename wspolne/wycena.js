/* Wspólne dla 5 koncepcji: formularz wyceny i „zostaw numer” z tymi samymi zasadami numeru co na transportgabarytowy.pl,
   liczniki liczb, płynne pojawianie się sekcji i pasek „Zadzwoń / Wycena” na telefonie. Bez bibliotek. */
(function () {
  'use strict';

  var ADRES = 'https://www.transportgabarytowy.pl/wycena.php';
  var MAIL = 'biuro@transportgabarytowy.pl';
  var TEL = '+48781654698';
  // język z <html lang>: „en” → angielskie komunikaty, w każdym innym przypadku po polsku
  var EN = document.documentElement.lang === 'en';

  // ——— numer telefonu: polski 9 cyfr (+48 / 0048 / 48 można dopisać), zagraniczny z „+” albo „00”: 8–15 cyfr ———
  function sprawdzTelefon(v) {
    var s = String(v || '').trim();
    var cyfry = s.replace(/\D/g, '');
    if (!cyfry) return { ok: false, powod: 'pusty', cyfry: 0 };
    var zagr = /^(\+|00)/.test(s);
    if (zagr) {
      var bez = s.charAt(0) === '+' ? cyfry : cyfry.slice(2);
      if (bez.indexOf('48') === 0) return polski(bez.slice(2));
      return bez.length >= 8 && bez.length <= 15 ? { ok: true, cyfry: bez.length } : { ok: false, powod: 'zagraniczny', cyfry: bez.length };
    }
    if (cyfry.length === 11 && cyfry.indexOf('48') === 0) return polski(cyfry.slice(2));
    return polski(cyfry);
  }
  function polski(c) {
    if (c.length === 9) return { ok: true, cyfry: 9 };
    return { ok: false, powod: c.length < 9 ? 'zaMalo' : 'zaDuzo', cyfry: c.length };
  }
  function formatuj(v) {
    var s = String(v || '').trim();
    var c = s.replace(/\D/g, '');
    if (!/^(\+|00)/.test(s) && c.length === 9) return c.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
    return s;
  }
  function bladTekst(st) {
    if (st.powod === 'pusty') return EN ? 'Enter a phone number – we will call you back with a quote.' : 'Podaj numer telefonu – oddzwonimy z wyceną.';
    if (st.powod === 'zaMalo') return EN ? 'Too few digits: ' + st.cyfry + ' of 9. Enter the whole number, e.g. 600 100 200.' : 'Numer ma za mało cyfr: ' + st.cyfry + ' z 9. Wpisz cały numer, np. 600 100 200.';
    if (st.powod === 'zaDuzo') return EN ? 'Too many digits: ' + st.cyfry + ' instead of 9. Check for a typo.' : 'Numer ma za dużo cyfr: ' + st.cyfry + ' zamiast 9. Sprawdź, czy nie ma literówki.';
    return EN ? 'Enter a foreign number with the country code, e.g. +49 30 1234567.' : 'Numer zagraniczny wpisz z kierunkowym, np. +49 30 1234567.';
  }

  function infoPod(input) {
    var id = (input.id || ('tel' + Math.random().toString(36).slice(2))) + '-info';
    var p = document.getElementById(id);
    if (!p) {
      p = document.createElement('p');
      p.id = id;
      p.className = 'w-info';
      p.setAttribute('aria-live', 'polite');
      var miejsce = input.closest('.w-wiersz') || input;
      miejsce.parentNode.insertBefore(p, miejsce.nextSibling);
      input.setAttribute('aria-describedby', id);
    }
    return p;
  }

  function podpowiedz(input, blad) {
    var p = infoPod(input);
    var v = input.value;
    var st = sprawdzTelefon(v);
    input.classList.toggle('zle', !!blad);
    if (blad) {
      input.setAttribute('aria-invalid', 'true');
      p.className = 'w-info w-info--blad';
      p.setAttribute('role', 'alert');
      p.textContent = blad;
      return;
    }
    input.removeAttribute('aria-invalid');
    p.removeAttribute('role');
    if (st.ok) { p.className = 'w-info w-info--ok'; p.textContent = EN ? '✓ Number looks good' : '✓ Numer w porządku'; return; }
    var c = String(v).replace(/\D/g, '').length;
    if (c && !/^\s*(\+|00)/.test(v)) { p.className = 'w-info'; p.textContent = EN ? c + ' of 9 digits' : c + ' z 9 cyfr'; return; }
    p.className = 'w-info';
    p.textContent = EN ? '9 digits, e.g. 600 100 200. Foreign number with the country code (+49 …).' : '9 cyfr, np. 600 100 200. Numer zagraniczny z kierunkowym (+49 …).';
  }

  function pokazPole(el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(function () { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }, 250);
  }

  function dane(form) {
    var o = { jezyk: EN ? 'en' : 'pl', zrodlo: document.title };
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.type === 'submit') return;
      if ((el.type === 'radio' || el.type === 'checkbox') && !el.checked) return;
      o[el.name] = el.value;
    });
    return o;
  }

  function mailto(o) {
    var linie = Object.keys(o).filter(function (k) { return o[k] && k !== 'www' && k !== 'zrodlo'; })
      .map(function (k) { return k + ': ' + o[k]; });
    return 'mailto:' + MAIL + '?subject=' + encodeURIComponent((EN ? 'Quote: ' : 'Wycena: ') + (o.opis || o.rodzaj || o.telefon)) + '&body=' + encodeURIComponent(linie.join('\n'));
  }

  function podlacz(form) {
    var tel = form.querySelector('[name="telefon"]');
    if (!tel) return;
    form.setAttribute('novalidate', '');
    tel.setAttribute('inputmode', 'tel');
    tel.setAttribute('autocomplete', 'tel');
    podpowiedz(tel, '');
    tel.addEventListener('input', function () {
      podpowiedz(tel, tel.classList.contains('zle') && !sprawdzTelefon(tel.value).ok ? bladTekst(sprawdzTelefon(tel.value)) : '');
    });
    tel.addEventListener('blur', function () {
      tel.value = formatuj(tel.value);
      var st = sprawdzTelefon(tel.value);
      podpowiedz(tel, tel.value && !st.ok ? bladTekst(st) : '');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var st = sprawdzTelefon(tel.value);
      if (!st.ok) { podpowiedz(tel, bladTekst(st)); pokazPole(tel); return; }
      var o = dane(form);
      var btn = form.querySelector('[type="submit"]');
      if (btn) { btn.disabled = true; btn.dataset.tekst = btn.textContent; btn.textContent = EN ? 'Sending…' : 'Wysyłam…'; }
      // odpowiedzi serwera nie widać z innej domeny (no-cors) – zapytanie i tak trafia do biura
      fetch(ADRES, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(o) })
        .then(function () { gotowe(form, o); })
        .catch(function () {
          if (btn) { btn.disabled = false; btn.textContent = btn.dataset.tekst; }
          var p = form.querySelector('.w-wynik') || form.appendChild(Object.assign(document.createElement('p'), { className: 'w-wynik' }));
          p.innerHTML = EN ? 'Could not send the request. <a href="' + mailto(o) + '">Send by e-mail</a> or call: <a href="tel:' + TEL + '">781 654 698</a>.' : 'Nie udało się wysłać. <a href="' + mailto(o) + '">Wyślij e-mailem</a> albo zadzwoń: <a href="tel:' + TEL + '">781 654 698</a>.';
        });
    });
  }

  function gotowe(form, o) {
    var box = document.createElement('div');
    box.className = 'w-dzieki';
    box.setAttribute('role', 'status');
    box.innerHTML = (EN ? '<b>Thank you!</b><p>We will call you back on <strong></strong> with the quote.</p>' : '<b>Dziękujemy!</b><p>Oddzwonimy na numer <strong></strong> z wyceną.</p>') +
      '<button type="button" class="w-jeszcze">' + (EN ? 'Send another request' : 'Wyślij kolejne zapytanie') + '</button>';
    box.querySelector('strong').textContent = o.telefon;
    form.hidden = true;
    form.parentNode.insertBefore(box, form.nextSibling);
    box.querySelector('.w-jeszcze').addEventListener('click', function () {
      form.reset();
      var btn = form.querySelector('[type="submit"]');
      if (btn) { btn.disabled = false; btn.textContent = btn.dataset.tekst; }
      var tel = form.querySelector('[name="telefon"]');
      if (tel) podpowiedz(tel, '');
      box.remove();
      form.hidden = false;
    });
  }

  // ——— liczniki: <b data-licz="300" data-po=" t">0</b> ———
  function liczniki() {
    var els = document.querySelectorAll('[data-licz]');
    if (!els.length) return;
    var cicho = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function start(el) {
      var cel = parseFloat(String(el.getAttribute('data-licz')).replace(',', '.'));
      var miejsca = (String(el.getAttribute('data-licz')).split(/[.,]/)[1] || '').length;
      var po = el.getAttribute('data-po') || '';
      var od = 0;
      var t0 = null;
      function krok(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / 1400);
        var e = 1 - Math.pow(1 - p, 3);
        var v = od + (cel - od) * e;
        el.textContent = v.toFixed(miejsca).replace('.', ',') + po;
        if (p < 1) requestAnimationFrame(krok);
      }
      if (cicho) { el.textContent = String(cel.toFixed(miejsca)).replace('.', ',') + po; return; }
      requestAnimationFrame(krok);
    }
    if (!('IntersectionObserver' in window)) { Array.prototype.forEach.call(els, start); return; }
    var io = new IntersectionObserver(function (wpisy) {
      wpisy.forEach(function (w) { if (w.isIntersecting) { io.unobserve(w.target); start(w.target); } });
    }, { threshold: 0.4 });
    Array.prototype.forEach.call(els, function (el) { io.observe(el); });
  }

  // ——— płynne pojawianie się: class="odslon" ———
  function odslony() {
    var els = document.querySelectorAll('.odslon');
    if (!('IntersectionObserver' in window)) { Array.prototype.forEach.call(els, function (e) { e.classList.add('widac'); }); return; }
    var io = new IntersectionObserver(function (wpisy) {
      wpisy.forEach(function (w) { if (w.isIntersecting) { io.unobserve(w.target); w.target.classList.add('widac'); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    Array.prototype.forEach.call(els, function (el) { io.observe(el); });
  }

  // ——— pasek na telefonie ———
  function pasek() {
    if (document.querySelector('.w-pasek') || document.body.hasAttribute('data-bez-paska')) return;
    var cel = document.body.getAttribute('data-wycena-href') || '#wycena';
    var d = document.createElement('div');
    d.className = 'w-pasek';
    d.innerHTML = '<a class="w-pasek-tel" href="tel:' + TEL + '">' + (EN ? 'Call' : 'Zadzwoń') + '</a><a class="w-pasek-wyc" href="' + cel + '">' + (EN ? 'Free quote' : 'Darmowa wycena') + '</a>';
    document.body.appendChild(d);
  }

  // „Zapytaj o ten zestaw / o taki transport”: link do #wycena wpisuje nazwę do formularza
  function zapytaj() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-zapytaj]');
      if (!a) return;
      var co = a.getAttribute('data-zapytaj');
      if (!co) {
        var karta = a.closest('article, figure, .card, .row');
        var h = karta && karta.querySelector('h3, b');
        co = h ? h.textContent.trim() : '';
      }
      var form = document.querySelector('#wycena form[data-wycena]');
      if (form && form.opis && co) form.opis.value = co;
    });
  }

  function init() {
    var odslon = document.body.getAttribute('data-odslon');
    if (odslon) Array.prototype.forEach.call(document.querySelectorAll(odslon), function (el) { el.classList.add('odslon'); });
    zapytaj();
    Array.prototype.forEach.call(document.querySelectorAll('form[data-wycena]'), podlacz);
    liczniki();
    odslony();
    pasek();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.TGWycena = { sprawdzTelefon: sprawdzTelefon, formatuj: formatuj };
})();
