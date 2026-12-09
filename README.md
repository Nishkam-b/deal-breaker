# Deal Breaker · Creator Rate Calculator

Live: https://nishtek.in/deal-breaker/

A free, app-like tool for Indian Instagram and YouTube creators:

1. **Calculate a fair brand-deal price** in ₹ (7-step wizard, one question per screen)
2. **Reply to brands** with ready English / Hinglish messages
3. **Make a media kit** in 4 designs and download it as PNG or PDF

No sign-up, no backend, no tracking. Everything stays in the browser (localStorage). It never scrapes Instagram or YouTube.

## Files
- `index.html`: the whole app (HTML, CSS and JS inline)
- `sw.js`: optional offline cache. Bump `VERSION` after each change.

## Tuning the rates
All numbers live in the `CONFIG` object at the top of the script in `index.html`:
CPM per platform, niche, engagement, audience and deliverable multipliers, add-on percentages, the ₹1,500 floor, and the 0.8×–1.25× range rounded to ₹500.

## Libraries
html2canvas and jsPDF (MIT, from cdnjs, loaded only on export). Fonts: Bricolage Grotesque and Plus Jakarta Sans (SIL OFL, via Fontsource on jsDelivr).

Vibecoded by [@nishkambhatia](https://www.instagram.com/nishkambhatia/)
