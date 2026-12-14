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
      head.classList.toggle('is-solid', !visible);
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
    window.matchMedia('(min-width: 960px)').addEventListener('change', function (e) {
      if (e.matches) closeMenu();
    });
  }

  /* ---------- Verteiler: Leistungen als Register (Tabs) ---------- */
  var rail = document.querySelector('.rail');
  if (rail) {
    var tabs = Array.prototype.slice.call(rail.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (tab) {
      return document.getElementById(tab.getAttribute('aria-controls'));
    });
    rail.hidden = false;

    var select = function (index, focus) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute('aria-selected', on ? 'true' : 'false');
        tab.tabIndex = on ? 0 : -1;
        panels[i].hidden = !on;
      });
      if (focus) tabs[index].focus();
    };

    panels.forEach(function (panel) { panel.tabIndex = 0; });
    select(0, false);

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(i, false); });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (i + 1) % tabs.length;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          event.preventDefault();
          select(next, true);
        }
      });
    });
  }

  /* ---------- Einblenden beim Scrollen ---------- */
  var items = document.querySelectorAll('.reveal, .circuit, .band');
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
