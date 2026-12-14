/* Elektro Peter Anliker AG – Vorschau V4, Demo-Entwurf von Bleron Mustafa */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var head = document.getElementById('kopf');
  var hero = document.querySelector('.hero');
  var photo = document.querySelector('.hero-photo img');
  var callbar = document.querySelector('.callbar');

  /* Buchstaben des Namens einzeln (nur textContent) */
  var letters = document.querySelector('.hero-letters');
  if (letters && !reduce) {
    var word = letters.textContent;
    letters.textContent = '';
    for (var i = 0; i < word.length; i++) {
      var l = document.createElement('span');
      l.className = 'l';
      l.textContent = word.charAt(i);
      l.style.setProperty('--i', i);
      letters.appendChild(l);
    }
  }

  /* Name füllt die Breite genau aus */
  var heroWord = document.querySelector('.hero-word');
  function fit() {
    if (!heroWord || !letters) return;
    heroWord.style.setProperty('--fit', '100px');
    var avail = heroWord.clientWidth;
    var w = letters.scrollWidth;
    var size = 100 * avail / w * 0.995;
    var max = window.innerHeight * 0.46;
    heroWord.style.setProperty('--fit', Math.min(size, max).toFixed(1) + 'px');
  }
  fit();
  window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  /* Scrollen: Kopfzeile, Foto-Zoom, Anrufleiste */
  var ticking = false;
  function update() {
    ticking = false;
    var y = window.scrollY;
    if (head) head.classList.toggle('is-solid', y > 24);
    if (hero) {
      var h = hero.offsetHeight;
      if (photo && !reduce) {
        var p = Math.min(y / h, 1);
        photo.style.setProperty('--hs', (1.06 - p * 0.06 + p * p * 0.1).toFixed(4));
      }
      if (callbar) callbar.classList.toggle('is-hidden', y < h * 0.6);
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  update();

  /* Menü */
  var menu = document.getElementById('menu');
  var openBtn = document.querySelector('.head-menu');
  if (menu && openBtn && typeof menu.showModal === 'function') {
    openBtn.hidden = false;
    var closeBtn = menu.querySelector('.menu-close');
    openBtn.addEventListener('click', function () {
      menu.showModal();
      openBtn.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
    });
    closeBtn.addEventListener('click', function () { menu.close(); });
    menu.addEventListener('close', function () { openBtn.setAttribute('aria-expanded', 'false'); });
    menu.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a) return;
      var href = a.getAttribute('href');
      if (href.charAt(0) !== '#') { menu.close(); return; }
      e.preventDefault();
      menu.close();
      var t = document.getElementById(href.slice(1));
      if (t) {
        t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
        t.setAttribute('tabindex', '-1');
        t.focus({ preventScroll: true });
      }
    });
  }

  /* Einblenden */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
