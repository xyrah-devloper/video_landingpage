/* Scroll reveal: adds staggered fade-up to cards and headings as they enter the viewport. */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var selectors = [
    '.wm-sec-head', '.we-title', '.we-foot', '.we-card', '.curr-card', '.ct-card', '.who-card',
    '.market-card', '.campus-card', '.pillar', '.usp-card', '.step', '.jr-step', '.cert-box',
    '.lg-points li', '.bn-card', '.cohort-band', '.ft-cta'
  ];
  var els = [];
  selectors.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) { if (els.indexOf(el) === -1) els.push(el); });
  });
  els.forEach(function (el) {
    var siblings = el.parentElement ? el.parentElement.children : [el];
    var index = Array.prototype.indexOf.call(siblings, el);
    el.classList.add('mo-reveal');
    el.style.setProperty('--mo-d', Math.min(index, 6) * 90 + 'ms');
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('mo-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();
