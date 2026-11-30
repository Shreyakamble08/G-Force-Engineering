/*
 * Enquiry forms (any <form data-enquiry>).
 *
 * BACKEND INTEGRATION: set FORM_ENDPOINT to a URL that accepts a JSON POST.
 * While it is empty the website sends nothing: the visitor is offered a
 * pre-filled email or WhatsApp message to send themselves.
 */
(function () {
  const FORM_ENDPOINT = '';
  const EMAIL = 'shirsathengineering2021@gmail.com';
  const WHATSAPP = '919001947003';

  const rules = {
    name: (v) => v.length >= 2 || 'Enter your name.',
    phone: (v) => /^(\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/.test(v) || 'Enter a valid 10-digit mobile number.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
    service: (v) => v !== '' || 'Choose a service.',
    message: (v) => v.length >= 10 || 'Write at least 10 characters.'
  };

  function report(box, type, text, links = []) {
    box.className = `form-status ${type}`;
    box.textContent = text;
    links.forEach(([label, href]) => {
      box.append(Object.assign(document.createElement('a'), { textContent: label, href, target: '_blank', rel: 'noopener', className: 'status-link' }));
    });
  }

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const box = form.querySelector('.form-status');
    const errors = [];
    [...form.elements].filter((f) => rules[f.name]).forEach((field) => {
      const result = rules[field.name](field.value.trim());
      field.setAttribute('aria-invalid', result !== true);
      if (result !== true) errors.push({ field, text: result });
    });
    if (errors.length) {
      report(box, 'error', errors.map((e) => e.text).join(' '));
      errors[0].field.focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form));

    if (FORM_ENDPOINT) {
      try {
        report(box, 'info', 'Sending…');
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        report(box, 'success', 'Thank you. Your enquiry has been sent.');
      } catch (err) {
        report(box, 'error', 'The enquiry could not be sent. Please call +91 9001947003.');
      }
      return;
    }

    const body = Object.entries(data).map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}`).join('\n');
    report(box, 'info', 'Not sent yet. Choose how to send your enquiry:', [
      ['Send by email', `mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry - ' + data.service)}&body=${encodeURIComponent(body)}`],
      ['Send on WhatsApp', `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(body)}`]
    ]);
  }

  window.initEnquiryForms = function (scope = document) {
    scope.querySelectorAll('form[data-enquiry]').forEach((form) => {
      if (form.dataset.bound) return;
      form.dataset.bound = 'true';
      form.addEventListener('submit', submit);
    });
  };
  window.initEnquiryForms();
})();
