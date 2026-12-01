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

1. **Contact email** — open `app.js` and replace `CONTACT_EMAIL = "hello@example.com"` with the real production address. The same value is applied to the visible email link and the contact form.
2. **Title** — the treatment lists a placeholder working title. The site uses **The Dream Architect** / **L'Architecte des Rêves** / **مهندس الأحلام** as a suggested brand. Update `heroTitle`, `brand`, `footerNote` and meta strings in `app.js` if a different title is chosen.
3. **Links & legal details** — add distribution links, social links and any partnership deck or pitch document as needed.

## Language behaviour

- The switcher in the header lets visitors choose EN, FR or AR.
- Arabic switches the page to right-to-left layout automatically.
- The choice is saved in `localStorage`; first-time visitors are detected from their browser language.

## Contact form

The form validates required fields and opens the visitor's email app with a pre-filled message. It does not send data to a server. Replace the mailto approach with a real endpoint if you want submissions stored directly.
