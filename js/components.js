/* Loads the shared header and footer into every page (needs a web server such as Live Server). */
(function () {
  // Site root = the folder above /js, so paths work from any page.
  const ROOT = new URL('../', document.currentScript.src);

  async function load(id, file, init) {
    const host = document.getElementById(id);
    if (!host) return;
    try {
      const res = await fetch(new URL(file, ROOT));
      if (!res.ok) throw new Error(res.status);
      host.innerHTML = await res.text();
      host.querySelectorAll('[data-href]').forEach((a) => { a.href = new URL(a.dataset.href, ROOT).href; });
      host.querySelectorAll('[data-src]').forEach((img) => { img.src = new URL(img.dataset.src, ROOT).href; });
      window[init]?.(host);
    } catch (err) {
      host.innerHTML = `<p style="padding:16px;text-align:center;background:#fff3cd;color:#5c4400">
        Navigation could not load. Open this site with VS Code Live Server, not by double-clicking the file.</p>`;
    }
  }

  load('site-header', 'components/header/header.html', 'initHeader');
  load('site-footer', 'components/footer/footer.html', 'initFooter');
})();
