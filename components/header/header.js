/* Header behaviour. Called by js/components.js after header.html is in the DOM. */
window.initHeader = function (root) {
  if (root.dataset.ready) return;          // never bind listeners twice
  root.dataset.ready = 'true';

  const menu = root.querySelector('#nav-menu');
  const toggle = root.querySelector('#menu-toggle');
  const dropdown = root.querySelector('.has-dropdown');
  const dropButton = root.querySelector('.drop-toggle');

  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.innerHTML = `<i class="fa-solid fa-${open ? 'xmark' : 'bars'}"></i>`;
  };
  const setDropdown = (open) => {
    dropdown.classList.toggle('open', open);
    dropButton.setAttribute('aria-expanded', open);
  };

  toggle.addEventListener('click', (e) => { e.stopPropagation(); setMenu(!menu.classList.contains('open')); });
  dropButton.addEventListener('click', () => setDropdown(!dropdown.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', (e) => {
    if (!e.composedPath().includes(root)) { setMenu(false); setDropdown(false); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { setMenu(false); setDropdown(false); }
  });

  // Active page state (set by <body data-page="...">)
  const page = document.body.dataset.page;
  const services = ['construction', 'gfrp-frp', 'precast', 'solar', 'consultancy'];
  const link = root.querySelector(`[data-nav="${services.includes(page) ? 'services' : page}"]`);
  if (link) { link.classList.add('active'); link.setAttribute('aria-current', 'page'); }
  root.querySelector(`.dropdown a[href$="/${page}.html"]`)?.classList.add('active');
};
