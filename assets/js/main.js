/* NOVA – small helper script.
   (Bootstrap's own script handles the mobile menu and the FAQ accordion.) */
(function () {
  'use strict';

  /* 1. Sticky header: after scrolling 300px, the slim fixed header slides down */
  var fixedHeader = document.querySelector('.site-header--fixed');
  if (fixedHeader) {
    var ticking = false;
    var update = function () {
      var scrolled = window.pageYOffset > 300;
      fixedHeader.classList.toggle('is-visible', scrolled);
      fixedHeader.setAttribute('aria-hidden', scrolled ? 'false' : 'true');
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* 2. Fade-up animation for anything with data-reveal */
  var items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  items.forEach(function (el) { observer.observe(el); });
})();
