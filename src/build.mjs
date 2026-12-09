// Deal Breaker by Nishtek — static site build.  Run:  node src/build.mjs
// Writes every page (except /app/, which is hand-written) to the repo root.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { GUIDES } from './guides.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://nishtek.in/deal-breaker/';
const UPDATED = '9 December 2026';
const IG = 'https://www.instagram.com/nishkambhatia/';

// reuse the browser engine (mascot, templates) inside node
const ctx = { console }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/shared.js'), 'utf8'), ctx);
const DB = ctx.DB;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ICON = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/></svg>'
};
const slider = (label, per, inner, auto) => `<div class="slider" data-slider data-auto="${auto}" style="--per:${per}">
    <div class="slider-track" tabindex="0" role="region" aria-roledescription="carousel" aria-label="${label}">${inner}</div>
    <div class="slider-ctl"><button class="iconbtn" type="button" data-prev aria-label="Previous"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><div class="slider-bar" aria-hidden="true"><i></i></div><button class="slider-play" type="button">Pause ❚❚</button><button class="iconbtn" type="button" data-next aria-label="Next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>
  </div>`;
const NAV = [['app/', 'Calculator', 'app'], ['templates/', 'Media kits', 'templates'], ['guides/', 'Guides', 'guides'], ['faq/', 'FAQ', 'faq']];

function layout({ dir, title, desc, body, section, extraHead = '', kit = false }) {
  const depth = dir ? dir.split('/').filter(Boolean).length : 0;
  const r = depth ? '../'.repeat(depth) : './';
  const url = SITE + (dir ? dir + '/' : '');
  const full = title.includes('Deal Breaker') ? title : `${title} · Deal Breaker by Nishtek`;
  const nav = NAV.map(([h, t, k]) => `<a href="${r}${h}"${section === k ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Deal Breaker by Nishtek">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#F7F2EA">
<link rel="icon" href="${r}assets/icon.svg" type="image/svg+xml">
<link rel="manifest" href="${r}manifest.webmanifest">
<script>try{var t=JSON.parse(localStorage.getItem('crc_theme'));if(!t&&matchMedia('(prefers-color-scheme: dark)').matches)t='dark';if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/bricolage-grotesque@5/latin-700.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/bricolage-grotesque@5/latin-800.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/plus-jakarta-sans@5/latin-500.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource/plus-jakarta-sans@5/latin-700.css">
<link rel="stylesheet" href="${r}assets/site.css">
${kit ? `<link rel="stylesheet" href="${r}assets/kit.css">` : ''}
${extraHead}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head">
  <div class="wrap head-in">
    <a class="logo" href="${r}" aria-label="Deal Breaker by Nishtek, home"><span class="logo-coin" aria-hidden="true">₹</span><span class="logo-t"><b>Deal Breaker</b><small>by Nishtek</small></span></a>
    <nav class="site-nav" aria-label="Main">${nav}</nav>
    <div class="head-actions">
      <button class="iconbtn" id="themeBtn" type="button" aria-label="Switch dark mode"></button>
      <a class="btn dark small head-cta" href="${r}app/#calc">Calculate my rate</a>
      <button class="iconbtn menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Menu">${ICON.menu}</button>
    </div>
  </div>
  <nav class="wrap mnav" id="mnav" aria-label="Mobile"><a href="${r}">Home</a>${nav}<a href="${r}app/#calc">Calculate my rate →</a></nav>
</header>
<main id="main">
${body(r)}
</main>
<footer class="site-foot">
  <div class="wrap foot-grid">
    <div class="foot-brand">
      <a class="logo" href="${r}"><span class="logo-coin" aria-hidden="true">₹</span><span class="logo-t"><b>Deal Breaker</b><small>by Nishtek</small></span></a>
      <p>Free tools and plain-language guides to help Indian creators price, pitch and get paid fairly.</p>
      <a class="ig" href="${IG}" target="_blank" rel="noopener noreferrer">${ICON.ig} Vibecoded by @nishkambhatia</a>
    </div>
    <div><h4>Tools</h4><ul>
      <li><a href="${r}app/#calc">Rate calculator</a></li><li><a href="${r}app/#reply">Reply to a brand</a></li>
      <li><a href="${r}app/#kit">Media kit builder</a></li><li><a href="${r}templates/">Media kit templates</a></li><li><a href="${r}app/#saved">Saved on this device</a></li></ul></div>
    <div><h4>Learn</h4><ul>
      <li><a href="${r}guides/">All guides</a></li><li><a href="${r}guides/how-to-price-brand-deals/">Pricing a deal</a></li>
      <li><a href="${r}guides/how-to-negotiate-with-brands/">Negotiating</a></li><li><a href="${r}guides/getting-paid-gst-tds/">GST & TDS basics</a></li><li><a href="${r}faq/">FAQ</a></li></ul></div>
    <div><h4>Legal</h4><ul>
      <li><a href="${r}terms/">Terms & conditions</a></li><li><a href="${r}privacy/">Privacy policy</a></li><li><a href="https://nishtek.in/" target="_blank" rel="noopener noreferrer">More Nishtek tools</a></li></ul></div>
  </div>
  <div class="wrap foot-bottom">
    <span>© 2026 Deal Breaker by Nishtek · <a href="https://nishtek.in/">nishtek.in</a></span>
    <span>Estimates, not guarantees. Not legal, tax or financial advice.</span>
  </div>
</footer>
<script>window.DB_ROOT=${JSON.stringify(r)}</script>
${kit ? `<script src="${r}assets/shared.js"></script>` : ''}
<script src="${r}assets/site.js" defer></script>
</body>
</html>
`;
}

/* ---------------------------------------------------------- pages */
const pages = [];
const guideCard = (g, r) => `<a class="card pastel guide-card" style="background:var(--${g.color})" href="${r}guides/${g.slug}/">
  <span class="em" aria-hidden="true">${g.emoji}</span><span class="kicker" style="margin:0;color:#3A3546">${esc(g.tag)}</span>
  <h3>${esc(g.title)}</h3><p>${esc(g.desc)}</p><span class="meta">${readTime(g.body)} min read →</span></a>`;
function readTime(html) { return Math.max(2, Math.round(html.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 200)); }

const FAQ = [
  ['Is Deal Breaker really free?', 'Yes. No sign-up, no paid plan, no ads. It is a free tool by Nishtek for Indian creators.'],
  ['Can it read my numbers from a screenshot?', 'Yes. In the calculator, tap “Fill from screenshots” and pick Insights screenshots of your recent reels or videos, or your profile page for followers. The numbers are read on your phone with open-source text recognition and you check them before they are used. Your screenshots are never uploaded. We don’t log in to or scrape Instagram or YouTube.'],
  ['Where is my data stored?', 'Only in your own browser (localStorage) on this device. We have no server or database, so we never see your numbers, photo or media kit. Clearing your browser data deletes it.'],
  ['How accurate is the price?', 'It is an informed starting point, not a guaranteed market rate. It uses your average views, engagement, niche, audience location and what the brand wants. Real deals vary, so use the range to negotiate confidently.'],
  ['Do you connect to my Instagram or YouTube?', 'No. We never ask for your login and never scrape your account. You type your numbers yourself, from Instagram Insights or YouTube Studio.'],
  ['I have under 10K followers. Can I still charge?', 'Yes. Brands pay for views and trust, not only followers. Small creators with good engagement often get paid deals. The calculator has a minimum floor so you never quote too low.'],
  ['What numbers can I type?', 'Any of these work: 48K, 1.2L, 1.2M, 2cr or plain numbers like 48000.'],
  ['Which media kit format should I send?', 'PNG or JPG for Instagram DMs and WhatsApp, PDF for email, Story size for WhatsApp status, A4 PDF if a brand wants something printable. You can also download your kit data as a backup file.'],
  ['Can I remove the "Made with Deal Breaker" line?', 'The small credit line stays on exported kits. It helps other creators find this free tool.'],
  ['Should I charge GST?', 'Only if you are registered for GST. Registration is generally needed once your service income crosses ₹20 lakh in a year (₹10 lakh in some states). Read the getting paid guide and confirm with a CA.'],
  ['Does it work offline?', 'After your first visit, the calculator and saved data work without internet. Exporting a media kit needs internet the first time so the export tools can load.'],
  ['Can I use the reply messages for any brand?', 'Yes. They are templates for you to copy and edit. Always read them before sending and adjust the details.'],
  ['Who made this?', 'Deal Breaker is made by Nishtek. Say hi on Instagram at @nishkambhatia.']
];
const faqHTML = list => `<div class="faq">${list.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="a"><p>${esc(a)}</p></div></details>`).join('')}</div>`;

/* ---------- landing ---------- */
pages.push({ dir: '', section: 'home', kit: true,
  title: 'Deal Breaker · Know what to charge brands · by Nishtek',
  desc: 'Free rate calculator, brand reply templates and media kit maker for Indian Instagram & YouTube creators. Find your fair price in ₹. No sign-up, data stays on your phone.',
  extraHead: `<script>(function(){var h=location.hash.slice(1).split('?')[0];if(['calc','result','reply','kit','saved','home'].indexOf(h)>-1&&h!=='home'){location.replace('app/'+location.hash)}})()</script>`,
  body: r => `
<section class="hero"><div class="wrap hero-grid">
  <div>
    <span class="eyebrow">₹ Made for Indian creators · free forever</span>
    <h1>Know your price.<br><em>Close the deal.</em></h1>
    <p class="lead">Deal Breaker helps Instagram and YouTube creators work out what to charge brands, reply with confidence and send a media kit that looks pro. Simple English, Hinglish-friendly, and free forever.</p>
    <div class="hero-ctas"><a class="btn dark" href="${r}app/#calc">Calculate my rate ${ICON.arrow}</a><a class="btn" href="${r}templates/">Browse media kits</a></div>
    <div class="trust"><span>${ICON.check} No sign-up</span><span>${ICON.check} Data stays on your phone</span><span>${ICON.check} Never touches your account</span></div>
  </div>
  <div class="mock" aria-label="Example of a Deal Breaker result">
    <div class="sticker" aria-hidden="true">${DB.mascot('happy', '')}</div>
    <div class="price-card">
      <div class="pc-k">Fair price · 1 Reel + 3 Stories</div>
      <div class="pc-v">₹10,500 – ₹16,500</div>
      <div class="pc-row"><div><small>✅ Quote this</small><b>₹16,500</b></div><div><small>🛑 Don’t go below</small><b>₹10,500</b></div></div>
      <div class="why-mini"><span>14.2K avg views</span><span>5% engagement</span><span>Beauty ×1.25</span><span>Ad usage +30%</span></div>
    </div>
    <div class="msg"><b>Reply ready</b>Hi Glowberry team! For 1 reel + 3 stories my rate is ₹16,500…</div>
  </div>
</div></section>

<section class="section band"><div class="wrap">
  <div class="section-head"><div><span class="kicker">Three tools, one flow</span><h2>Everything for your next brand deal</h2><p>Work out your price, answer the brand and send your media kit, all in one place.</p></div></div>
  <div class="grid g3">
    <a class="card pastel feature" style="background:var(--lime)" href="${r}app/#calc"><span class="ic" aria-hidden="true">🧮</span><h3>Rate calculator</h3><p>Seven quick questions, one per screen. Get a fair ₹ range, the number to quote and your walk-away price, with every reason explained.</p><span class="go">Calculate ${ICON.arrow}</span></a>
    <a class="card pastel feature" style="background:var(--peach)" href="${r}app/#reply"><span class="ic" aria-hidden="true">💬</span><h3>Reply to brands</h3><p>First reply, counter-offer and a polite no, pre-filled with your price and stats. English or Hinglish, one tap to copy.</p><span class="go">Write a reply ${ICON.arrow}</span></a>
    <a class="card pastel feature" style="background:var(--pink)" href="${r}app/#kit"><span class="ic" aria-hidden="true">🗂️</span><h3>Media kit builder</h3><p>12 templates in 3 sizes. Save as PNG, JPG, WebP or PDF, share it straight to WhatsApp, or back it up as a file.</p><span class="go">Make my kit ${ICON.arrow}</span></a>
  </div>
</div></section>

<section class="section"><div class="wrap">
  <div class="section-head"><div><span class="kicker">No black box</span><h2>How we work out your price</h2><p>The same logic brands and agencies use, explained in plain words. You can see every multiplier on your result.</p></div><a class="btn small" href="${r}guides/how-to-price-brand-deals/">Read the pricing guide</a></div>
  <div class="steps">
    <div class="step"><h3>Views</h3><p>Your average views × a rate per 1,000 views for your platform.</p></div>
    <div class="step"><h3>Quality</h3><p>Engagement shows trust. Higher engagement, higher price.</p></div>
    <div class="step"><h3>Context</h3><p>Your niche and where your audience lives.</p></div>
    <div class="step"><h3>The ask</h3><p>The deliverable plus extras like ad usage or exclusivity.</p></div>
  </div>
  <p class="formula">Price = views value × niche × engagement × audience × deliverable × (1 + extras) → a range from 80% to 125%, rounded to ₹500, never below ₹1,500.</p>
</div></section>

<section class="section band"><div class="wrap">
  <div class="section-head"><div><span class="kicker">12 free templates</span><h2>Media kits that look like you</h2><p>Four layouts, three looks each. Your stats fill in automatically.</p></div><a class="btn small" href="${r}templates/">See all templates</a></div>
  ${slider('Media kit templates', 4, DB.TEMPLATES.map(t => { const id = t.id;
    return `<a class="tpl-card" href="${r}app/#kit?t=${id}" style="text-decoration:none"><div class="kit-box" data-kit="${id}" data-size="post" role="img" aria-label="${esc(t.name)} media kit template preview"></div><div class="tpl-meta"><span><b>${esc(t.name)}</b><small>${esc(t.tags.join(' · '))}</small></span></div></a>`;
  }).join(''), 4200)}
</div></section>

<section class="section"><div class="wrap">
  <div class="section-head"><div><span class="kicker">Learn</span><h2>Guides every creator should read</h2><p>Short, practical and written for India: pricing, negotiation, contracts, GST and TDS, #ad rules and scams.</p></div><a class="btn small" href="${r}guides/">All ${GUIDES.length} guides</a></div>
  ${slider('Creator guides', 3, GUIDES.map(g => guideCard(g, r)).join(''), 5200)}
</div></section>

<section class="section" style="padding-top:0"><div class="wrap">
  <div class="card privacy-card">
    <div><span class="kicker" style="color:#3A3546">Privacy by design</span><h2 style="font-size:clamp(26px,4vw,34px)">Your numbers never leave your phone</h2><p style="margin-top:8px">Deal Breaker has no server, no login and no tracking. Everything you type is saved only in your browser.</p></div>
    <ul><li>${ICON.check} No account or sign-up</li><li>${ICON.check} No analytics or ad trackers</li><li>${ICON.check} Never asks for your Instagram or YouTube login</li><li>${ICON.check} Delete everything in one tap</li></ul>
  </div>
</div></section>

<section class="section band"><div class="wrap">
  <div class="section-head"><div><span class="kicker">FAQ</span><h2>Questions creators ask</h2></div><a class="btn small" href="${r}faq/">All questions</a></div>
  ${faqHTML(FAQ.slice(0, 5))}
</div></section>

<section class="cta-band"><div class="wrap">
  <div><h2>Next brand DM aaye, ready raho.</h2><p>Find your price in 2 minutes. Free, private, no sign-up.</p></div>
  <a class="btn dark" href="${r}app/#calc">Calculate my rate ${ICON.arrow}</a>
</div></section>`
});

/* ---------- templates gallery ---------- */
pages.push({ dir: 'templates', section: 'templates', kit: true,
  title: '12 free media kit templates for creators',
  desc: 'Free media kit templates for Instagram and YouTube creators. 4 layouts, 12 looks, 3 sizes. Download as PNG, JPG, WebP or PDF. No sign-up.',
  body: r => `
<div class="wrap">
  <p class="crumbs"><a href="${r}">Home</a> / Media kit templates</p>
  <header class="article-head" style="border:0;margin-bottom:0">
    <span class="eyebrow">🗂️ 12 templates · 3 sizes</span>
    <h1>Media kit templates</h1>
    <p class="lead">Pick a look and press "Use this". The builder fills in your stats from the calculator, and you can switch templates any time without losing anything.</p>
  </header>
  <div class="filters" role="group" aria-label="Preview size">
    <span class="lbl" style="font-weight:800;align-self:center;margin-right:4px">Size:</span>
    ${Object.entries(DB.SIZES).map(([k, s], i) => `<button type="button" class="chip" data-size-pick="${k}" aria-pressed="${i === 0}">${esc(s.label)}</button>`).join('')}
  </div>
  <div class="filters" role="group" aria-label="Layout">
    <span class="lbl" style="font-weight:800;align-self:center;margin-right:4px">Layout:</span>
    ${[['all', 'All'], ['classic', 'Classic'], ['hero', 'Hero'], ['split', 'Split'], ['editorial', 'Editorial']].map(([k, t], i) => `<button type="button" class="chip" data-filter="${k}" aria-pressed="${i === 0}">${t}</button>`).join('')}
  </div>
  <div class="tpl-grid" style="padding-bottom:var(--s8)">
    ${DB.TEMPLATES.map(t => `<div class="tpl-card" data-layout="${t.layout}">
      <div class="kit-box" data-kit="${t.id}" data-size="post" role="img" aria-label="${esc(t.name)} template preview"></div>
      <div class="tpl-meta"><span><b>${esc(t.name)}</b><small>${esc(t.layout[0].toUpperCase() + t.layout.slice(1))} · ${esc(t.tags.join(' · '))}</small></span>
      <a class="btn small" data-use="${r}app/#kit?t=${t.id}" href="${r}app/#kit?t=${t.id}&s=post">Use this</a></div></div>`).join('')}
  </div>
  <div class="cta-box" style="margin:0 0 var(--s8)">${DB.mascot('happy', '')}<div><h3>Every template, every format</h3><p>Save as PNG, JPG, WebP, PDF or an A4 print PDF. Share it straight to WhatsApp or Instagram from your phone.</p></div><a class="btn dark" href="${r}app/#kit">Open the builder</a></div>
</div>`
});

/* ---------- guides hub ---------- */
pages.push({ dir: 'guides', section: 'guides',
  title: 'Creator guides: pricing, negotiation, GST, contracts',
  desc: 'Free, plain-language guides for Indian creators: how to price brand deals, negotiate, read contracts, usage rights, GST & TDS, #ad rules, media kits, pitching and scams.',
  body: r => `
<div class="wrap">
  <p class="crumbs"><a href="${r}">Home</a> / Guides</p>
  <header class="article-head" style="border:0;margin-bottom:0">
    <span class="eyebrow">📚 ${GUIDES.length} guides · updated ${UPDATED}</span>
    <h1>Everything you need for brand deals</h1>
    <p class="lead">Short, practical guides written for Indian creators. No jargon. Read them in order, or jump to what you need right now.</p>
  </header>
  <div class="grid g3" style="padding-bottom:var(--s8)">${GUIDES.map(g => guideCard(g, r)).join('')}</div>
</div>`
});

/* ---------- each guide ---------- */
GUIDES.forEach((g, i) => {
  const prev = GUIDES[i - 1], next = GUIDES[i + 1];
  const toc = [];
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: g.title, description: g.desc, dateModified: '2026-12-09', author: { '@type': 'Organization', name: 'Nishtek' }, publisher: { '@type': 'Organization', name: 'Nishtek', url: 'https://nishtek.in/' } };
  pages.push({ dir: `guides/${g.slug}`, section: 'guides',
    title: g.title, desc: g.desc,
    extraHead: `<script type="application/ld+json">${JSON.stringify(ld)}</script>`,
    body: r => {
      let html = g.body.replace(/\{\{root\}\}/g, r).replace(/<h2>(.*?)<\/h2>/g, (m, t) => {
        const id = t.replace(/<[^>]+>/g, '').toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        toc.push([id, t.replace(/<[^>]+>/g, '')]);
        return `<h2 id="${id}">${t}</h2>`;
      });
      return `
<div class="wrap">
  <p class="crumbs"><a href="${r}">Home</a> / <a href="${r}guides/">Guides</a> / ${esc(g.tag)}</p>
  <div class="article-wrap">
    <article>
      <header class="article-head">
        <span class="eyebrow" style="background:var(--${g.color});color:#14111A">${g.emoji} ${esc(g.tag)}</span>
        <h1>${esc(g.title)}</h1>
        <p class="lead">${esc(g.desc)}</p>
        <div class="article-meta"><span>${readTime(g.body)} min read</span><span>·</span><span>Updated ${UPDATED}</span></div>
      </header>
      <div class="prose">${html}</div>
      <div class="cta-box">${DB.mascot('happy', '')}<div><h3>Know your number before you reply</h3><p>Get your fair price range in 2 minutes. Free, private, no sign-up.</p></div><a class="btn dark" href="${r}app/#calc">Calculate my rate</a></div>
      <nav class="pager" aria-label="More guides">
        ${prev ? `<a href="${r}guides/${prev.slug}/"><small>← Previous</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}
        ${next ? `<a class="next" href="${r}guides/${next.slug}/"><small>Next →</small><b>${esc(next.title)}</b></a>` : ''}
      </nav>
    </article>
    <aside class="toc" aria-label="On this page"><h2>On this page</h2><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></aside>
  </div>
</div>`;
    }
  });
});

/* ---------- FAQ ---------- */
pages.push({ dir: 'faq', section: 'faq',
  title: 'FAQ: questions creators ask',
  desc: 'Answers about Deal Breaker: is it free, where data is stored, how the price is calculated, media kit formats, GST and more.',
  extraHead: `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })}</script>`,
  body: r => `
<div class="wrap" style="padding-bottom:var(--s8)">
  <p class="crumbs"><a href="${r}">Home</a> / FAQ</p>
  <header class="article-head" style="border:0;margin-bottom:0"><span class="eyebrow">❓ ${FAQ.length} questions</span><h1>Frequently asked questions</h1><p class="lead">Can’t find your answer? Message <a href="${IG}" target="_blank" rel="noopener noreferrer">@nishkambhatia</a> on Instagram.</p></header>
  ${faqHTML(FAQ)}
</div>`
});

/* ---------- legal ---------- */
const legal = (dir, title, desc, inner) => pages.push({ dir, section: '', title, desc,
  body: r => `<div class="wrap legal"><p class="crumbs" style="padding-top:0"><a href="${r}">Home</a> / ${esc(title)}</p>
  <h1>${esc(title)}</h1><p class="muted" style="font-weight:700">Last updated: ${UPDATED}</p>
  <div class="prose" style="margin-top:var(--s6)">${inner(r)}</div></div>` });

legal('terms', 'Terms & conditions', 'Terms for using Deal Breaker by Nishtek, a free rate calculator and media kit tool for creators.', r => `
<p>Welcome to <strong>Deal Breaker by Nishtek</strong> ("Deal Breaker", "we", "us"), available at nishtek.in/deal-breaker. By using the website and its tools, you agree to these terms. If you don’t agree, please don’t use the website.</p>
<h2>1. What Deal Breaker is</h2>
<p>Deal Breaker is a free set of tools and guides that help creators estimate a fair price for brand collaborations, draft replies to brands and make media kits. It is provided free of charge, without an account.</p>
<h2>2. Estimates, not advice</h2>
<ul>
<li>Prices shown by the calculator are <strong>estimates</strong> based on the numbers you enter and on general assumptions. They are not a promise of what any brand will pay.</li>
<li>Guides, templates and messages are general information. They are <strong>not legal, tax, financial or investment advice</strong>. For decisions about contracts, tax or money, talk to a qualified professional such as a lawyer or chartered accountant.</li>
<li>You are responsible for the decisions you make and the deals you accept.</li>
</ul>
<h2>3. Your content and your data</h2>
<ul>
<li>You own everything you type or upload, including your photo, stats and media kits.</li>
<li>Your data is stored only in your own browser on your device. We don’t receive it. See the <a href="${r}privacy/">privacy policy</a>.</li>
<li>Only upload photos and information you have the right to use.</li>
</ul>
<h2>4. Honest use</h2>
<p>You agree not to use Deal Breaker to:</p>
<ul>
<li>create media kits with false or inflated statistics, or list brands you have not worked with, in order to mislead brands;</li>
<li>pretend to be another person, creator or brand;</li>
<li>break any law, including advertising disclosure rules; or</li>
<li>attempt to disrupt, overload or misuse the website.</li>
</ul>
<h2>5. Templates and exports</h2>
<p>You may use the media kit templates and the files you export for your own creator work, including sending them to brands and agencies, free of charge. Exported kits include a small "Made with Deal Breaker by Nishtek" credit. You may not resell the templates, or copy the website, its design or its code to offer as your own product.</p>
<h2>6. Our content</h2>
<p>The website’s design, text, illustrations (including the "Paisa" mascot), guides and code belong to Nishtek, except open-source libraries and fonts, which remain under their own licences (html2canvas and jsPDF under the MIT licence; Tesseract.js under the Apache 2.0 licence; Bricolage Grotesque and Plus Jakarta Sans under the SIL Open Font License).</p>
<h2>7. Third-party services</h2>
<p>To load fonts, export tools and the screenshot reader, your browser downloads files from public content delivery networks (jsDelivr and cdnjs). The website is hosted on GitHub Pages. These services have their own terms and privacy policies. Links to other websites are provided for convenience; we are not responsible for their content.</p>
<h2>8. No warranty</h2>
<p>Deal Breaker is provided "as is" and "as available", without warranties of any kind. We try to keep it accurate and working, but we don’t guarantee it will be error-free, always available, or that the information is complete or up to date. Laws and platform rules change.</p>
<h2>9. Limitation of liability</h2>
<p>To the maximum extent allowed by law, Nishtek is not liable for any loss or damage arising from your use of, or inability to use, Deal Breaker, including lost income, lost deals or lost data. Because your data is stored only on your device, please keep your own backups (the media kit builder lets you download your kit as a file).</p>
<h2>10. Changes</h2>
<p>We may update the tools, guides or these terms at any time. The "last updated" date above shows the latest version. Continuing to use the website after changes means you accept them.</p>
<h2>11. Governing law</h2>
<p>These terms are governed by the laws of India.</p>
<h2>12. Contact</h2>
<p>Questions or feedback? Message <a href="${IG}" target="_blank" rel="noopener noreferrer">@nishkambhatia</a> on Instagram.</p>`);

legal('privacy', 'Privacy policy', 'Deal Breaker has no accounts, no server and no tracking. Your data stays in your browser.', r => `
<p><strong>Short version:</strong> Deal Breaker by Nishtek has no login, no database and no analytics. What you type stays in your browser on your device. We can’t see it.</p>
<h2>What we collect</h2>
<p><strong>Nothing.</strong> We don’t run analytics, ad trackers or tracking cookies, and we don’t have a server that receives your information.</p>
<h2>What is stored on your device</h2>
<p>To remember your work, the app saves the following in your browser’s local storage, only on the device you are using:</p>
<ul>
<li>your calculator answers and your last ${5} results;</li>
<li>your media kit details, including the photo you choose (resized on your device);</li>
<li>reply settings, checklist ticks and your light/dark preference.</li>
</ul>
<p>Photos are processed entirely in your browser. If you use “Fill from screenshots”, your Instagram or YouTube screenshots are read on your device by Tesseract.js, an open-source text-reading program. The screenshots are never uploaded and are not saved; only the numbers you confirm are kept. Exported files (PNG, JPG, WebP, PDF, JSON) are created on your device and saved where you choose.</p>
<h2>How to delete your data</h2>
<p>Open <a href="${r}app/#saved">Saved</a> and tap "Clear all my data", or clear this website’s data in your browser settings. Because nothing is stored on our side, there is nothing else to delete.</p>
<h2>Third parties your browser talks to</h2>
<ul>
<li><strong>GitHub Pages</strong> hosts the website. Like any web host, it may process your IP address and basic request information to deliver the pages and keep them secure.</li>
<li><strong>jsDelivr</strong> delivers the fonts and, only if you use “Fill from screenshots”, the text-reading program and its English language file (your screenshots are not sent), and <strong>cdnjs (Cloudflare)</strong> delivers the export tools when you download a media kit. They receive standard request information, such as your IP address, to serve these files.</li>
</ul>
<p>These providers have their own privacy policies.</p>
<h2>Your Instagram and YouTube accounts</h2>
<p>We never ask for your social media login, never connect to your accounts and never scrape them. You type your numbers yourself.</p>
<h2>Children</h2>
<p>Deal Breaker is meant for creators who are old enough to enter into brand deals. If you are under 18, please involve a parent or guardian before agreeing to any deal.</p>
<h2>Changes and contact</h2>
<p>If this policy changes, we will update the date at the top of this page. Questions? Message <a href="${IG}" target="_blank" rel="noopener noreferrer">@nishkambhatia</a> on Instagram.</p>`);

/* ---------- 404 ---------- */
pages.push({ dir: '__404', section: '', title: 'Page not found', desc: 'This page does not exist.',
  body: () => `<div class="wrap legal" style="text-align:center"><div style="width:120px;margin:0 auto">${DB.mascot('think', 'Confused coin mascot')}</div><h1>Yeh page nahi mila</h1><p class="muted" style="margin:12px 0 24px">The page you were looking for doesn’t exist.</p><a class="btn dark" href="/deal-breaker/">Go to Deal Breaker home</a></div>` });

/* ---------------------------------------------------------- write */
const written = [];
for (const p of pages) {
  if (p.dir === '__404') {
    // GitHub Pages serves the user-site 404 for unknown paths; this one is only used for this project's own folder.
    const html = layout({ ...p, dir: '' }).replace(/href="\.\/(?!\/)/g, 'href="/deal-breaker/').replace(/src="\.\/(?!\/)/g, 'src="/deal-breaker/').replace('window.DB_ROOT="./"', 'window.DB_ROOT="/deal-breaker/"');
    fs.writeFileSync(path.join(ROOT, '404.html'), html); continue;
  }
  const out = path.join(ROOT, p.dir, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, layout(p));
  written.push(p.dir ? p.dir + '/' : '');
}
written.splice(1, 0, 'app/');

fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${written.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>2026-12-09</lastmod></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
fs.writeFileSync(path.join(ROOT, 'assets/icon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#FDE68A" stroke="#111" stroke-width="5"/><text x="32" y="44" font-size="34" text-anchor="middle" font-family="Arial" font-weight="900" fill="#111">₹</text></svg>`);
fs.writeFileSync(path.join(ROOT, 'manifest.webmanifest'), JSON.stringify({
  name: 'Deal Breaker by Nishtek', short_name: 'Deal Breaker', start_url: './app/', scope: './', display: 'standalone',
  background_color: '#F7F2EA', theme_color: '#A78BFA', description: 'Know what to charge brands. Free rate calculator and media kit maker for Indian creators.',
  icons: [{ src: 'assets/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }]
}, null, 2));

// offline cache list for the service worker
const version = 'db-' + Date.now().toString(36);
const sw = fs.readFileSync(path.join(ROOT, 'src/sw.template.js'), 'utf8')
  .replace('__VERSION__', version)
  .replace('__PAGES__', JSON.stringify(['./', ...written.filter(Boolean).map(u => './' + u), './assets/site.css', './assets/kit.css', './assets/site.js', './assets/shared.js', './assets/icon.svg'], null, 2));
fs.writeFileSync(path.join(ROOT, 'sw.js'), sw);
console.log(`Built ${pages.length} pages · sw ${version}`);
