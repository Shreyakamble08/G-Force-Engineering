/* Scroll reveal. Content stays visible without IntersectionObserver or with reduced motion. */
(function () {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });

  const watch = (el) => { el.classList.add('reveal'); observer.observe(el); };
  document.querySelectorAll('[data-reveal]').forEach(watch);
  document.querySelectorAll('[data-stagger]').forEach((group) => {
    [...group.children].forEach((child, i) => {
      child.style.transitionDelay = `${(i % 6) * 80}ms`;
      child.addEventListener('transitionend', () => { child.style.transitionDelay = ''; }, { once: true });
      watch(child);
    });
  });
})();
