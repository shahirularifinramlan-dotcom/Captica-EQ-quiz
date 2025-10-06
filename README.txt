# Executive Excellence EQ Booth Quiz (Instant Result) — #CapticaEQ

This is a lightweight web app (HTML/CSS/JS) you can host for FREE (Google Apps Script Web App or GitHub Pages) and turn into a QR-enabled EQ quiz.
Participants answer 15 Likert-scale questions and instantly see their EQ persona with a short description.

Personas:
1. The Collaborator (Social Skills)
2. The Energizer (Motivation)
3. The Connector (Empathy)
4. The Calm Anchor (Self‑Regulation)
5. The Reflector (Self‑Awareness)

## Option A — Deploy as a Google Apps Script Web App (recommended for Google ecosystem)
1) Go to https://script.google.com/ and create a **New project**.
2) Add 3 files and paste the contents from this zip:
   - `Code.gs`  — boilerplate to serve the HTML
   - `Index.html` — paste content from `index.html`
   - `styles.css`  — paste content from `styles.css` (as an HTML file named `styles.css`)
   - `script.js`   — paste content from `script.js` (as an HTML file named `script.js`)
3) Set `Code.gs` content from this README (below).
4) Click **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone with the link**
   - Deploy → Authorize.
5) You’ll get a public URL. Print it as a **QR code** for your booth.

**Code.gs** content:
```
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Executive Excellence EQ Booth Quiz')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
```

> Note: In Apps Script, add the assets as HTML files: `index`, `styles`, `script`. Then reference them in `index.html` with `<?!= HtmlService.createHtmlOutputFromFile('styles').getContent(); ?>` if you prefer inlined styles. The provided `index.html` references external files for local/static hosting — both approaches work.

## Option B — Host on GitHub Pages / Netlify (static hosting)
1) Upload all files to a public repository or a Netlify site.
2) Share the public URL; make a QR code for it (free with many QR generators).

## Optional: Data Collection
If you want to collect anonymized responses, you can:
- Embed a Google Apps Script to POST results to a Google Sheet; or
- Host this inside a simple Firebase/Netlify function.

## Branding
- Replace the title or footer in `index.html` with your event name.
- Keep **#CapticaEQ** tag so participants can share.

Good luck with your booth! 🎉
