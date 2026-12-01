# Mayastra Nawaloka Nusantara

Company profile for PT MAYASTRA NAWALOKA NUSANTARA, served from GitHub Pages at
[www.mayastranawaloka.com](https://www.mayastranawaloka.com).

The site presents the company as an AI integration practice. It covers AI
integration, agentic systems, product engineering, and audit work, with Mayacode
and Mayaagenticway as the open source foundation.

## Design

- One flat canvas, hairline borders, with no shadows or blur. The only gradient
  is the fade into the closing brand stage.
- Large Geist display type with a deliberately small set of sizes.
- Light and dark themes with a saved browser preference.
- Thin translucent scrollbars with a transparent track on every page.
- A live UTC+7 clock as the only navbar brand element.
- The supplied lotus mark from `assets/logo/logo.png` is used in the full-bleed
  stage below the footer and as the favicon. The footer lockup is text only and
  identical across every page.
- Footer identity reads `Mayastra Nawaloka Nusantara` and
  `by PT MAYASTRA NAWALOKA NUSANTARA`.
- Mayacode interface art is SVG, generated as static assets in `assets/img`.
  The workspace SVG includes a pulsing approval state and inline composer controls.

## Stack

Plain HTML, CSS, and JavaScript. No framework, no build step, no package manager,
no analytics, and no remote fonts. Geist and Geist Mono are self-hosted under the
SIL Open Font License in `assets/fonts/OFL.txt`.

## Structure

```text
index.html                 landing page
site-pages/
  services.html            AI integration and delivery services
  work.html                Mayacode and Mayaagenticway product notes
  about.html               company, leadership, operating principles, legal identity
  gilang-teja-krishna.html founder profile, biography, and live GitHub activity
  contact.html             official contact routes and mailto form
  404.html                 branded not found page
assets/
  css/                     flat design system and page styles
  js/                      theme, navigation, clock, form, copy, and live GitHub data
  fonts/                   self-hosted Geist and Geist Mono
  img/                     SVG Mayacode artwork, portraits, and OG covers
  logo/logo.png            supplied company mark
llms.txt                   concise company and page summary for AI crawlers
CNAME                      custom domain
.nojekyll                  disables Jekyll processing
robots.txt                 crawl rules
sitemap.xml                public page index
```

Only `index.html` lives at the repository root. Every other page lives in
`site-pages/`. Header and footer markup is repeated on each page so the site
works without a build step or client-side include. When changing navigation or
footer content, update every page.

## Local preview

Use any static file server from the repository root:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`. Subpages live under
`http://localhost:8080/site-pages/`.

## Deployment

GitHub Pages serves the `main` branch at the repository root. `CNAME` points the
site at `www.mayastranawaloka.com`, and `.nojekyll` disables Jekyll processing.
There is no application build step.

Only `index.html` is deployed at the root. The branded error page is available at
`/site-pages/404.html`. GitHub Pages only auto-serves a custom 404 from the
deployment root, so unknown paths fall back to the platform error page.

## Search and identity

Every indexable page carries a unique title, description, canonical URL, Open
Graph and Twitter tags, and an inline JSON-LD graph. Shared entity IDs keep the
company, website, founder, and contact point consistent across pages.

- Organization: legal name, brand, country, GitHub, contact email, focus areas,
  and founder reference.
- Person: `I Putu Gede Gilang Teja Krishna`, known as `Gilang Teja Krishna`,
  founder and Chief Executive Officer.
- Home: WebPage linked to the Organization and WebSite.
- Services: Service ItemList for AI integration, agentic workflows, product
  engineering, and audit.
- Work: SoftwareApplication entries for Mayacode and Mayaagenticway.
- About: AboutPage with the Organization and founder Person.
- Founder: ProfilePage with birth date, birthplace, Universitas Teknologi Digital
  Indonesia (UTDI) education, METARISE
  award, personal GitHub, and the full founder story.
- Contact: ContactPage with the official ContactPoint.

The founder page loads the GitHub profile and contribution calendar live at page
load, with a manual refresh action. The company social cover lives at
`assets/img/og-cover.png`; the founder social cover lives at
`assets/img/og-founder.png`. The founder portrait is the public GitHub avatar,
served locally from `assets/img/gilang-teja-krishna.jpg`.

`sitemap.xml`, `robots.txt`, and `llms.txt` keep crawler discovery explicit. No
street address, phone number, founding date, or unverified social profile is
invented.

## Content rules

- Only verified company facts. No invented clients, testimonials, addresses,
  phone numbers, team sizes, or performance metrics.
- External links point to the official
  [GitHub organization](https://github.com/mayastranawalokanusantara).
- Official contact is `contact@mayastranawaloka.com`.
- English copy, no emojis, no em dashes.
- Theme preference is the only value stored in the browser.
- The supplied logo file is not modified by the site.

## License

MIT. Copyright (c) 2026 Mayastra Nawaloka Nusantara. Fonts are licensed under
the SIL Open Font License as described in `assets/fonts/OFL.txt`.
