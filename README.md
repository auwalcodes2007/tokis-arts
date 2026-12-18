# Tokis Arts

A custom-coded website foundation using semantic HTML, CSS, and vanilla JavaScript. No framework, package manager, or third-party dependency is required.

## Local preview

1. Open this folder in VS Code.
2. Start a local static server from the project root:

   ```sh
   python3 -m http.server 8000
   ```

3. Visit <http://localhost:8000> in a browser. Stop the server with `Ctrl+C`.

Alternatively, open `index.html` directly in a browser. A local server is recommended for consistent asset loading and future browser features.

## Project layout

- `index.html` — document metadata and semantic page landmarks.
- `assets/css/styles.css` — neutral foundation styles and replaceable design tokens.
- `assets/js/main.js` — reserved for small, necessary progressive enhancements.
- `assets/images/` — approved, optimized photographic and illustration assets.
- `assets/icons/` — approved icons, logo assets, and favicon files.

## Content and design

The page intentionally contains no business copy or visual design. Add only facts and assets approved by Tokis Arts. Replace the neutral CSS defaults after the brand direction is confirmed. Keep core content and navigation usable without JavaScript.
