# Tokis Arts

A custom-coded editorial concept homepage using semantic HTML, CSS, and vanilla JavaScript. No framework, package manager, build step, or third-party dependency is required.

## Local preview

1. Open this folder in VS Code.
2. From the project root, start a local static server:

   ```sh
   python3 -m http.server 8000
   ```

3. Visit <http://localhost:8000> in a browser. Stop the server with `Ctrl+C`.

Alternatively, open `index.html` directly in a browser. A local server is recommended for consistent asset loading.

## Project layout

- `index.html` — homepage content, semantic landmarks, and the demo enquiry form.
- `assets/css/styles.css` — palette tokens, editorial layouts, responsive rules, and accessibility states.
- `assets/js/main.js` — mobile navigation and a local-only demo form confirmation.
- `assets/images/` — locally stored, optimized WebP imagery used by the homepage.
- `assets/icons/` — approved icons, logo assets, and favicon files.

## Demo scope

This is a proposed visual and copy concept, not a factual company profile. The gallery is explicitly illustrative and does not represent completed Tokis Arts projects. The sample copy does not assert company history, clients, awards, qualifications, certifications, or contact details.

The enquiry form is a visual demonstration only. It has no backend or submission endpoint; with JavaScript enabled, submitting valid fields displays a confirmation that details were not sent or saved. Without JavaScript, the submit button remains disabled, so no form submission is possible. The responsive menu and demo confirmation are the only interactive behaviors.
