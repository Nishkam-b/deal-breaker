/* Deal Breaker by Nishtek — shared engine
   Used by the app, the template gallery, the landing page and the build script.
   Exposes window.DB: helpers, the mascot, media kit TEMPLATES, SIZES and kitHTML(). */
(function (g) {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /** "48K", "1.2L", "1.2M", "2cr", "12,500" → number (NaN if not a number) */
  function parseNum(s) {
    if (typeof s === 'number') return s;
    s = String(s ?? '').trim().toLowerCase().replace(/[,₹\s]/g, '').replace(/\+$/, '');
    if (!s) return NaN;
    const m = s.match(/^(\d*\.?\d+)(k|l|lac|lakh|lakhs|m|mn|cr|crore|crores)?$/);
    if (!m) return NaN;
    const mult = { k: 1e3, l: 1e5, lac: 1e5, lakh: 1e5, lakhs: 1e5, m: 1e6, mn: 1e6, cr: 1e7, crore: 1e7, crores: 1e7 }[m[2]] || 1;
    return Math.round(parseFloat(m[1]) * mult);
  }
  const num = s => { const n = parseNum(s); return isFinite(n) && n > 0 ? n : 0; };
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  function compact(n) {
    n = Math.round(n || 0);
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e5 ? 0 : 1).replace(/\.0$/, '') + 'K';
    return String(n);
  }
  /** a price typed by a creator: "15K" → ₹15,000, "₹12,000 – 18,000" stays as typed */
  const price = s => { const n = parseNum(s); return isFinite(n) && n > 0 ? inr(n) : String(s || '').trim(); };

  /* ------------------------------------------------------------------
     Mascot "Paisa": an original rupee coin with sunglasses & sneakers.
     Thick-outline sticker style. mood: happy | think | party
     ------------------------------------------------------------------ */
  function star(x, y, s, fill, cls) {
    const k = s * 0.18;
    const p = `M${x} ${y - s} C${x + k} ${y - k} ${x + k} ${y - k} ${x + s} ${y} C${x + k} ${y + k} ${x + k} ${y + k} ${x} ${y + s} C${x - k} ${y + k} ${x - k} ${y + k} ${x - s} ${y} C${x - k} ${y - k} ${x - k} ${y - k} ${x} ${y - s}Z`;
    return `<path class="twinkle ${cls || ''}" d="${p}" fill="${fill}" stroke="#111" stroke-width="3" stroke-linejoin="round"/>`;
  }
  function mascot(mood, label) {
    mood = mood || 'happy';
    label = label || 'Paisa, a cheerful rupee coin mascot with sunglasses and sneakers';
    const mouth = mood === 'think'
      ? '<ellipse cx="100" cy="128" rx="9" ry="8" fill="#111"/>'
      : '<path d="M76 118 Q100 146 124 118 Z" fill="#111" stroke="#111" stroke-width="5" stroke-linejoin="round"/><path d="M88 128 Q100 139 112 128 Q100 124 88 128Z" fill="#FF7A59"/>';
    const armR = mood === 'party'
      ? '<path d="M158 104 Q178 82 184 58" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/><circle cx="185" cy="54" r="10" fill="#fff" stroke="#111" stroke-width="4"/>'
      : mood === 'think'
        ? '<path d="M158 112 Q176 120 150 136" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/><circle cx="146" cy="138" r="10" fill="#fff" stroke="#111" stroke-width="4"/>'
        : '<path d="M158 116 Q178 126 186 146" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/><circle cx="187" cy="150" r="10" fill="#fff" stroke="#111" stroke-width="4"/>';
    const extra = mood === 'party'
      ? '<path d="M78 44 L100 2 L122 44 Z" fill="#F9A8D4" stroke="#111" stroke-width="4" stroke-linejoin="round"/><path d="M86 30 L114 30 M92 18 L108 18" stroke="#111" stroke-width="3"/><circle cx="100" cy="4" r="7" fill="#D4F27A" stroke="#111" stroke-width="3"/>'
      : mood === 'think'
        ? '<g transform="translate(150 20)"><rect x="0" y="0" width="40" height="40" rx="14" fill="#fff" stroke="#111" stroke-width="4"/><text x="20" y="30" font-family="Arial Black,Arial" font-weight="900" font-size="26" text-anchor="middle" fill="#111">?</text></g>'
        : '';
    return `<svg viewBox="0 0 210 240" role="img" aria-label="${esc(label)}" class="${mood === 'think' ? '' : 'bob'}">
    ${star(26, 40, 14, '#D4F27A')}${star(192, 196, 11, '#F9A8D4', 'd2')}${star(16, 160, 9, '#FFF', 'd3')}${mood !== 'think' ? star(184, 18, 9, '#A7F3D0', 'd2') : ''}
    <path d="M84 158 L78 198 M116 158 L122 198" stroke="#111" stroke-width="7" stroke-linecap="round"/>
    <path d="M56 206 Q56 192 74 192 L88 194 Q94 196 94 206 L94 212 L56 212 Z" fill="#fff" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
    <path d="M58 204 H92" stroke="#FF7A59" stroke-width="4"/>
    <path d="M106 206 Q106 196 112 194 L126 192 Q144 192 144 206 L144 212 L106 212 Z" fill="#fff" stroke="#111" stroke-width="4" stroke-linejoin="round"/>
    <path d="M108 204 H142" stroke="#FF7A59" stroke-width="4"/>
    <path d="M42 110 Q22 96 18 74" fill="none" stroke="#111" stroke-width="7" stroke-linecap="round"/>
    <circle cx="17" cy="70" r="10" fill="#fff" stroke="#111" stroke-width="4"/>
    ${armR}
    <circle cx="100" cy="104" r="62" fill="#F5C842" stroke="#111" stroke-width="5"/>
    <circle cx="100" cy="100" r="58" fill="#FDE68A"/>
    <circle cx="100" cy="100" r="47" fill="none" stroke="#E8B923" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/>
    <circle cx="100" cy="104" r="62" fill="none" stroke="#111" stroke-width="5"/>
    <path d="M62 70 Q74 54 92 50" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/>
    <text x="100" y="66" font-family="Arial Black,Arial" font-weight="900" font-size="22" text-anchor="middle" fill="#111">₹</text>
    ${extra}
    <path d="M58 84 H142" stroke="#111" stroke-width="5" stroke-linecap="round"/>
    <rect x="60" y="80" width="36" height="25" rx="11" fill="#111"/>
    <rect x="104" y="80" width="36" height="25" rx="11" fill="#111"/>
    <path d="M68 88 L76 88 M112 88 L120 88" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="66" cy="116" r="7" fill="#F9A8D4"/><circle cx="134" cy="116" r="7" fill="#F9A8D4"/>
    ${mouth}
  </svg>`;
  }

  /* ------------------------------------------------------------------
     MEDIA KIT — sizes, templates, renderer
     ------------------------------------------------------------------ */
  const SIZES = {
    post:  { w: 1080, h: 1350, label: 'Post 4:5',   hint: 'Instagram post, DMs' },
    story: { w: 1080, h: 1920, label: 'Story 9:16', hint: 'Stories, WhatsApp status' },
    a4:    { w: 1240, h: 1754, label: 'A4 page',    hint: 'Email PDF, print' }
  };
  // Defaults every template inherits. bw = border width, sh = hard-shadow offset (0 = none), r = radius.
  const BASE = { bg: '#fff', ink: '#111', card: '#fff', cardInk: 'inherit', line: '#111', bw: 3, sh: 0, r: 28, photoR: '50%',
    acc: 'inherit', acc2: 'inherit', chip: '#fff', chipInk: '#111', rule: 'rgba(17,17,17,.12)', barA: '#F9A8D4', barB: '#93C5FD', upper: false };
  // 12 templates = 4 layouts × 3 looks. All share the Deal Breaker DNA: outlines, rounded cards, pastel accents.
  const TEMPLATES = [
    { id: 'pop',       name: 'Pop',          layout: 'classic',   tags: ['Pastel', 'Playful'],
      v: { bg: '#C4B5FD', bw: 4, sh: 8, r: 36, p1: '#FFB98A', p2: '#D4F27A', p3: '#F9A8D4', p4: '#A7F3D0', rateBg: '#FDE68A', p1photo: '#FDE68A' } },
    { id: 'clean',     name: 'Clean',        layout: 'classic',   tags: ['Minimal', 'Light'],
      v: { bg: '#FAF7F2', ink: '#26221F', line: '#E7E0D5', bw: 2, r: 28, chip: '#F3EDE4', chipInk: '#26221F', acc2: '#9A6B4A', rule: '#EFE8DD', p1photo: '#EADFCF' } },
    { id: 'night',     name: 'Bold Night',   layout: 'classic',   tags: ['Dark', 'Neon'],
      v: { bg: '#0F0E14', ink: '#F4F2FA', card: '#1D1B26', line: '#2C2938', bw: 2, r: 32, acc: '#D4F27A', acc2: '#D4F27A', chip: '#262333', chipInk: '#F4F2FA', rule: 'rgba(255,255,255,.1)', rateBg: '#D4F27A', rateInk: '#111', p1photo: '#D4F27A' } },
    { id: 'brutal',    name: 'Neo-brutal',   layout: 'hero',      tags: ['Bold', 'Loud'],
      v: { bg: '#FFFBEA', bw: 5, sh: 10, r: 12, photoR: '12px', heroBg: '#FDE68A', chip: '#FF7A59', rateBg: '#111', rateInk: '#FDE68A', upper: true, p1photo: '#FF7A59' } },
    { id: 'peach',     name: 'Peach Hero',   layout: 'hero',      tags: ['Warm', 'Soft'],
      v: { bg: '#FFF4EC', ink: '#2A1A12', line: '#2A1A12', bw: 3, sh: 6, r: 30, heroBg: '#FFB98A', p1: '#FFE4D2', p2: '#FDE68A', p3: '#FCE7F3', p4: '#EDE9FE', rateBg: '#FFE4D2', p1photo: '#FDE68A' } },
    { id: 'sky',       name: 'Sky',          layout: 'hero',      tags: ['Blue', 'Fresh'],
      v: { bg: '#3557FF', ink: '#FFFFFF', card: '#FFFFFF', cardInk: '#111', line: '#1B2C8F', bw: 0, r: 30, acc: '#3557FF', heroBg: '#2442E0', heroInk: '#fff', chip: 'rgba(255,255,255,.14)', chipInk: '#fff', rateBg: '#D4F27A', rateInk: '#111', p1photo: '#D4F27A', chipLine: 'rgba(255,255,255,.5)' } },
    { id: 'mint',      name: 'Mint Split',   layout: 'split',     tags: ['Fresh', 'Calm'],
      v: { bg: '#F2FBF7', ink: '#0F2E22', line: '#0F2E22', bw: 3, sh: 6, r: 26, sideBg: '#A7F3D0', sideInk: '#0F2E22', p1: '#fff', rateBg: '#D4F27A', p1photo: '#fff' } },
    { id: 'coral',     name: 'Coral Punch',  layout: 'split',     tags: ['Bold', 'Warm'],
      v: { bg: '#FFF7F3', bw: 4, sh: 8, r: 24, sideBg: '#FF7A59', sideInk: '#111', p2: '#FFE4D2', rateBg: '#FDE68A', chip: '#FFE4D2', p1photo: '#FDE68A' } },
    { id: 'mono',      name: 'Mono',         layout: 'split',     tags: ['Black & white', 'Sharp'],
      v: { bg: '#FFFFFF', bw: 3, sh: 8, r: 16, photoR: '16px', sideBg: '#111', sideInk: '#fff', chip: '#111', chipInk: '#fff', rateBg: '#111', rateInk: '#fff', upper: true, barA: '#111', barB: '#D9D9D9', p1photo: '#fff' } },
    { id: 'editorial', name: 'Editorial',    layout: 'editorial', tags: ['Elegant', 'Neutral'],
      v: { bg: '#FBF8F4', ink: '#3B2F2A', card: 'transparent', line: '#3B2F2A', bw: 2, r: 6, photoR: '999px 999px 20px 20px', chip: '#EFE7DF', chipInk: '#3B2F2A', rule: 'rgba(59,47,42,.18)', rateBg: '#EFE7DF', barA: '#C7A08A', barB: '#8C7B72', contactBg: '#EFE7DF', p1photo: '#E9DDD2' } },
    { id: 'journal',   name: 'Lilac Journal', layout: 'editorial', tags: ['Pastel', 'Soft'],
      v: { bg: '#F4F0FF', ink: '#1E1538', card: '#fff', line: '#1E1538', bw: 3, sh: 6, r: 22, photoR: '999px 999px 22px 22px', acc: '#6D4AFF', acc2: '#6D4AFF', chip: '#E9E3FF', rateBg: '#FDE68A', contactBg: '#C4B5FD', p1photo: '#C4B5FD' } },
    { id: 'butter',    name: 'Butter',       layout: 'editorial', tags: ['Sunny', 'Playful'],
      v: { bg: '#FDE68A', card: '#fff', bw: 3, sh: 6, r: 26, photoR: '999px 999px 26px 26px', p1: '#fff', p2: '#D4F27A', p3: '#fff', p4: '#F9A8D4', chip: '#fff', rateBg: '#fff', contactBg: '#111', contactInk: '#FDE68A', p1photo: '#FF7A59' } }
  ];
  function styleVars(T, size) {
    const v = Object.assign({}, BASE, T.v);
    const card = v.card;
    const map = {
      '--bg': v.bg, '--ink': v.ink, '--card': card, '--card-ink': v.cardInk === 'inherit' ? v.ink : v.cardInk, '--line': v.line, '--bw': v.bw + 'px', '--sh': v.sh + 'px', '--r': v.r + 'px',
      '--photo-r': v.photoR, '--photo-bg': v.p1photo || '#FDE68A', '--acc': v.acc, '--acc2': v.acc2, '--chip': v.chip, '--chip-ink': v.chipInk, '--chip-line': v.chipLine || v.line,
      '--rule': v.rule, '--bar-a': v.barA, '--bar-b': v.barB,
      '--p1': v.p1 || card, '--p2': v.p2 || card, '--p3': v.p3 || card, '--p4': v.p4 || card,
      '--rate-bg': v.rateBg || card, '--rate-ink': v.rateInk || (v.cardInk === 'inherit' ? v.ink : v.cardInk),
      '--hero-bg': v.heroBg || v.bg, '--hero-ink': v.heroInk || v.ink, '--side-bg': v.sideBg || v.bg, '--side-ink': v.sideInk || v.ink,
      '--contact-bg': v.contactBg || card, '--contact-ink': v.contactInk || (v.cardInk === 'inherit' ? v.ink : v.cardInk),
      width: SIZES[size].w + 'px', height: SIZES[size].h + 'px'
    };
    return { css: Object.entries(map).map(([k, x]) => `${k}:${x}`).join(';'), v };
  }

  /* A filled sample so templates never look empty in previews. Fictional creator & brands. */
  const SAMPLE_PHOTO = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#FDE68A"/><circle cx="160" cy="40" r="26" fill="#F9A8D4"/><path d="M30 200c6-44 36-64 70-64s64 20 70 64z" fill="#FF7A59"/><path d="M100 136c-10 0-16 8-16 16h32c0-8-6-16-16-16z" fill="#C68B59"/><ellipse cx="100" cy="96" rx="34" ry="40" fill="#C68B59"/><path d="M64 92c0-30 16-48 38-48 24 0 38 18 36 50-6-14-18-24-36-26-14 6-26 14-38 24z" fill="#2B1B14"/><path d="M62 92c-6 26-2 50 8 64 2-22 2-44-8-64zM138 92c6 26 2 50-8 64-2-22-2-44 8-64z" fill="#2B1B14"/><circle cx="88" cy="100" r="3.5" fill="#2B1B14"/><circle cx="112" cy="100" r="3.5" fill="#2B1B14"/><path d="M90 116q10 8 20 0" stroke="#2B1B14" stroke-width="3" fill="none" stroke-linecap="round"/></svg>');
  const SAMPLE = {
    photo: SAMPLE_PHOTO, name: 'Aisha Kapoor', handle: 'aishaglows', city: 'Pune', niche: 'Beauty & skincare',
    bio: 'Budget skincare for college girls. Honest reviews, no filters ✨',
    platform: 'IG Reels', followersLabel: 'Followers', followers: 48000, views: 14200, er: 5.0,
    age: '18–24', women: 72, cities: ['Mumbai', 'Pune', 'Delhi'],
    posts: [{ t: 'Glow serum honest review', v: 120000 }, { t: '5-min college GRWM', v: 64000 }, { t: 'Sunscreen under ₹500', v: 41000 }],
    brands: ['Glowberry', 'Kulfi Club', 'Mitti Skin', 'Pixel Phones'],
    email: 'collabs@aishaglows.in', phone: '', link: 'linktr.ee/aishaglows',
    showRates: true, rates: [{ label: '1 Reel', price: '₹12,000' }, { label: 'Reel + 3 Stories', price: '₹16,500' }, { label: '3 Stories', price: '₹5,000' }]
  };

  function kitHTML(d, tid, size) {
    d = Object.assign({}, SAMPLE, { photo: '', name: '', handle: '', bio: '', posts: [], brands: [], cities: [], rates: [] }, d);
    size = SIZES[size] ? size : 'post';
    const T = TEMPLATES.find(t => t.id === tid) || TEMPLATES[0];
    const { css, v } = styleVars(T, size);
    const initial = esc((String(d.name || '').trim()[0] || '₹').toUpperCase());
    const handle = esc(String(d.handle || 'yourhandle').replace(/^@/, ''));
    const meta = [d.niche, d.city].filter(Boolean).map(esc).join(' · ') || 'Creator · India';
    const posts = (d.posts || []).filter(p => p && (String(p.t || '').trim() || num(p.v))).slice(0, 3);
    const brands = (d.brands || []).filter(Boolean).slice(0, 8);
    const rates = (d.rates || []).filter(r => r && (String(r.label || '').trim() || String(r.price || '').trim())).slice(0, 3);
    const women = Math.max(0, Math.min(100, Math.round(+d.women || 0)));
    const er = d.er != null && isFinite(d.er) && d.er !== '' ? (+d.er).toFixed(1) + '%' : '—';
    const date = d.date || new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });

    const PHOTO = `<div class="k-photo" style="${d.photo ? `background-image:url(${d.photo})` : ''}">${d.photo ? '' : initial}</div>`;
    const ID = `<div class="k-id"><h2 class="k-name">${esc(d.name || 'Your Name')}</h2><div class="k-handle">@${handle}</div><div class="k-meta">${meta}</div></div>`;
    const BIO = `<p class="k-bio">${esc(d.bio || 'A short line about what you create and who watches it.')}</p>`;
    const STATS = `<div class="k-stats">
      <div class="bx k-stat"><b>${d.followers ? compact(d.followers) : '—'}</b><span>${esc(d.followersLabel || 'Followers')}</span></div>
      <div class="bx k-stat"><b>${d.views ? compact(d.views) : '—'}</b><span>Avg views</span></div>
      <div class="bx k-stat"><b>${er}</b><span>Engagement</span></div>
      <div class="bx k-stat"><b class="sm">${esc(d.platform || 'Creator')}</b><span>Platform</span></div></div>`;
    const AUD = `<div class="bx k-aud"><h3 class="k-h">Audience</h3>
      <div class="k-row"><span>Top age group</span><b>${esc(d.age || '—')}</b></div>
      <div class="k-g"><div class="k-gbar"><i style="width:${women}%;background:var(--bar-a)"></i><i style="width:${100 - women}%;background:var(--bar-b)"></i></div>
      <div class="k-legend"><span>${women}% women</span><span>${100 - women}% men</span></div></div>
      <div class="k-row"><span>Top cities</span><b>${esc((d.cities || []).filter(Boolean).slice(0, 3).join(', ') || '—')}</b></div></div>`;
    const POSTS = `<div class="bx k-posts"><h3 class="k-h">Top posts</h3>${(posts.length ? posts : [{ t: 'Your best post', v: 0 }])
      .map(p => `<div class="k-row"><span>${esc(p.t || 'Post')}</span><b>${num(p.v) ? compact(num(p.v)) + ' views' : '—'}</b></div>`).join('')}</div>`;
    const BRANDS = brands.length ? `<div class="k-brandwrap"><h3 class="k-h">Brands I’ve worked with</h3><div class="k-brands">${brands.map(b => `<span class="k-chip">${esc(b)}</span>`).join('')}</div></div>` : '';
    const RATES = d.showRates && rates.length
      ? `<div class="bx k-rates"><h3 class="k-h">Rates</h3>${rates.map(r => `<div class="k-rate"><span>${esc(r.label || 'Package')}</span><b>${esc(price(r.price) || 'On request')}</b></div>`).join('')}</div>`
      : `<div class="bx k-rates k-ask"><div class="k-lbl">Let’s collab</div><b>Rates on request</b></div>`;
    const CONTACT = `<div class="bx k-contact"><div class="k-lbl">Contact</div><b>${esc(d.email || 'you@email.com')}</b>${d.phone ? `<div class="k-sub">${esc(d.phone)}</div>` : ''}${d.link ? `<div class="k-sub">${esc(d.link)}</div>` : ''}</div>`;
    const FOOT = `<div class="k-foot"><span>Made with Deal Breaker by Nishtek · nishtek.in</span><span>${esc(date)}</span></div>`;

    let body;
    if (T.layout === 'classic') {
      body = `<div class="k-head">${PHOTO}<div class="k-headtxt">${ID}${BIO}</div></div>${STATS}<div class="k-two">${AUD}${POSTS}</div>${BRANDS}<div class="k-bottom">${RATES}${CONTACT}</div>${FOOT}`;
    } else if (T.layout === 'hero') {
      body = `<div class="k-banner"><div class="k-headtxt">${ID}${BIO}</div>${PHOTO}</div>
        <div class="k-body">${STATS}<div class="k-two">${AUD}${POSTS}</div>${BRANDS}<div class="k-bottom">${RATES}${CONTACT}</div>${FOOT}</div>`;
    } else if (T.layout === 'split') {
      body = `<aside class="k-side">${PHOTO}${ID}${BIO}<div class="k-side-end">${CONTACT}</div></aside>
        <div class="k-main">${STATS}${AUD}${POSTS}${BRANDS}${RATES}${FOOT}</div>`;
    } else {
      body = `<div class="k-ed-head">${PHOTO}<div class="k-headtxt">${ID}<h3 class="k-h k-about">About me</h3>${BIO}</div></div>
        ${STATS}
        <div class="k-two"><div class="k-col">${RATES}${POSTS}</div><div class="k-col">${AUD}${brands.length ? `<div class="bx k-brandbox">${BRANDS}</div>` : ''}</div></div>
        <div class="k-contactbar">${CONTACT}</div>${FOOT}`;
    }
    return `<div class="kit l-${T.layout} t-${T.id} s-${size}${v.sh ? ' has-sh' : ''}${v.upper ? ' upper' : ''}" style="${css}">${body}</div>`;
  }

  /* Render a kit into a box and scale it to fit the box width. */
  function mountKit(box, html, size) {
    box.innerHTML = html;
    const k = box.firstElementChild, S = SIZES[size] || SIZES.post;
    box.style.aspectRatio = S.w + '/' + S.h;
    const fit = () => { k.style.transform = `scale(${box.clientWidth / S.w})`; };
    fit();
    if (!box._ro && g.ResizeObserver) { box._ro = new ResizeObserver(() => { const kk = box.firstElementChild; if (kk) kk.style.transform = `scale(${box.clientWidth / (SIZES[box.dataset.size] || S).w})`; }); box._ro.observe(box); }
  }

  g.DB = { esc, parseNum, num, inr, compact, price, mascot, SIZES, TEMPLATES, SAMPLE, kitHTML, mountKit };
})(typeof window !== 'undefined' ? window : globalThis);
