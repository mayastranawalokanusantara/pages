---
id: "002"
title: "Redesign pages flat and add SVG harness showcases"
type: "feature"
status: "in-progress"
created_at: "2026-11-30"
updated_at: "2026-11-30"
---

# [Feature] Redesign pages flat and add SVG harness showcases

## Description
Flatten the entire site to one continuous canvas, enlarge and simplify the type
system, and replace the CSS-only product sketches with real SVG artwork that
recreates the Mayacode harness interface for the landing page and work page.

## Acceptance Criteria
- [ ] Background is one flat surface with no alternating bands, gradients, blur, or shadows
- [ ] Typography uses fewer sizes, one sans family, and a much larger display scale
- [ ] Cards, buttons, forms, header, and footer follow the flat hairline system
- [ ] Landing page uses a large Mayacode workspace SVG as the primary showcase
- [ ] Landing page includes additional SVG harness states for approval and terminal review
- [ ] Work page uses the SVG artwork instead of the CSS-only workspace sketch
- [ ] Company copy positions AI integration as the focus, with Mayacode as the open source flagship
- [ ] Header, footer, and favicon use the provided `assets/logo/logo.png`
- [ ] Navbar left side shows a live UTC+7 digital clock instead of the Mayastra wordmark
- [ ] Official contact email is `contact@mayastranawaloka.com` across every page and script
- [ ] Only `index.html` lives at the root; every other page lives in `site-pages/`
- [ ] All five content pages remain responsive, accessible, and internally linked
- [ ] Browser checks pass at 1440, 390, and 320 widths in light and dark themes
- [ ] Screenshots reviewed for flat backgrounds, large type, SVG rendering, and overflow
- [ ] README and task records document the new design and assets

## Context / Notes
- Keep the site pure HTML, CSS, and JavaScript with no runtime packages
- SVG files are static assets and must render as images without external CSS
- Use `assets/logo/logo.png` as supplied, with a dark-theme inversion if needed
- The digital clock reads Asia/Jakarta time and is labelled UTC+7
- Replace every public contact address with `contact@mayastranawaloka.com`
- Existing `assets/logo/logo.png` is user-provided and must not be modified or deleted
- Preserve verified company facts, CNAME, robots, and sitemap
