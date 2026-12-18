// Zakładki dla wszystkich pięciu koncepcji: pokazuje jedną sekcję naraz, wybraną adresem z # (np. #tabor).
// Bez menu rozwijanych i bez harmonijek. Działa na każdej stronie, która ma [data-panel] i linki [data-zakladka].
(function () {
  'use strict';
  var panele = Array.prototype.slice.call(document.querySelectorAll('[data-panel]'));
  var linki = Array.prototype.slice.call(document.querySelectorAll('[data-zakladka]'));
  var pasek = document.querySelector('[data-pasek]');
  var glowna = document.querySelector('[data-glowna]');
  if (!panele.length) return;

  function wysokoscPaska() {
    return pasek ? pasek.offsetHeight : 0;
  }

  function pokazZakladke() {
    var nazwa = decodeURIComponent((location.hash || '').slice(1));
    var wybrana = panele.filter(function (p) { return p.id === nazwa; })[0] || panele[0];
    panele.forEach(function (p) { p.hidden = p !== wybrana; });
    linki.forEach(function (a) {
      if (a.getAttribute('href') === '#' + wybrana.id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    return wybrana;
  }

  function naGore() {
    var cel = glowna || panele[0].parentNode;
    var y = cel.getBoundingClientRect().top + window.pageYOffset - wysokoscPaska() - 8;
    window.scrollTo(0, Math.max(0, y));
  }

  window.addEventListener('hashchange', function () {
    if (location.hash === '#top') { window.scrollTo(0, 0); return; }
    pokazZakladke();
    naGore();
  });

  pokazZakladke();
  if (location.hash && location.hash !== '#top') requestAnimationFrame(naGore);
})();
