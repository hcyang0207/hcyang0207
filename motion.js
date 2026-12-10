// Gentle scroll reveal + subtle photo parallax. Respects reduced-motion.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var targets = document.querySelectorAll(
    'section .section-label, section .section-title, section .section-subtitle,' +
    '.story-step, .highlight-item, .compact-project-item, .domain-card,' +
    '.pub-card, .lecture-card, .project-showcase-card, .contact-option-card,' +
    '.hero-photo, .story-photo, .about-photo, .metric-card'
  );
  targets.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = (i % 3) * 70 + 'ms';
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  targets.forEach(function (el) { io.observe(el); });

  var photos = document.querySelectorAll('.hero-photo, .story-photo');
  var ticking = false;
  function parallax() {
    photos.forEach(function (img) {
      var r = img.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      var offset = (r.top + r.height / 2 - window.innerHeight / 2) * -0.03;
      img.style.transform = 'translateY(' + offset.toFixed(1) + 'px) scale(1.04)';
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(parallax); }
  }, { passive: true });
  parallax();
})();
