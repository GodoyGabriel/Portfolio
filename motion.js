(() => {
  if (typeof IntersectionObserver !== 'function' || typeof matchMedia !== 'function') return;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches) return;
  const active = new Set();
  const seen = new WeakSet();
  const targets = document.querySelectorAll('.services h2, .service-grid article, .project-heading, .project-body, .monthly i, .experience-layout h2, .timeline article, .stack, .contact h2, .contact-bottom');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || seen.has(entry.target)) return;
      seen.add(entry.target);
      observer.unobserve(entry.target);
      if (typeof entry.target.animate !== 'function') return;
      const bar = entry.target.matches && entry.target.matches('.monthly i');
      const animation = entry.target.animate(bar
        ? [{ transform: 'scaleX(0)', transformOrigin: 'left' }, { transform: 'scaleX(1)', transformOrigin: 'left' }]
        : [{ transform: 'translateY(6px)' }, { transform: 'translateY(0)' }],
      { duration: bar ? 650 : 550, delay: bar ? Array.from(targets).indexOf(entry.target) % 3 * 80 : 0, easing: 'ease-out' });
      active.add(animation);
      animation.onfinish = () => active.delete(animation);
    });
  }, { threshold: 0.1 });
  targets.forEach(target => observer.observe(target));
  const change = () => {
    if (!preference.matches) return;
    observer.disconnect();
    active.forEach(animation => animation.cancel());
    active.clear();
  };
  if (preference.addEventListener) preference.addEventListener('change', change);
  else if (preference.addListener) preference.addListener(change);
})();
