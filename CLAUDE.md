# TLS Development website

Plain HTML site with no build step. Vercel publishes every push to `main` to
https://www.tlsdevelopment.com.my, so treat `main` as the live site.

## Publishing

- Make changes on a branch. Push to `main` only after the owner approves that change.
- Preview locally with `python3 -m http.server 8000`; the shared navbar and footer
  do not load from `file://`.
- Check pages at phone width as well as desktop.

## Editing

- `components.js` holds the shared navbar, footer and contact details (`CFG`).
  After editing it, raise the `components.js?v=N` number on every page that loads it.
- Contact numbers are also written directly into the pages. When one changes, search
  all `*.html` files too. `arunika-residency.html` uses a different sales number.
- New English text on the main pages needs a matching entry in the `BM` dictionary
  in `components.js`.
- `arunika-residency.html` and `pokok-sena.html` are standalone Malay pages with their
  own styling, navbar and footer. Do not mix their styles with the main pages.
- Keep new images under 500 KB.
- This repository is public. Never commit customer data or passwords.
