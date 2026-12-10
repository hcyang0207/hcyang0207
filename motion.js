// Gentle scroll reveal only. Nothing is hidden in the initial viewport,
// and a fallback reveals everything so content can never stay covered.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var targets = Array.prototype.slice.call(document.querySelectorAll(
    '.story-step, .highlight-item, .compact-project-item, .domain-card,' +
    '.pub-card, .lecture-card, .project-showcase-card, .contact-option-card'
  )).filter(function (el) {
    return el.getBoundingClientRect().top > window.innerHeight * 0.9;
  });
  targets.forEach(function (el) { el.classList.add('reveal'); });
  function show(el) { el.classList.add('revealed'); }
  if (!('IntersectionObserver' in window)) { targets.forEach(show); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px 80px 0px' });
  targets.forEach(function (el) { io.observe(el); });
  setTimeout(function () { targets.forEach(show); }, 2500);
})();
