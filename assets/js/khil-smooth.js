/* ==========================================================================
   KHIL SMOOTH ANIMATIONS - replaces assets/js/home-aos.js
   (keep a backup of home-aos.js; if it contained anything besides AOS init
    and the stat counters, copy that part in here)
   Load with:  <script defer src="assets/js/khil-smooth.js"></script>
   Must come AFTER aos.js and odometer.js.
   ========================================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Start AOS only AFTER the preloader has lifted ---------- */
  function preloaderDone() {
    var p = document.getElementById('khil-preloader');
    return !p ||
      document.documentElement.classList.contains('preloader-bypassed') ||
      document.body.classList.contains('loaded') ||
      p.classList.contains('khil-preloader-fade') ||
      getComputedStyle(p).display === 'none';
  }

  function startAOS() {
    if (!window.AOS) return;
    AOS.init({
      once: true,                       // never re-hide on scroll up (flicker fix)
      offset: 80,
      duration: 1200,
      easing: 'ease-out-cubic',
      disable: reduce                   // reduced-motion users see everything instantly
    });
    window.addEventListener('load', function () { AOS.refreshHard(); });
  }

  var waited = 0;
  var timer = setInterval(function () {
    waited += 80;
    if (preloaderDone() || waited > 8000) {
      clearInterval(timer);
      setTimeout(startAOS, 300);        // begin while the preloader is fading
    }
  }, 80);

  /* ---------- 2. After an element has animated in, hand it back to your
                    normal CSS so hover effects don't inherit AOS delays ---------- */
  document.addEventListener('aos:in', function (e) {
    var el = e.detail;
    if (!el || el.querySelector('.stat-counter')) return;
    var delay = parseInt(el.getAttribute('data-aos-delay'), 10) || 0;
    setTimeout(function () {
      el.removeAttribute('data-aos');
      el.removeAttribute('data-aos-delay');
    }, delay + 1500);
  });

  /* ---------- 3. Stat counters (count up when visible) ---------- */
  function format(n, el) {
    return el.getAttribute('data-format') === 'comma'
      ? n.toLocaleString('en-US') : String(n);
  }

  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    if (reduce) { el.textContent = format(target, el); return; }
    var dur = 2000, start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);     // expo-out
      el.textContent = format(Math.round(target * eased), el);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initCounters() {
    var els = document.querySelectorAll('.stat-counter[data-count]');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(countUp);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        countUp(en.target);
      });
    }, { threshold: 0.4 });
    els.forEach(function (el) { io.observe(el); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCounters);
  } else {
    initCounters();
  }
})();