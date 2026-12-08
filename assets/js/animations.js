/* ============================================================
   ANIMATIONS: dependency-free (replaces GSAP + ScrollTrigger)
   Canvas and Allied

   IntersectionObserver adds .is-visible; CSS transitions in
   animations.css do the motion. Scroll-linked effects (hero
   parallax, desktop showcase) use one rAF-throttled scroll handler.
   ============================================================ */
(function () {
  'use strict';

  var REVEAL = '.reveal-up, .reveal-fade, .reveal-down, .reveal-left, .reveal-right';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(el, delay) {
    if (delay != null) el.style.transitionDelay = delay + 's';
    el.classList.add('is-visible');
  }

  function hasDelayClass(el) {
    return /\breveal-delay-\d\b/.test(el.className);
  }

  // ── REDUCED MOTION: show everything instantly ─────────────────────
  if (reduce) {
    document.querySelectorAll(REVEAL + ', .stagger > *').forEach(function (el) {
      el.classList.add('is-visible');
    });
    return;
  }

  // ── HERO TEXT ENTRANCE ────────────────────────────────────────────
  // Timed stagger after the nav settles (1.15s, 0.18s apart)
  var heroSet = new Set();
  [['.hero__content', 0.18], ['.page-hero__content', 0.15]].forEach(function (cfg) {
    var box = document.querySelector(cfg[0]);
    if (!box) return;
    var els = Array.prototype.slice.call(box.querySelectorAll('.reveal-up, .reveal-fade'));
    els.forEach(function (el) { heroSet.add(el); });
    box.querySelectorAll('*').forEach(function (el) { heroSet.add(el); });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        els.forEach(function (el, i) { show(el, 1.15 + i * cfg[1]); });
      });
    });
  });

  // ── STAGGER GROUPS ────────────────────────────────────────────────
  // Children reveal 0.12s apart when the parent reaches 85% of the viewport
  var staggerChildren = new Set();
  var staggerObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      Array.prototype.forEach.call(entry.target.children, function (child, i) {
        if (!heroSet.has(child)) show(child, i * 0.12);
      });
      staggerObs.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -15% 0px' });

  document.querySelectorAll('.stagger').forEach(function (parent) {
    Array.prototype.forEach.call(parent.children, function (child) {
      if (heroSet.has(child)) return;
      staggerChildren.add(child);
      if (!child.matches(REVEAL)) child.classList.add('stagger-child');
    });
    staggerObs.observe(parent);
  });

  // ── SCROLL REVEALS ────────────────────────────────────────────────
  // Elements entering together are staggered 0.08s apart
  var revealObs = new IntersectionObserver(function (entries) {
    var batch = entries.filter(function (e) { return e.isIntersecting; });
    batch.forEach(function (entry, i) {
      var el = entry.target;
      show(el, hasDelayClass(el) ? null : i * 0.08);
      revealObs.unobserve(el);
    });
  }, { rootMargin: '0px 0px -12% 0px' });

  document.querySelectorAll(REVEAL).forEach(function (el) {
    if (heroSet.has(el) || staggerChildren.has(el)) return;
    revealObs.observe(el);
  });

  // ── TRUST BAR COUNT-UP ────────────────────────────────────────────
  var countObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      countObs.unobserve(el);
      if (el.dataset.countFade) { el.style.opacity = '1'; return; }
      var target = parseFloat(el.dataset.countTo);
      var suffix = el.dataset.countSuffix || '';
      var start = null;
      var step = function (ts) {
        if (start === null) start = ts;
        var t = Math.min((ts - start) / 2000, 1);
        var eased = 1 - (1 - t) * (1 - t); // power2.out
        el.textContent = Math.round(target * eased) + suffix;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { rootMargin: '0px 0px -15% 0px' });

  document.querySelectorAll('.trust-bar__number').forEach(function (el) {
    var raw = el.textContent.trim();
    var num = parseFloat(raw.replace(/[^0-9.]/g, ''));
    if (isNaN(num)) return;
    var suffix = (raw.indexOf('+') !== -1 ? '+' : '') + (raw.indexOf('%') !== -1 ? '%' : '');
    if (num >= 1000) {
      // Year-like numbers just fade in; counting from 0 looks odd
      el.dataset.countFade = '1';
      el.style.opacity = '0';
      el.style.transition = 'opacity 1.2s cubic-bezier(0.33, 1, 0.68, 1)';
    } else {
      el.dataset.countTo = String(num);
      el.dataset.countSuffix = suffix;
      el.textContent = '0' + suffix;
    }
    countObs.observe(el);
  });

  // ── SCROLL-LINKED EFFECTS ─────────────────────────────────────────
  var scrollFns = [];
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      for (var i = 0; i < scrollFns.length; i++) scrollFns[i]();
    });
  }

  // Hero parallax: background drifts from -8% to +8% as the hero scrolls away
  var heroBg = document.querySelector('.hero__bg, .page-hero__bg');
  if (heroBg) {
    var heroSection = heroBg.closest('section') || heroBg.parentElement;
    var parallax = function () {
      var h = heroSection.offsetHeight;
      var y = window.scrollY;
      if (y > h) return;
      var p = Math.max(0, Math.min(1, y / h));
      heroBg.style.transform = 'translate3d(0,' + (-8 + 16 * p) + '%,0)';
    };
    scrollFns.push(parallax);
    parallax();
  }

  // Desktop showcase: sticky pinned panel, vertical scroll drives the
  // horizontal track, progress bar fills, card content fades in per card
  var showcase = document.querySelector('[data-showcase]');
  var track = document.querySelector('.showcase-track');
  var desktop = window.matchMedia('(min-width: 1200px)');
  if (showcase && track) {
    var cards = track.querySelectorAll('.showcase-card');
    var bar = showcase.querySelector('.showcase-progress__bar');
    var dist = 0;
    var snapTimer = null;

    var layout = function () {
      if (desktop.matches && cards.length > 1) {
        dist = track.scrollWidth - window.innerWidth;
        showcase.classList.add('is-pinned');
        showcase.style.height = (window.innerHeight + dist) + 'px';
      } else {
        dist = 0;
        showcase.classList.remove('is-pinned');
        showcase.style.height = '';
        track.style.transform = '';
        cards.forEach(function (c) { c.classList.add('is-active'); });
      }
      update();
    };

    var progress = function () {
      var top = showcase.getBoundingClientRect().top;
      return Math.max(0, Math.min(1, -top / dist));
    };

    var update = function () {
      if (!dist) return;
      var p = progress();
      track.style.transform = 'translate3d(' + (-dist * p) + 'px,0,0)';
      if (bar) bar.style.transform = 'scaleX(' + p + ')';
      var inView = showcase.getBoundingClientRect().top < window.innerHeight * 0.5;
      cards.forEach(function (card, i) {
        var threshold = (i / (cards.length - 1)) * 0.85;
        card.classList.toggle('is-active', inView && p >= threshold - 0.001);
      });
      // Snap to the nearest card once scrolling settles inside the section
      clearTimeout(snapTimer);
      var rect = showcase.getBoundingClientRect();
      if (rect.top < 0 && rect.bottom > window.innerHeight) {
        snapTimer = setTimeout(function () {
          var steps = cards.length - 1;
          var target = Math.round(progress() * steps) / steps;
          var y = window.scrollY + showcase.getBoundingClientRect().top + target * dist;
          if (Math.abs(y - window.scrollY) > 4) window.scrollTo({ top: y, behavior: 'smooth' });
        }, 180);
      }
    };

    scrollFns.push(update);
    window.addEventListener('resize', layout);
    window.addEventListener('load', layout);
    layout();
  }

  if (scrollFns.length) window.addEventListener('scroll', onScroll, { passive: true });
})();
