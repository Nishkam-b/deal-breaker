/* Deal Breaker by Nishtek — site behaviour: theme, mobile menu, copy buttons, live kit previews */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';

  /* theme — same storage key as the app, so it follows you between pages */
  const themeBtn = $('#themeBtn');
  function paintTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    if (themeBtn) { themeBtn.innerHTML = dark ? SUN : MOON; themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode'); }
  }
  paintTheme();
  themeBtn && themeBtn.addEventListener('click', () => {
    const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('crc_theme', JSON.stringify(t)); } catch (e) {}
    paintTheme();
  });

  /* mobile menu */
  const mb = $('#menuBtn'), mn = $('#mnav');
  mb && mb.addEventListener('click', () => { const o = mn.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });

  /* copy buttons on message scripts */
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    const pre = b.closest('.script').querySelector('pre');
    try { await navigator.clipboard.writeText(pre.innerText); } catch (err) {
      const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand('copy'); s.removeAllRanges();
    }
    const old = b.textContent; b.textContent = 'Copied ✓'; setTimeout(() => { b.textContent = old; }, 1600);
  });

  /* live media kit previews: <div class="kit-box" data-kit="pop" data-size="post"></div> */
  function renderKits() {
    if (!window.DB) return;
    $$('.kit-box[data-kit]').forEach(b => DB.mountKit(b, DB.kitHTML(DB.SAMPLE, b.dataset.kit, b.dataset.size || 'post'), b.dataset.size || 'post'));
  }
  renderKits();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(renderKits);

  /* template gallery: size switch + layout filter */
  $$('[data-size-pick]').forEach(btn => btn.addEventListener('click', () => {
    $$('[data-size-pick]').forEach(x => x.setAttribute('aria-pressed', x === btn));
    $$('.kit-box[data-kit]').forEach(b => { b.dataset.size = btn.dataset.sizePick; });
    $$('[data-use]').forEach(a => { a.href = a.dataset.use + '&s=' + btn.dataset.sizePick; });
    renderKits();
  }));
  $$('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
    $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === btn));
    const f = btn.dataset.filter;
    $$('.tpl-card').forEach(c => { c.hidden = f !== 'all' && c.dataset.layout !== f; });
  }));

  /* offline support */
  if ('serviceWorker' in navigator && location.protocol.startsWith('http') && window.DB_ROOT !== undefined) {
    addEventListener('load', () => navigator.serviceWorker.register(window.DB_ROOT + 'sw.js').catch(() => {}));
  }
})();
