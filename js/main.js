/* Elektro Peter Anliker AG – Demo-Entwurf von Bleron Mustafa, nicht die offizielle Website */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var head = document.getElementById('kopf');
  var hero = document.querySelector('.hero');
  var heroImg = document.querySelector('.hero-img img');

  /* Kopfzeile: transparent über dem Bild, hell danach; leichter Zoom des Bildes */
  var ticking = false;
  function update() {
    ticking = false;
    var y = window.scrollY;
    var limit = hero ? hero.offsetHeight - head.offsetHeight : -1;
    if (head) head.classList.toggle('is-solid', y > limit);
    if (hero && heroImg && !reduce && y < hero.offsetHeight) {
      heroImg.style.setProperty('--hs', (1 + y / hero.offsetHeight * 0.08).toFixed(4));
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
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

  /* Aktiver Abschnitt in der Navigation */
  var navLinks = document.querySelectorAll('.head-nav a[href^="#"]');
  if ('IntersectionObserver' in window && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + en.target.id;
          a.classList.toggle('is-here', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) {
      var t = document.getElementById(a.getAttribute('href').slice(1));
      if (t) spy.observe(t);
    });
  }

  /* Einblenden beim Scrollen */
  var items = document.querySelectorAll('.reveal, .frame');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
