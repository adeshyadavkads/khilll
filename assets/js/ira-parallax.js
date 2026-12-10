/**
 * Kamat Hotels (India) Ltd. - IRA Banner Scroll Parallax Controller
 * Ultra-smooth, GPU-accelerated scroll parallax effect for the IRA by Orchid Hotels showcase image.
 * Preserves 100% visual fidelity, framing, and aspect ratio of the original design.
 */
(function () {
  'use strict';

  function initIraParallax() {
    var section = document.getElementById('iraBannerSection') || document.querySelector('.banner-bg-attach-agency');
    var parallaxImg = document.getElementById('iraParallaxImg') || (section ? section.querySelector('.ira-parallax-img') : null);

    if (!section || !parallaxImg) return;

    // Respect accessibility settings
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      parallaxImg.style.transform = 'translate3d(0, 0, 0)';
      return;
    }

    var isVisible = false;
    var animFrameId = null;
    var currentY = 0;
    var targetY = 0;

    // Travel range in pixels (subtle luxury depth without clipping)
    var maxTranslate = 42;

    function calculateTarget() {
      var rect = section.getBoundingClientRect();
      var winHeight = window.innerHeight || document.documentElement.clientHeight;

      // Distance from center of section to center of screen
      var sectionCenter = rect.top + rect.height / 2;
      var screenCenter = winHeight / 2;
      var distance = sectionCenter - screenCenter;

      // Total range from entering bottom to leaving top
      var totalRange = (winHeight + rect.height) / 2;

      // Normalized progress clamped between -1 and +1
      var progress = distance / totalRange;
      if (progress < -1) progress = -1;
      if (progress > 1) progress = 1;

      // Target parallax offset:
      // When scrolling down, section moves up (progress becomes negative),
      // image glides smoothly in opposite direction to create depth
      targetY = progress * maxTranslate;
    }

    function renderLoop() {
      if (!isVisible) {
        animFrameId = null;
        return;
      }

      // Smooth linear interpolation (lerp) for silky cinematic feel
      var diff = targetY - currentY;
      if (Math.abs(diff) > 0.05) {
        currentY += diff * 0.12;
      } else {
        currentY = targetY;
      }

      parallaxImg.style.transform = 'translate3d(0, ' + currentY.toFixed(2) + 'px, 0)';

      // Keep running while moving or visible
      animFrameId = window.requestAnimationFrame(renderLoop);
    }

    function startLoop() {
      if (!animFrameId) {
        animFrameId = window.requestAnimationFrame(renderLoop);
      }
    }

    function onScroll() {
      calculateTarget();
      if (isVisible) {
        startLoop();
      }
    }

    // IntersectionObserver to sleep when out of viewport
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            calculateTarget();
            startLoop();
          } else if (animFrameId) {
            window.cancelAnimationFrame(animFrameId);
            animFrameId = null;
          }
        });
      }, {
        rootMargin: '100px 0px 100px 0px',
        threshold: 0
      });

      observer.observe(section);
    } else {
      isVisible = true;
      startLoop();
    }

    // Scroll listeners
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    // Lenis smooth scroll integration if present
    if (window.lenis && typeof window.lenis.on === 'function') {
      window.lenis.on('scroll', onScroll);
    }

    // Initial position calculation
    calculateTarget();
    currentY = targetY;
    parallaxImg.style.transform = 'translate3d(0, ' + currentY.toFixed(2) + 'px, 0)';
    startLoop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIraParallax);
  } else {
    initIraParallax();
  }
})();
