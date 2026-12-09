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
  addEventListener('keydown', e => { if (e.key === 'Escape' && mn && mn.classList.contains('open')) { mn.classList.remove('open'); mb.setAttribute('aria-expanded', false); mb.focus(); } });

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* scroll reveal: sections and cards ease in as they enter the screen */
  if (!calm && 'IntersectionObserver' in window) {
    const SEL = '.section-head, .card, .tpl-card, .step, .formula, .slider, .faq-list details, .cta-band .wrap, .article-head, .foot-grid > *';
    const els = $$(SEL).filter(el => !el.closest('.hero') && !(el.parentElement && el.parentElement.closest(SEL)));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; el.classList.add('rv-in'); io.unobserve(el);
      setTimeout(() => { el.classList.remove('rv', 'rv-in'); el.style.removeProperty('--rv-d'); }, 1300);
    }), { rootMargin: '0px 0px -6% 0px' });
    document.documentElement.classList.add('rv-on');
    els.forEach(el => {
      const i = [...el.parentElement.children].filter(c => c.matches(SEL)).indexOf(el);
      el.style.setProperty('--rv-d', Math.min(Math.max(i, 0), 5) * 80 + 'ms');
      el.classList.add('rv'); io.observe(el);
    });
  }

  /* sliders: swipe, arrows, keyboard, progress bar, gentle autoplay */
  $$('[data-slider]').forEach(sl => {
    const track = $('.slider-track', sl), bar = $('.slider-bar i', sl), prev = $('[data-prev]', sl), next = $('[data-next]', sl), play = $('.slider-play', sl);
    const step = () => { const a = track.children[0], b = track.children[1]; return b ? b.offsetLeft - a.offsetLeft : track.clientWidth; };
    const max = () => track.scrollWidth - track.clientWidth;
    const paint = () => {
      const m = max(), w = Math.max(12, track.clientWidth / track.scrollWidth * 100), x = m > 0 ? track.scrollLeft / m * (100 - w) : 0;
      bar.style.setProperty('--w', w + '%'); bar.style.setProperty('--x', x + '%');
      prev.disabled = track.scrollLeft < 4; next.disabled = false;
    };
    let want = null;
    const go = dir => {
      const st = step(), from = want == null ? track.scrollLeft : want;
      let to = (Math.round(from / st) + dir) * st;
      if (dir > 0 && from >= max() - 4) to = 0;
      to = Math.max(0, Math.min(to, max()));
      want = to; track.scrollTo({ left: to });
      clearTimeout(go.t); go.t = setTimeout(() => { want = null; }, 700);
    };
    prev.addEventListener('click', () => { stop(true); go(-1); });
    next.addEventListener('click', () => { stop(true); go(1); });
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); stop(true); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); stop(true); go(-1); } });
    track.addEventListener('scroll', () => requestAnimationFrame(paint), { passive: true });
    addEventListener('resize', paint);
    let timer = null, held = false, seen = false, userStopped = calm;
    const label = () => { if (play) play.textContent = userStopped ? 'Play ▶' : 'Pause ❚❚'; };
    function start() { if (userStopped || held || !seen || timer) return; timer = setInterval(() => go(1), +sl.dataset.auto || 4500); }
    function stop(byUser) { clearInterval(timer); timer = null; if (byUser) { userStopped = true; label(); } }
    play && play.addEventListener('click', () => { userStopped = !userStopped; label(); userStopped ? stop() : start(); });
    ['pointerenter', 'focusin', 'touchstart'].forEach(ev => sl.addEventListener(ev, () => { held = true; stop(); }, { passive: true }));
    ['pointerleave', 'focusout'].forEach(ev => sl.addEventListener(ev, () => { held = false; start(); }));
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { seen = es[0].isIntersecting; seen ? start() : stop(); }, { threshold: .35 }).observe(sl);
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    label(); paint();
  });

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
