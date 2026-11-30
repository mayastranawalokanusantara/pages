---
id: "002"
title: "Redesign pages flat and add SVG harness showcases"
type: "feature"
status: "done"
created_at: "2026-11-30"
updated_at: "2026-11-30"
---

# [Feature] Redesign pages flat and add SVG harness showcases

## Description
Flatten the entire site to one continuous canvas, enlarge and simplify the type
system, and replace the CSS-only product sketches with real SVG artwork that
recreates the Mayacode harness interface for the landing page and work page.

## Acceptance Criteria
- [x] Background is one flat surface with no alternating bands, gradients, blur, or shadows
- [x] Typography uses fewer sizes, one sans family, and a much larger display scale
- [x] Cards, buttons, forms, header, and footer follow the flat hairline system
- [x] Landing page uses a large Mayacode workspace SVG as the primary showcase
- [x] Landing page includes additional SVG harness states for approval and terminal review
- [x] Work page uses the SVG artwork instead of the CSS-only workspace sketch
- [x] Company copy positions AI integration as the focus, with Mayacode as the open source flagship
- [x] Footer and favicon use `assets/logo/logo.png`; the navbar contains only the clock
- [x] Navbar left side shows a live UTC+7 digital clock instead of the Mayastra wordmark
- [x] Official contact email is `contact@mayastranawaloka.com` across every page and script
- [x] Only `index.html` lives at the root; every other page lives in `site-pages/`
- [x] All five content pages remain responsive, accessible, and internally linked
- [x] Browser checks pass at 1440, 390, and 320 widths in light and dark themes
- [x] Screenshots reviewed for flat backgrounds, large type, SVG rendering, and overflow
- [x] README and task records document the new design and assets

## Verification
- CSS scan found no gradients, box shadows, backdrop filters, or blur.
- The root contains only `index.html`; all other pages live in `site-pages/`.
- Three SVG artworks render in light and dark themes: workspace, write approval, and command review.
- Each SVG embeds the Geist font, includes a title and description, and inverts cleanly in dark mode.
- 17 screenshots reviewed at 1440, 390, and 320 widths, including dark theme, mobile menu, and filled form.
- The UTC+7 clock rendered as `HH:MM:SS`, the footer logo loaded, and the favicon points to `assets/logo/logo.png`.
- The contact page and every mailto route use `contact@mayastranawaloka.com`.
- Browser checks passed on the source tree and on a local assembled copy of the public site.
- Static checks passed for every local link, anchor, canonical URL, sitemap target, CSS brace pair, and SVG title.
- GitHub Pages branch deployment serves the root index and the `site-pages/` routes; the branded 404 is at `/site-pages/404.html`.
- Forbidden glyph scan found no emojis and no em dashes in HTML, CSS, JavaScript, Markdown, XML, or SVG text.

## Context / Notes
- Keep the site pure HTML, CSS, and JavaScript with no runtime packages
- SVG files are static assets and must render as images without external CSS
- Use `assets/logo/logo.png` as supplied, with a dark-theme inversion if needed
- The digital clock reads Asia/Jakarta time and is labelled UTC+7
- Replace every public contact address with `contact@mayastranawaloka.com`
- Existing `assets/logo/logo.png` is user-provided and must not be modified or deleted
- Preserve verified company facts, CNAME, robots, and sitemap
