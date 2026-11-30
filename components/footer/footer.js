/* Footer behaviour. Called by js/components.js after footer.html is in the DOM. */
window.initFooter = function (root) {
  if (root.dataset.ready) return;
  root.dataset.ready = 'true';
  root.querySelector('[data-year]').textContent = new Date().getFullYear();
  window.initEnquiryForms?.(root);
};
