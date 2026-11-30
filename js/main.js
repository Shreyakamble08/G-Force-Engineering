/* Page interactions: testimonial slider and project filters. */
(function () {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-slider]').forEach((slider) => {
    const slides = [...slider.querySelectorAll('[data-slide]')];
    let index = 0;
    let paused = false;
    const show = (i) => {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, n) => { s.hidden = n !== index; });
    };
    slider.querySelector('[data-prev]').addEventListener('click', () => show(index - 1));
    slider.querySelector('[data-next]').addEventListener('click', () => show(index + 1));
    ['mouseenter', 'focusin'].forEach((e) => slider.addEventListener(e, () => { paused = true; }));
    ['mouseleave', 'focusout'].forEach((e) => slider.addEventListener(e, () => { paused = false; }));
    if (!reduced) setInterval(() => { if (!paused) show(index + 1); }, 7000);
    show(0);
  });

  const buttons = document.querySelectorAll('[data-filter]');
  buttons.forEach((button) => button.addEventListener('click', () => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', b === button));
    document.querySelectorAll('[data-category]').forEach((card) => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
    });
  }));
})();
