# The Dream Architect — promotional website

A self-contained, three-language (English / Français / العربية) promotional site for the Meknes science-fiction feature. It is built with plain HTML, CSS and JavaScript — no build step or dependencies.

## Files

- `index.html` — all page content and structure
- `styles.css` — cinematic responsive design, including RTL support
- `app.js` — translations, language switcher, navigation, reveal animations and contact form
- `README.md` — this file

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Before publishing

1. **Contact details** — `app.js` currently uses `faical.benhaida@gmail.com`, and the contact section also lists `+212 724821739`. Update these if the production contact details change.
2. **Title** — the treatment lists a placeholder working title. The site uses **The Dream Architect** / **L'Architecte des Rêves** / **مهندس الأحلام** as a suggested brand. Update `heroTitle`, `brand`, `footerNote` and meta strings in `app.js` if a different title is chosen.
3. **Links & legal details** — add distribution links, social links and any partnership deck or pitch document as needed.

## Language behaviour

- The switcher in the header lets visitors choose EN, FR or AR.
- Arabic switches the page to right-to-left layout automatically.
- The choice is saved in `localStorage`; first-time visitors are detected from their browser language.

## Contact form

The form posts directly to Web3Forms and shows an inline success or error message in the visitor's chosen language. Submissions appear in the Web3Forms dashboard and are emailed to the account owner.

- Access key: stored in `index.html` as the hidden `access_key` field. Web3Forms access keys are public form identifiers; rotate the key in the Web3Forms dashboard if needed.
- Spam protection: a hidden `botcheck` field is included.
- Reply-to: Web3Forms uses the visitor's `email` field automatically.
- Direct contact: `faical.benhaida@gmail.com` and `+212 724821739` remain visible in the contact section.
