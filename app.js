/* ==========================================================================
   Sakif Uddin Ahmed — personal website (https://sakifuddin.github.io/)
   © 2026 Sakif Uddin Ahmed. All rights reserved.
   Proprietary code — copying or reusing any part of this script needs
   written permission. See LICENSE.
   ========================================================================== */
(function () {
  'use strict';

  window.__suaReady = true;

  /* ---------- Theme ---------- */
  (function initTheme() {
    var root = document.documentElement;
    var btn = document.getElementById('theme-btn');

    function current() {
      return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function apply(theme, persist) {
      root.setAttribute('data-theme', theme);
      if (btn) btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', theme === 'dark' ? '#0c0a12' : '#f7f2e7');
      if (persist) {
        try { localStorage.setItem('sua-theme', theme); } catch (e) {}
      }
      document.dispatchEvent(new CustomEvent('sua:theme', { detail: theme }));
    }

    apply(current(), false);
    if (btn) {
      btn.addEventListener('click', function () {
        apply(current() === 'dark' ? 'light' : 'dark', true);
      });
    }
  })();

  /* ---------- Header state ---------- */
  (function initHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    function update() {
      header.classList.toggle('scrolled', (window.scrollY || window.pageYOffset) > 10);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
  })();

  /* ---------- Mobile menu ---------- */
  (function initMenu() {
    var btn = document.getElementById('menu-btn');
    var nav = document.getElementById('nav');
    if (!btn || !nav) return;

    function setOpen(open) {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    btn.addEventListener('click', function () {
      setOpen(!nav.classList.contains('open'));
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(e.target) || btn.contains(e.target)) return;
      setOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 960) setOpen(false);
    });
  })();

  /* ---------- Scroll reveal ---------- */
  (function initReveal() {
    var els = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    els.forEach(function (el) { io.observe(el); });

    function showInView() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      els.forEach(function (el) {
        if (el.classList.contains('in')) return;
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.98 && r.bottom > 0) el.classList.add('in');
      });
    }

    requestAnimationFrame(showInView);
    window.addEventListener('load', showInView);
    window.addEventListener('scroll', showInView, { passive: true });
    window.addEventListener('resize', showInView);
    window.addEventListener('beforeprint', function () {
      els.forEach(function (el) { el.classList.add('in'); });
    });
  })();

  /* ---------- Hero signal wave ---------- */
  (function initWave() {
    var canvas = document.getElementById('wave');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var reduced = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
    var w = 0, h = 0, dpr = 1, bars = 0, raf = null, visible = true;
    var t0 = performance.now();
    var colA = '#2b3cf0', colB = '#ff6a3d', colC = '#ffc53d';

    function readColors() {
      var cs = getComputedStyle(document.documentElement);
      colA = cs.getPropertyValue('--cobalt').trim() || colA;
      colB = cs.getPropertyValue('--coral').trim() || colB;
      colC = cs.getPropertyValue('--amber').trim() || colC;
    }

    function resize() {
      var rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bars = Math.max(24, Math.floor(w / 9));
    }

    function roundRect(x, y, bw, bh, r) {
      r = Math.min(r, bw / 2, bh / 2);
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + bw, y, x + bw, y + bh, r);
      ctx.arcTo(x + bw, y + bh, x, y + bh, r);
      ctx.arcTo(x, y + bh, x, y, r);
      ctx.arcTo(x, y, x + bw, y, r);
      ctx.closePath();
    }

    function draw(now) {
      if (!w || !h || !bars) return;
      var t = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);

      var gap = 3;
      var bw = Math.max(2, (w - gap * (bars - 1)) / bars);
      var cy = h / 2;

      var grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, colA);
      grad.addColorStop(0.55, colB);
      grad.addColorStop(1, colC);
      ctx.fillStyle = grad;

      for (var i = 0; i < bars; i++) {
        var x = i * (bw + gap);
        var nx = i / (bars - 1);
        var env = 0.32 + 0.68 * Math.pow(Math.sin(Math.PI * nx), 0.7);
        var base =
          Math.sin(i * 0.55 + t * 1.6) * 0.5 +
          Math.sin(i * 0.21 - t * 1.05) * 0.5 +
          Math.sin(i * 1.37 + t * 2.3) * 0.28;
        var amp = Math.min(1, Math.abs(base) * 0.62 + 0.16) * env;
        var bh = Math.max(2, amp * (h - 8));
        roundRect(x, cy - bh / 2, bw, bh, Math.min(bw / 2, 2));
        ctx.fill();
      }
    }

    function loop(now) {
      if (!visible) { raf = null; return; }
      draw(now);
      raf = requestAnimationFrame(loop);
    }

    function stop() {
      if (raf) { cancelAnimationFrame(raf); raf = null; }
    }

    function start() {
      stop();
      if (reduced.matches) { draw(performance.now()); return; }
      if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    }

    readColors();
    resize();
    start();

    window.addEventListener('resize', function () {
      resize();
      if (reduced.matches) draw(performance.now());
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible = entry.isIntersecting;
          if (visible) start(); else stop();
        });
      }, { threshold: 0 }).observe(canvas);
    }

    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) start(); else stop();
    });

    document.addEventListener('sua:theme', function () {
      readColors();
      if (reduced.matches) draw(performance.now());
    });

    if (reduced.addEventListener) reduced.addEventListener('change', start);
  })();

  /* ---------- Back to top ---------- */
  function scrollPageToTop(event) {
    if (event) event.preventDefault();

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scroll the actual document viewport immediately, then prefer smooth scrolling
    // when motion is allowed. Writing to both document roots covers every browser mode.
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? 'auto' : 'smooth' });

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  document.querySelectorAll('a[href="#top"]').forEach(function (link) {
    link.addEventListener('click', scrollPageToTop);
  });

  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href="#top"]');
    if (link) scrollPageToTop(event);
  });

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
