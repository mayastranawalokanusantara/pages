# Mayastra Nawaloka Nusantara

Company profile for PT MAYASTRA NAWALOKA NUSANTARA, served from GitHub Pages at
[www.mayastranawaloka.com](https://www.mayastranawaloka.com).

The site introduces the company, its services, and its open source foundation:
[Mayacode](https://github.com/mayastranawalokanusantara/mayacode) and
[Mayaagenticway](https://github.com/mayastranawalokanusantara/mayaagenticway).

## Stack

Plain HTML, CSS, and JavaScript. No framework, no build step, no package manager,
no analytics, and no remote fonts. The browser loads static files directly from
the repository root.

Typography uses self-hosted Geist and Geist Mono. The SIL Open Font License is in
`assets/fonts/OFL.txt`.

## Pages

```text
index.html      company home, services snapshot, open work, principles
services.html   harness engineering, integration, product delivery, audit
work.html       Mayacode and Mayaagenticway product notes
about.html      company, operating principles, legal identity
contact.html    verified contact routes and a mailto project form
404.html        not found page
```

Shared CSS lives in `assets/css` and shared JavaScript in `assets/js`. Header and
footer markup is repeated in each page on purpose so the site works without a
build step or client-side include. When changing navigation or footer content,
update every page.

## Local preview

Use any static file server from the repository root:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deployment

GitHub Pages serves the `main` branch at the repository root. `CNAME` points the
site at `www.mayastranawaloka.com`, and `.nojekyll` disables Jekyll processing.
There is no deployment workflow to maintain.

`robots.txt` disallows crawling of `tasks/`, which holds local planning records,
and the 404 page.

## Content rules

- Only verified company facts. No invented clients, testimonials, addresses,
  phone numbers, team sizes, or performance metrics.
- External links point to the official
  [GitHub organization](https://github.com/mayastranawalokanusantara).
- Contact is the verified company email, `developer.mayastranawaloka@gmail.com`.
- English copy, no emojis, no em dashes.
- Theme preference is the only value stored in the browser.

## License

MIT. Copyright (c) 2026 Mayastra Nawaloka Nusantara.
