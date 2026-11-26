# brayanortiz.com

Personal executive website and Box Box Analytics portal for Brayan Ortiz (`brayano.github.io`), built as a zero-build static site for GitHub Pages.

## Architecture
- `index.html` — Single-page executive profile & Box Box Analytics lab with hash-synced section routing (`#overview`, `#bba`, `#research`, `#contact`) and automatic dual-mode theme switching (Executive Light Mode vs. Pit-Wall Telemetry Dark Mode).
- `links/index.html` — Standalone mobile-first bio hub (`brayanortiz.com/links`) for Instagram and TikTok profiles.
- `404.html` — Clean fallback that redirects path-style routes (`/overview`, `/bba`, `/research`, `/contact`) to `/#<section>`.
- `assets/css/styles.css` — Unified CSS custom property design system (`Newsreader`, `Inter`, `JetBrains Mono`).
- `assets/js/site-config.js` — Centralized configuration for profile copy, links, feature flags, Substack embed, and Formspree endpoint.
- `assets/js/main.js` & `assets/js/links.js` — Client-side navigation, research filters, teardown preview modal, Formspree AJAX handler, and bio-hub hydration.
- `CNAME` — Custom domain binding (`brayanortiz.com`).

## Local Preview
Run a static HTTP server from the repository root (no Node build step required):

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` and `http://localhost:8000/links/`.

## Configuration & Launch Checklist
1. **Formspree Contact Form:** Replace `YOUR_FORMSPREE_ID` in `assets/js/site-config.js` and `index.html`.
2. **Umami Analytics:** Replace `YOUR_UMAMI_WEBSITE_ID` in `index.html` and `links/index.html`.
3. **Substack Embed:** Replace `YOUR_SUBSTACK_EMBED_URL` in `assets/js/site-config.js` with your Substack embed iframe URL (and update `publicationUrl` if needed).
4. **TikTok Launch Toggle:** Set `features.tiktokEnabled: true` and `links.tiktok` in `assets/js/site-config.js`.
5. **January 2027 Role Swap:** Update the `profile` block at the top of `assets/js/site-config.js` (marked `ONE-LINE ANNOUNCEMENT SWAP`), and mirror the title/meta description in `index.html` for crawlers.
