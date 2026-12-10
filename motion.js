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

// Layered hero visual: back plate, photo, glow and floating chips move
// at different depths with the pointer, like stacked image layers.
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var img = document.querySelector('.hero-photo');
  if (!img || !img.parentNode) return;
  var wrap = document.createElement('div');
  wrap.className = 'hero-visual';
  img.parentNode.insertBefore(wrap, img);
  var back = document.createElement('div'); back.className = 'hero-layer hero-layer-back'; back.dataset.depth = '6';
  var glow = document.createElement('div'); glow.className = 'hero-layer hero-layer-glow'; glow.dataset.depth = '14';
  img.dataset.depth = '10';
  wrap.appendChild(back); wrap.appendChild(img);
  wrap.appendChild(glow);
  var layers = wrap.querySelectorAll('[data-depth]');
  var hovering = false;
  // Idle drift: layers breathe slowly even without the pointer.
  (function drift(t) {
    if (!hovering) {
      var x = Math.sin(t / 2600) * 0.35;
      var y = Math.cos(t / 3400) * 0.3;
      layers.forEach(function (el) {
        var d = parseFloat(el.dataset.depth);
        el.style.transform = 'translate3d(' + (-x * d) + 'px,' + (-y * d) + 'px,0)';
      });
      wrap.style.transform = 'perspective(900px) rotateY(' + (x * 3) + 'deg) rotateX(' + (-y * 3) + 'deg)';
    }
    requestAnimationFrame(drift);
  })(0);
  var raf = null;
  wrap.addEventListener('pointermove', function (e) {
    hovering = true;
    var r = wrap.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - 0.5;
    var y = (e.clientY - r.top) / r.height - 0.5;
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function () {
      layers.forEach(function (el) {
        var d = parseFloat(el.dataset.depth);
        el.style.transform = 'translate3d(' + (-x * d) + 'px,' + (-y * d) + 'px,0)';
      });
      wrap.style.transform = 'perspective(900px) rotateY(' + (x * 4) + 'deg) rotateX(' + (-y * 4) + 'deg)';
    });
  });
  wrap.addEventListener('pointerleave', function () {
    hovering = false;
    layers.forEach(function (el) { el.style.transform = ''; });
    wrap.style.transform = '';
  });
})();
