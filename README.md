# Deal Breaker by Nishtek

Live: https://nishtek.in/deal-breaker/

Free tools and plain-language guides that help Indian Instagram and YouTube creators price brand deals, reply to brands and send a media kit. No sign-up, no backend, no tracking: everything stays in the browser.

## What's on the site
| Path | What it is |
|---|---|
| `/` | Landing page |
| `/app/` | The tool: rate calculator, reply to brand, media kit builder, saved |
| `/templates/` | Gallery of 12 media kit templates (4 layouts × 3 looks, 3 sizes) |
| `/guides/` | 10 guides: pricing, negotiation, deal checklist, usage rights, GST & TDS, #ad rules, media kits, pitching, scams, glossary |
| `/faq/`, `/terms/`, `/privacy/` | FAQ and legal pages |

Media kits export as PNG, JPG, WebP, PDF, A4 print PDF, share sheet, clipboard image, and a `.json` backup that can be restored.

## Editing
- **Tool:** edit `app/index.html` directly. Rate numbers live in the `CONFIG` object at the top of its script.
- **Templates:** `assets/shared.js` (`TEMPLATES`, `kitHTML`) and `assets/kit.css`.
- **Site pages:** content is in `src/build.mjs` (landing, templates, FAQ, legal) and `src/guides.mjs` (guides). After editing, run:

```
node src/build.mjs
```

That regenerates every page, `sitemap.xml` and `sw.js` (with a new cache version, so returning visitors get the update). Commit the generated files.

## Libraries
html2canvas and jsPDF (MIT, from cdnjs, loaded only on export). Fonts: Bricolage Grotesque and Plus Jakarta Sans (SIL OFL, via Fontsource on jsDelivr).

Vibecoded by [@nishkambhatia](https://www.instagram.com/nishkambhatia/)
