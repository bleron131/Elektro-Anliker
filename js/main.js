/* Elektro Peter Anliker AG – Demo-Entwurf von Bleron Mustafa */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var head = document.getElementById('kopf');
  var hero = document.querySelector('.hero');
  var callbar = document.querySelector('.callbar');

  /* ---------- Kopfzeile: transparent über dem Bild, danach hell ---------- */
  if (head && hero && 'IntersectionObserver' in window) {
    var heroWatch = new IntersectionObserver(function (entries) {
      var visible = entries[0].isIntersecting;
      if (callbar) callbar.classList.toggle('is-hidden', visible);
    }, { rootMargin: '-72px 0px 0px 0px' });
    heroWatch.observe(hero);
  } else if (head && !hero) {
    head.classList.add('is-solid');
  }

  /* ---------- Handy-Menü ---------- */
  var menu = document.getElementById('menu');
  var openBtn = document.querySelector('.menu-open');
  if (menu && openBtn && typeof menu.showModal === 'function') {
    openBtn.hidden = false;
    var closeBtn = menu.querySelector('.menu-close');

    var openMenu = function () {
      menu.showModal();
      openBtn.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
    };
    var closeMenu = function () {
      if (menu.open) menu.close();
    };

    openBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    menu.addEventListener('close', function () {
      openBtn.setAttribute('aria-expanded', 'false');
    });
    menu.addEventListener('click', function (event) {
      var link = event.target.closest('a');
      if (!link) return;
      var hash = link.getAttribute('href');
      if (hash && hash.charAt(0) === '#') {
        event.preventDefault();
        closeMenu();
        var target = document.getElementById(hash.slice(1));
        if (target) {
          target.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth' });
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
          if (history.replaceState) history.replaceState(null, '', hash);
        }
      } else {
        closeMenu();
      }
    });
    window.matchMedia('(min-width: 900px)').addEventListener('change', function (e) {
      if (e.matches) closeMenu();
    });
  }


  /* ---------- Wörter einzeln setzen (nur Textknoten, kein innerHTML) ---------- */
  function splitWords(el, masked) {
    var count = 0;
    var walk = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var parts = child.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          parts.forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var w = document.createElement('span');
            w.className = 'w';
            w.textContent = part;
            w.style.setProperty('--i', count++);
            if (masked) {
              var m = document.createElement('span');
              m.className = 'mask';
              m.appendChild(w);
              frag.appendChild(m);
            } else {
              frag.appendChild(w);
            }
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1 && child.tagName !== 'BR') {
          walk(child);
        }
      });
    };
    walk(el);
  }

  var heroTitle = document.querySelector('.hero h1');
  if (heroTitle && !reduce.matches) {
    heroTitle.setAttribute('aria-label', heroTitle.textContent.replace(/­/g, ''));
    splitWords(heroTitle, true);
    Array.prototype.forEach.call(heroTitle.querySelectorAll('.mask'), function (m) { m.setAttribute('aria-hidden', 'true'); });
  }

  /* ---------- Text leuchtet beim Scrollen auf, wie Strom, der fliesst ---------- */
  var lit = document.querySelector('[data-lit]');
  var litWords = [];
  if (lit && !reduce.matches) {
    splitWords(lit, false);
    litWords = Array.prototype.slice.call(lit.querySelectorAll('.w'));
  }

  /* ---------- Hero leicht vergrössern beim Scrollen ---------- */
  var heroImg = document.querySelector('.hero-img');
  var plate = document.querySelector('.hero-plate');
  var ticking = false;
  function onScroll() {
    ticking = false;
    var vh = window.innerHeight;
    if (head && hero) head.classList.toggle('is-solid', window.scrollY > 24);
    if (heroImg && !reduce.matches) {
      var p = Math.min(Math.max(window.scrollY / vh, 0), 1);
      heroImg.style.setProperty('--hs', (1 + p * 0.12).toFixed(4));
      if (plate) plate.style.setProperty('--hy', (p * -40).toFixed(1) + 'px');
    }
    if (litWords.length) {
      var r = lit.getBoundingClientRect();
      var start = vh * 0.85, end = vh * 0.35;
      var prog = Math.min(Math.max((start - r.top) / (start - end + r.height * 0.6), 0), 1);
      var n = Math.round(prog * litWords.length);
      litWords.forEach(function (w, i) { w.classList.toggle('on', i < n); });
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- Leistungen: Liste links zeigt den aktuellen Bereich ---------- */
  var spyLinks = Array.prototype.slice.call(document.querySelectorAll('[data-spy]'));
  if (spyLinks.length && 'IntersectionObserver' in window) {
    var setActive = function (id) {
      spyLinks.forEach(function (a) {
        var on = a.getAttribute('data-spy') === id;
        a.classList.toggle('on', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    };
    setActive(spyLinks[0].getAttribute('data-spy'));
    var spyWatch = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    spyLinks.forEach(function (a) {
      var target = document.getElementById(a.getAttribute('data-spy'));
      if (target) spyWatch.observe(target);
    });
  }

  /* ---------- Prüfung: Schritte schalten ein ---------- */
  var steps = document.querySelectorAll('.step');
  if ('IntersectionObserver' in window && !reduce.matches) {
    var stepWatch = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('on');
      });
    }, { rootMargin: '0px 0px -40% 0px' });
    steps.forEach(function (el) { stepWatch.observe(el); });
  } else {
    steps.forEach(function (el) { el.classList.add('on'); });
  }

  /* ---------- Uhrzeit in Zürich ---------- */
  var clock = document.querySelector('[data-clock]');
  if (clock && window.Intl) {
    var fmt = new Intl.DateTimeFormat('de-CH', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Zurich' });
    var tick = function () { clock.textContent = 'Zürich, ' + fmt.format(new Date()) + ' Uhr – wir sind erreichbar'; };
    tick();
    setInterval(tick, 20000);
  }

  /* ---------- Einblenden beim Scrollen ---------- */
  var items = document.querySelectorAll('.fade');
  if ('IntersectionObserver' in window && !reduce.matches) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        seen.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { seen.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
