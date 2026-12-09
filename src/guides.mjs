// Guide content. {{root}} is replaced with the relative path to the site root at build time.
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const script = (title, body) => `<div class="script"><div class="sh"><span>${title}</span><button type="button" data-copy>Copy</button></div><pre>${esc(body.trim())}</pre></div>`;
const tip = (t, b) => `<div class="callout"><b>${t}</b>${b}</div>`;
const warn = (t, b) => `<div class="callout warn"><b>${t}</b>${b}</div>`;
const note = (t, b) => `<div class="callout note"><b>${t}</b>${b}</div>`;

export const GUIDES = [
/* ------------------------------------------------------------------ */
{
  slug: 'how-to-price-brand-deals', emoji: '💸', color: 'lime', tag: 'Pricing',
  title: 'How to price a brand deal (even your first one)',
  desc: 'What brands actually pay for, the simple formula behind a fair price, and worked examples in ₹.',
  body: `
<h2>The short answer</h2>
<p>Brands pay for <strong>attention they can count</strong>. Followers are a vanity number. What really decides your price is how many people <em>actually watch</em> your posts, how much they react, and what the brand is asking you to make.</p>
<p>A fair starting point: take your average views, multiply by a rate per 1,000 views, then adjust for your niche, engagement, audience and the work involved.</p>
${tip('Fast way', `<p>Use the <a href="{{root}}app/#calc">Deal Breaker calculator</a>. It asks 7 small questions and shows you a price range, the number to quote, and the lowest you should accept.</p>`)}

<h2>What brands are paying for</h2>
<ul>
  <li><strong>Reach:</strong> average views on your recent posts, not your best one.</li>
  <li><strong>Quality:</strong> engagement (likes + comments ÷ views). It shows people trust you.</li>
  <li><strong>Fit:</strong> your niche and audience. Finance and tech brands have bigger budgets than meme pages.</li>
  <li><strong>Work:</strong> one story is less work than a scripted, edited reel.</li>
  <li><strong>Rights:</strong> if the brand wants to run your video as an ad, that is extra value and extra money.</li>
</ul>

<h2>The Deal Breaker formula</h2>
<p>Every number here is a starting point that you can tune as you learn your market.</p>
<table>
  <thead><tr><th>Step</th><th>What we use</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>1. Views value</td><td>Avg views ÷ 1,000 × rate per 1,000 views (Reels ₹400, Shorts ₹200, YouTube video ₹900)</td><td>10,000 views on Reels = ₹4,000</td></tr>
    <tr><td>2. Niche</td><td>×0.9 to ×1.5 (finance highest, memes lowest)</td><td>Beauty ×1.25</td></tr>
    <tr><td>3. Engagement</td><td>×0.8 (under 1%) up to ×1.4 (over 10%)</td><td>5% = ×1.10</td></tr>
    <tr><td>4. Audience</td><td>Mostly India ×1.0, mix ×1.15, mostly global ×1.4</td><td>India ×1.0</td></tr>
    <tr><td>5. Deliverable</td><td>Reel ×1.0, reel + 3 stories ×1.3, stories only ×0.4</td><td>Reel ×1.0</td></tr>
    <tr><td>6. Extras</td><td>Ad usage +30%, exclusivity +25%, fast delivery +20%, collab post +10%</td><td>None</td></tr>
  </tbody>
</table>
<p>Then we give you a range from <strong>80% to 125%</strong> of that number, rounded to ₹500. You quote the top, and you never go below the bottom.</p>

<h2>Worked example: a 20K creator</h2>
<p>Riya has 20K followers on Instagram, a lifestyle page, and her last reels average 8,000 views with about 4% engagement. The brand wants one reel.</p>
<ul>
  <li>Views value: 8 × ₹400 = ₹3,200</li>
  <li>Lifestyle ×1.0, engagement 4% ×1.10, India ×1.0, one reel ×1.0 = ₹3,520</li>
  <li>Range: <strong>₹3,000 to ₹4,500</strong>. Quote ₹4,500. Don’t go below ₹3,000.</li>
</ul>
<p>If the same brand also wants to run the reel as an ad for 30 days, add 30%. Now she quotes about ₹6,000.</p>

<h2>Barter vs paid</h2>
<p>Free products are fine when you are starting out <em>and</em> you genuinely want the product. But barter is still work, and in India it can still be taxable income for you (see the <a href="{{root}}guides/getting-paid-gst-tds/">getting paid guide</a>). Good rule: if the product is worth less than your floor price, ask for a fee on top.</p>
${script('Ask for a fee on a barter offer', `
Hi! Thanks for sending this over, I'd love to try the product. For a dedicated reel I usually charge ₹4,500. Since you're also sending the product, I can do it for ₹3,500 plus the product. Happy to share my recent numbers if that helps!`)}

<h2>When to charge more</h2>
<ul>
  <li>The brand wants <strong>ad usage</strong>, whitelisting or "partnership ads".</li>
  <li>They want <strong>exclusivity</strong> (no competitor work for a period).</li>
  <li>Script approval with many rounds, a shoot at a location, or props you must buy.</li>
  <li>A tight deadline that makes you drop other work.</li>
</ul>

<h2>When it is okay to go a little lower</h2>
<ul>
  <li>A long-term deal (3+ posts) where they pay on time.</li>
  <li>A brand you would happily post about anyway.</li>
  <li>Very simple deliverables, like a single story with a link.</li>
</ul>
<p>Even then, stay above your floor. Cheap deals teach brands that your work is cheap.</p>

<h2>Common mistakes</h2>
<ol>
  <li>Using your one viral reel as your "average views". Brands check.</li>
  <li>Giving ad usage rights for free because the brand said it is "standard".</li>
  <li>Saying a price first without asking what exactly they want.</li>
  <li>Not putting the final price and deliverables in writing.</li>
</ol>`
},
/* ------------------------------------------------------------------ */
{
  slug: 'how-to-negotiate-with-brands', emoji: '🤝', color: 'peach', tag: 'Negotiation',
  title: 'How to negotiate with brands (without losing the deal)',
  desc: 'Anchor high, trade scope instead of price, and copy-paste replies for every situation.',
  body: `
<h2>Negotiation is normal</h2>
<p>Brands and agencies negotiate every single deal. When they reply with a lower number, it does not mean they don’t like you. It means they are doing their job. Your job is to stay calm, stay friendly and protect your floor price.</p>

<h2>The 4 rules</h2>
<ol>
  <li><strong>Ask before you quote.</strong> What are the deliverables, dates, usage rights and exclusivity? The price depends on all of it.</li>
  <li><strong>Anchor high.</strong> Quote the top of your range. It leaves room to come down and still win.</li>
  <li><strong>Trade, don’t drop.</strong> If they want a lower price, remove something (stories, usage rights, revisions) instead of just cutting your fee.</li>
  <li><strong>Know your walk-away number.</strong> Decide your floor before the chat. Below it, say no politely.</li>
</ol>

<h2>Questions to ask first</h2>
${script('Before you quote', `
Hi! Thanks for reaching out, sounds exciting. Before I share my rate, could you tell me:
1. What exactly do you need (reel / stories / post)?
2. Timeline for the draft and the posting date?
3. Will you use the content as ads? If yes, for how long?
4. Any exclusivity with competitors?
5. Payment terms?`)}

<h2>When they say "our budget is lower"</h2>
${script('Counter with a smaller scope', `
Totally understand budgets! For ₹[their budget], I can do [smaller scope, e.g. 3 stories with a link] instead of a full reel. If the reel is important, my best price is ₹[counter]. Let me know what works better for you!`)}
${script('Hinglish version', `
Budget samajh sakti/sakta hoon! ₹[their budget] mein main [chhota scope, jaise 3 stories with link] kar sakti/sakta hoon. Agar reel hi chahiye toh best price ₹[counter] hoga. Batao kya better rahega!`)}

<h2>When they ask for "free" or "exposure"</h2>
${script('Polite no to unpaid work', `
Thank you for thinking of me! I only take paid collaborations right now since each video takes a lot of time to plan, shoot and edit. If there's a budget in future, I'd love to work together.`)}

<h2>When the offer is good</h2>
<p>Say yes quickly, but still confirm everything in writing. Use the <a href="{{root}}guides/brand-deal-checklist/">brand deal checklist</a> before you shoot.</p>

<h2>What not to say</h2>
<ul>
  <li>"Whatever you think is fair." You just gave away your power to set a price.</li>
  <li>"I’m new so I can do it for anything." Be honest about your numbers, not desperate.</li>
  <li>Long explanations of why you need money. A short, confident reply looks more professional.</li>
</ul>
${note('Use the tool', `<p>The <a href="{{root}}app/#reply">Reply to brand</a> screen fills these messages with your real price and stats, in English or Hinglish.</p>`)}`
},
/* ------------------------------------------------------------------ */
{
  slug: 'brand-deal-checklist', emoji: '✅', color: 'mint', tag: 'Contracts',
  title: 'The brand deal checklist: agree on this before you shoot',
  desc: 'Deliverables, dates, revisions, rights, payment. Get these in writing and most problems never happen.',
  body: `
<h2>Why this matters</h2>
<p>Most creator-brand fights happen because something was not clear: how many edits, when payment comes, or whether the brand can run your face in ads forever. A short written confirmation, even on email or WhatsApp, prevents most of it.</p>

<h2>The checklist</h2>
<table>
  <thead><tr><th>Item</th><th>What to confirm</th></tr></thead>
  <tbody>
    <tr><td>Deliverables</td><td>Exactly what you will post: 1 reel (30–60s), 3 stories with link sticker, etc.</td></tr>
    <tr><td>Platform & handle</td><td>Which account, and whether it is a collab post.</td></tr>
    <tr><td>Dates</td><td>Brief date, draft date, feedback date, posting date.</td></tr>
    <tr><td>Approvals & revisions</td><td>Script approval? How many revision rounds are included (1–2 is normal)?</td></tr>
    <tr><td>Usage rights</td><td>Organic only, or ads too? Which platforms? For how long? (See <a href="{{root}}guides/usage-rights-and-exclusivity/">usage rights</a>.)</td></tr>
    <tr><td>Exclusivity</td><td>Which competitors, and for how many days.</td></tr>
    <tr><td>Fee & taxes</td><td>The fee, whether GST is extra, and any TDS they will deduct.</td></tr>
    <tr><td>Payment terms</td><td>Advance %, balance due date (e.g. within 30 days of posting), invoice details.</td></tr>
    <tr><td>Product</td><td>Do you keep it? Who pays shipping or returns?</td></tr>
    <tr><td>Post duration</td><td>How long the post must stay up (e.g. 6 months minimum).</td></tr>
    <tr><td>Cancellation</td><td>If they cancel after you shoot, you still get paid (a "kill fee", often 50%).</td></tr>
    <tr><td>Disclosure</td><td>You will label it as an ad. That is the law (see <a href="{{root}}guides/ad-disclosure-rules-india/">disclosure rules</a>).</td></tr>
  </tbody>
</table>

<h2>A simple confirmation message</h2>
${script('Deal confirmation (email or WhatsApp)', `
Hi [Name], confirming our collaboration:

• Deliverables: [1 reel + 3 stories] on @[handle]
• Draft by: [date] · Posting on: [date]
• Revisions: 1 round included
• Usage: organic only on my page (paid ads not included)
• Exclusivity: none
• Fee: ₹[amount] + GST if applicable
• Payment: 50% advance, balance within [15/30] days of posting
• Kill fee: 50% if cancelled after the shoot

Please reply "confirmed" and I'll get started. Thanks!`)}
${tip('Keep it simple', '<p>You don’t need a lawyer for every small deal. A clear written confirmation like this, plus the brand replying "confirmed", is already much better than a phone call.</p>')}

<h2>Before you sign a brand’s contract</h2>
<ul>
  <li>Search for words like <strong>perpetual</strong>, <strong>in perpetuity</strong>, <strong>all media</strong> or <strong>worldwide</strong>. These often mean unlimited usage. Ask to change them, or charge a lot more.</li>
  <li>Check that payment has a fixed date, not "after campaign review".</li>
  <li>Check what happens if you are sick or the brand delays the brief.</li>
  <li>For big contracts, ask a lawyer to read it. It costs less than a bad deal.</li>
</ul>
${warn('Not legal advice', '<p>This guide is general information to help you ask the right questions. For contracts with large amounts, talk to a qualified lawyer.</p>')}`
},
/* ------------------------------------------------------------------ */
{
  slug: 'usage-rights-and-exclusivity', emoji: '📢', color: 'lilac', tag: 'Rights',
  title: 'Usage rights & exclusivity, explained simply',
  desc: 'When a brand runs your video as an ad, that is a new product. Here is how to price it.',
  body: `
<h2>Organic vs paid usage</h2>
<p><strong>Organic</strong> means the content lives on your page (and maybe a collab post). <strong>Paid usage</strong> means the brand puts money behind your video: they run it as an ad, boost it, use it on their website, or show it on billboards. Paid usage reaches far more people, so it is worth more.</p>

<h2>Common terms you will hear</h2>
<ul>
  <li><strong>Whitelisting / partnership ads:</strong> the brand runs ads from your handle. People see your name, but the brand controls the ad.</li>
  <li><strong>Repurposing:</strong> the brand reposts your video on their page, website or emails.</li>
  <li><strong>Usage period:</strong> how long they may use it. 30, 60 or 90 days are common.</li>
  <li><strong>Perpetual:</strong> forever. Avoid, or charge a lot.</li>
</ul>

<h2>How to price usage</h2>
<table>
  <thead><tr><th>Usage asked</th><th>Typical add-on</th></tr></thead>
  <tbody>
    <tr><td>Repost on brand page only</td><td>+10% (often a collab post)</td></tr>
    <tr><td>Paid ads, 30 days</td><td>+30%</td></tr>
    <tr><td>Paid ads, 90 days</td><td>+60% to +90%</td></tr>
    <tr><td>Ads on TV, OTT, outdoor</td><td>Separate negotiation, much higher</td></tr>
    <tr><td>Perpetual / all media</td><td>Avoid, or 2–3× your fee</td></tr>
  </tbody>
</table>
<p>Deal Breaker adds +30% for 30 days of ad usage. Increase it for longer periods.</p>

<h2>Exclusivity</h2>
<p>Exclusivity means you can’t work with competitors for some time. Every day of exclusivity is money you might lose, so it should be paid.</p>
<ul>
  <li>Ask for a <strong>clear list</strong> of competitors, not "any brand in beauty".</li>
  <li>Keep it short: 15 to 30 days after posting is common.</li>
  <li>Deal Breaker adds +25% for 30 days. Charge more for longer or wider categories.</li>
</ul>
${script('Asking to narrow usage', `
Happy to allow usage! My quote covers organic posting on my page. For paid ads, the usage fee is +30% for 30 days on Instagram and Facebook. If you need longer or other platforms, I can share a quote for that too.`)}
${tip('Always write the end date', '<p>"Usage for 30 days from posting date, on Meta ads only" is clear. "Usage rights included" is not.</p>')}`
},
/* ------------------------------------------------------------------ */
{
  slug: 'getting-paid-gst-tds', emoji: '🧾', color: 'butter', tag: 'Money & tax',
  title: 'Getting paid: invoices, GST and TDS basics',
  desc: 'How to send an invoice, follow up on late payments, and what GST and TDS mean for creators in India.',
  body: `
${warn('Read this first', '<p>This is simple, general information, not tax advice. Tax rules change. India’s new Income-tax Act, 2025 replaced the old 1961 Act from <strong>1 April 2026</strong> and renumbered many sections. Always confirm your situation with a chartered accountant (CA).</p>')}

<h2>Send a proper invoice</h2>
<p>An invoice is a bill you send the brand after (or before) the work. Brands pay faster when the invoice is clear. Include:</p>
<ul>
  <li>Your name, address, PAN, and GSTIN if you are registered</li>
  <li>Brand’s legal name, address and GSTIN (ask them)</li>
  <li>Invoice number and date</li>
  <li>What you delivered (e.g. "1 Instagram reel + 3 stories, posted on 12 March")</li>
  <li>Amount, GST (if any) and total</li>
  <li>Bank details or UPI, and the due date</li>
</ul>
${tip('Free tool', '<p>Need an invoice quickly? Nishtek also has a free <a href="https://nishtek.in/invoice-mitra/" target="_blank" rel="noopener noreferrer">invoice maker</a>.</p>')}

<h2>Payment terms</h2>
<p>Ask for <strong>50% advance</strong> on bigger deals, and the balance within 15 to 30 days of posting. Write it in your deal confirmation and on the invoice.</p>
${script('Polite payment reminder', `
Hi [Name], hope you're doing well! Just a gentle reminder that invoice #[number] for ₹[amount] was due on [date]. Sharing it again here. Could you please confirm when the payment will be processed? Thank you!`)}
${script('Second reminder (firm but polite)', `
Hi [Name], following up again on invoice #[number] (₹[amount]), now [X] days overdue. Please share the payment date by [date]. Happy to help if anything is missing from my side.`)}

<h2>GST in simple words</h2>
<ul>
  <li>Creator services like sponsored posts are generally treated as services, and GST on them is usually <strong>18%</strong>.</li>
  <li>You must register for GST once your total income from services crosses <strong>₹20 lakh in a financial year</strong> (₹10 lakh in some special category states). Some situations, such as working with brands in other states or abroad, can have different rules, so check with a CA.</li>
  <li>If you are registered, you add GST to your invoice and file returns. If you are not registered, you don’t charge GST.</li>
</ul>
<p>Check the latest rules on the official <a href="https://www.gst.gov.in/" target="_blank" rel="noopener noreferrer">GST portal</a>.</p>

<h2>TDS in simple words</h2>
<p>TDS (tax deducted at source) means the brand cuts a small part of your payment and deposits it with the government in your PAN. It is <strong>not a loss</strong>: it counts as tax you have already paid, and you can claim it back when you file your income tax return.</p>
<ul>
  <li><strong>On fees:</strong> brands often deduct TDS from cash payments to creators, commonly around 10% for professional fees (or a lower rate if they treat it as contract work). There is a yearly threshold below which no TDS is deducted, so small one-off deals may not have it.</li>
  <li><strong>On free products and perks:</strong> if a business gives you products or benefits worth more than <strong>₹20,000 in a year</strong> and you keep them, the brand may have to deduct 10% TDS on that value too. This was section 194R under the old Act; under the new Act it sits within the TDS provisions of section 393.</li>
  <li>Check deducted TDS in your <strong>Form 26AS / AIS</strong> on the <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer">income tax portal</a>.</li>
</ul>

<h2>Good money habits</h2>
<ol>
  <li>Get a PAN-linked bank account just for creator income.</li>
  <li>Save every invoice, contract and payment screenshot in one folder.</li>
  <li>Keep 20–30% of each payment aside for tax.</li>
  <li>File your income tax return every year, even if your income is small.</li>
</ol>`
},
/* ------------------------------------------------------------------ */
{
  slug: 'ad-disclosure-rules-india', emoji: '🏷️', color: 'pink', tag: 'Rules',
  title: '#ad rules in India: how to disclose brand deals',
  desc: 'ASCI guidelines and consumer law in plain words, so your account and your brand deals stay safe.',
  body: `
<h2>The rule in one line</h2>
<p>If a brand gave you <strong>money, free products, discounts, trips or any benefit</strong>, and you are talking about that brand, your audience must be told clearly, upfront, that it is an ad.</p>
<p>In India this comes from the Advertising Standards Council of India (<strong>ASCI</strong>) influencer guidelines and from the Department of Consumer Affairs’ endorsement guidelines under the Consumer Protection Act, 2019. Brands and creators can both face action for hidden ads.</p>

<h2>How to label it</h2>
<ul>
  <li>Use a clear label such as <strong>#ad</strong>, <strong>#collab</strong>, <strong>#sponsored</strong>, <strong>#partnership</strong> or <strong>#gifted</strong> (for free products).</li>
  <li>Put it at the <strong>start</strong> of the caption, not hidden after 20 hashtags or the "more" button.</li>
  <li>Use the platform tool too: Instagram’s <em>Paid partnership</em> label or YouTube’s <em>Includes paid promotion</em> setting.</li>
  <li><strong>Videos:</strong> say it out loud and show it on screen ("This video is sponsored by…").</li>
  <li><strong>Stories:</strong> the label must stay visible for the whole story, on every frame.</li>
  <li>Use the same language as your content. A Hindi video can say "yeh ek paid partnership hai".</li>
</ul>
${tip('Simple test', '<p>Could a viewer who only watches the first 3 seconds understand that this is an ad? If not, the label is not clear enough.</p>')}

<h2>Be honest about the product</h2>
<ul>
  <li>Only talk about experiences you actually had. Use the product before reviewing it.</li>
  <li>Don’t repeat claims you can’t back up ("cures acne in 3 days").</li>
  <li>Filters that change how a beauty product looks on you can mislead people. Avoid them in product demos.</li>
</ul>

<h2>Extra care for health and finance</h2>
<p>Health, fitness, nutrition and money advice can hurt people if it is wrong. ASCI expects creators giving such advice to have the right qualification and to share it. If you talk about stocks or investments, check the SEBI rules on investment advice and on working with registered entities before taking any deal.</p>

<h2>What if you get it wrong?</h2>
<p>ASCI can ask you to edit or remove the post and can publish names of non-compliant creators. Under consumer law, authorities can act against misleading endorsements, which can include fines. It is much easier to just label every deal clearly.</p>
${note('Check the source', '<p>Rules are updated from time to time. Read the latest guidelines on <a href="https://www.ascionline.in/" target="_blank" rel="noopener noreferrer">ascionline.in</a> and the Department of Consumer Affairs website.</p>')}`
},
/* ------------------------------------------------------------------ */
{
  slug: 'how-to-make-a-media-kit', emoji: '🗂️', color: 'sky', tag: 'Media kit',
  title: 'How to make a media kit brands actually read',
  desc: 'What to put in it, what to leave out, and how to keep it to one beautiful page.',
  body: `
<h2>What a media kit is</h2>
<p>A media kit is your creator CV: one page that shows a brand who you are, who watches you and what you can do for them. A good one makes you look professional and saves a lot of back-and-forth.</p>

<h2>What to include</h2>
<ol>
  <li><strong>Photo, name, handle and city.</strong> A clear, well-lit face photo works best.</li>
  <li><strong>One-line bio.</strong> What you make and for whom. "Budget skincare for college girls" beats "content creator".</li>
  <li><strong>Key stats:</strong> followers, average views, engagement rate, main platform.</li>
  <li><strong>Audience:</strong> top age group, gender split, top cities. Brands love this.</li>
  <li><strong>Top 3 posts</strong> with views, ideally related to brands.</li>
  <li><strong>Brands worked with</strong> (only real ones, even small).</li>
  <li><strong>Rates</strong> (optional) and <strong>contact</strong> details.</li>
</ol>

<h2>Where to find your numbers</h2>
<ul>
  <li><strong>Instagram:</strong> Professional dashboard → Insights → Accounts reached / Total followers (for age, gender, cities).</li>
  <li><strong>YouTube:</strong> YouTube Studio → Analytics → Audience.</li>
  <li>Use the last <strong>30–90 days</strong>, not all-time numbers.</li>
</ul>

<h2>Design tips</h2>
<ul>
  <li><strong>One page.</strong> Brands spend under a minute on it.</li>
  <li><strong>Big numbers, short words.</strong> Make stats easy to scan.</li>
  <li><strong>Match your vibe.</strong> A finance creator can pick Clean or Editorial; a meme page can go Pop.</li>
  <li><strong>Right format:</strong> PNG for DMs, PDF for email, Story size for WhatsApp.</li>
  <li>Update it <strong>every month</strong>. Old stats look lazy.</li>
</ul>
${tip('Make one in 5 minutes', `<p>Pick a look from <a href="{{root}}templates/">12 free templates</a>, and the <a href="{{root}}app/#kit">media kit builder</a> fills in your stats from the calculator. You can save it as PNG, JPG, WebP or PDF.</p>`)}

<h2>Should you show rates?</h2>
<p>Showing rates saves time and filters out brands with no budget. Hiding them lets you price each deal separately. A good middle path: show a "starting from" price for your main deliverable.</p>

<h2>Don’t</h2>
<ul>
  <li>Inflate numbers. Brands can ask for screenshots and will stop trusting you.</li>
  <li>List brands you never worked with.</li>
  <li>Use tiny text or 5 different fonts.</li>
</ul>`
},
/* ------------------------------------------------------------------ */
{
  slug: 'how-to-pitch-brands', emoji: '📬', color: 'peach', tag: 'Pitching',
  title: 'How to pitch brands and actually get replies',
  desc: 'Find the right brands, write a short pitch, and follow up without being annoying.',
  body: `
<h2>Don’t wait for DMs</h2>
<p>Many creators get their first paid deal by pitching, not by waiting. Brands are busy. A short, specific pitch that shows you already know their product often gets a reply.</p>

<h2>Find the right brands</h2>
<ul>
  <li>Brands you already use and like. Your content will feel real.</li>
  <li>Brands that already work with creators your size. Look at tagged posts and "Paid partnership" labels.</li>
  <li>New D2C brands in your niche. They need creators and move fast.</li>
  <li>Local businesses in your city: cafes, salons, gyms, coaching centres.</li>
</ul>

<h2>Find the right person</h2>
<p>Look for the brand’s marketing or influencer email on their website, LinkedIn, or Instagram bio. "collabs@", "marketing@" or "partnerships@" are common. DMs work for small brands.</p>

<h2>A pitch that works</h2>
${script('Email pitch', `
Subject: Reel idea for [Brand] · [your niche] creator, [X]K followers

Hi [Name],

I'm [your name] (@[handle]), I make [niche] content for [audience], mostly [age] in [cities].

I've been using [product] for [time] and have an idea: [one-line video idea].

My recent reels average [X]K views with [Y]% engagement. My media kit is attached.

Would you be open to a collaboration this month?

Thanks,
[Name] · [phone]`)}
${script('Short DM pitch', `
Hi [Brand] team! I'm @[handle], a [niche] creator ([X]K followers, ~[Y]K avg views). I genuinely love [product] and have a reel idea: [idea]. Can I share my media kit? 😊`)}

<h2>Follow up once or twice</h2>
${script('Follow-up after 5–7 days', `
Hi [Name], just bumping this up in case it got buried! Happy to adjust the idea to fit your current campaigns. Thanks!`)}
<p>If there is no reply after two follow-ups, move on. Try again in a few months with fresh numbers.</p>

<h2>Make your pitch stronger</h2>
<ul>
  <li>Send a media kit (PNG for DMs, PDF for email).</li>
  <li>Make one unpaid "spec" post about a brand you love. It shows what you can do.</li>
  <li>Keep it short. Five sentences is enough.</li>
  <li>Personalise every pitch. Copy-paste mass emails get ignored.</li>
</ul>`
},
/* ------------------------------------------------------------------ */
{
  slug: 'brand-deal-scams-red-flags', emoji: '🚩', color: 'pink', tag: 'Safety',
  title: 'Brand deal scams & red flags to watch for',
  desc: 'Fake collabs, pay-to-play offers and phishing links target creators every day. Here is how to spot them.',
  body: `
<h2>The big ones</h2>
<ul>
  <li><strong>Pay to collab:</strong> "You are selected as a brand ambassador! Just buy the product / pay a registration fee." Real brands pay you, not the other way round.</li>
  <li><strong>Fake verification or "copyright" DMs:</strong> messages saying your account will be banned unless you click a link and log in. Never log in from a DM link.</li>
  <li><strong>OTP or password requests:</strong> no real brand, agency or platform ever needs your OTP or password.</li>
  <li><strong>Fake brand emails:</strong> they copy a real brand’s name but write from a Gmail or a strange domain, and ask you to download a "brief" file (often malware).</li>
  <li><strong>Task scams:</strong> "Like these videos and earn money daily." These lead to deposits you never get back.</li>
</ul>
${warn('Golden rule', '<p>If someone asks <strong>you</strong> to pay money, share an OTP, log in from a link, or install an app to "start the collaboration", stop. It is a scam.</p>')}

<h2>How to check a brand is real</h2>
<ol>
  <li>Does the email come from the brand’s real website domain?</li>
  <li>Does the brand’s official Instagram follow the person or agency contacting you?</li>
  <li>Search "[brand name] + scam" and check the brand’s website for a contact email.</li>
  <li>Ask for a written brief and payment terms before doing anything.</li>
</ol>

<h2>Unfair (not scam, but say no or negotiate)</h2>
<ul>
  <li>Unlimited revisions.</li>
  <li>Perpetual usage rights for a tiny fee.</li>
  <li>Payment "after campaign results" with no fixed date.</li>
  <li>Exclusivity for months with no extra money.</li>
  <li>Being asked to post before any written confirmation.</li>
</ul>

<h2>If you were scammed</h2>
<p>Report the account on the platform, change your passwords, turn on two-factor authentication, and report financial fraud on India’s official cybercrime portal <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">cybercrime.gov.in</a> or the national helpline <strong>1930</strong> as soon as possible.</p>`
},
/* ------------------------------------------------------------------ */
{
  slug: 'creator-glossary', emoji: '📖', color: 'lilac', tag: 'Basics',
  title: 'Creator glossary: brand deal words, explained',
  desc: 'CPM, ER, whitelisting, kill fee, net 30 and more, in simple words.',
  body: `
<h2>Numbers</h2>
<dl>
  <dt><strong>Reach</strong></dt><dd>How many different people saw your post.</dd>
  <dt><strong>Views / plays</strong></dt><dd>How many times your video was played.</dd>
  <dt><strong>Engagement rate (ER)</strong></dt><dd>(Likes + comments) ÷ views × 100. Some brands also add shares and saves.</dd>
  <dt><strong>CPM</strong></dt><dd>Cost per mille: what a brand pays for every 1,000 views.</dd>
  <dt><strong>CPV</strong></dt><dd>Cost per view.</dd>
  <dt><strong>CTR</strong></dt><dd>Click-through rate: how many people clicked your link out of those who saw it.</dd>
</dl>
<h2>Deal terms</h2>
<dl>
  <dt><strong>Deliverables</strong></dt><dd>The exact content you will post: 1 reel, 3 stories, etc.</dd>
  <dt><strong>Brief</strong></dt><dd>The brand’s instructions: key message, do’s and don’ts, dates.</dd>
  <dt><strong>Barter</strong></dt><dd>Payment in free products instead of money.</dd>
  <dt><strong>Retainer</strong></dt><dd>A monthly deal for regular content, usually at a better total price.</dd>
  <dt><strong>UGC</strong></dt><dd>User-generated content: videos you make for the brand to post or run as ads, not on your page.</dd>
  <dt><strong>Usage rights</strong></dt><dd>Permission for the brand to use your content, and where and for how long.</dd>
  <dt><strong>Whitelisting / partnership ads</strong></dt><dd>Brand runs ads from your handle.</dd>
  <dt><strong>Exclusivity</strong></dt><dd>You don’t work with competitors for a set time.</dd>
  <dt><strong>Kill fee</strong></dt><dd>What you get paid if the brand cancels after you started work.</dd>
  <dt><strong>Net 30</strong></dt><dd>Payment due 30 days after the invoice.</dd>
</dl>
<h2>Money words</h2>
<dl>
  <dt><strong>Invoice</strong></dt><dd>Your bill to the brand.</dd>
  <dt><strong>GST / GSTIN</strong></dt><dd>Goods and Services Tax, and your GST registration number.</dd>
  <dt><strong>TDS</strong></dt><dd>Tax the brand deducts and deposits against your PAN. You can claim it while filing your return.</dd>
  <dt><strong>PAN</strong></dt><dd>Your permanent account number for income tax.</dd>
</dl>`
}
];
