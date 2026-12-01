---
id: "010"
title: "Create founder profile with realtime GitHub activity"
type: "feature"
status: "done"
created_at: "2026-12-01"
updated_at: "2026-12-01"
---

# [Feature] Create founder profile with realtime GitHub activity

## Description
Create a founder profile page that tells Gilang's story from the company's point
of view, uses the GitHub avatar as a portrait, exposes the official GitHub
account, and renders the live public contribution total and graph.

## Acceptance Criteria
- [x] About links to the founder profile page
- [x] Founder page uses the GitHub avatar as a grayscale portrait
- [x] Story covers birth, name, UTDI, first harness, build years, company, and Artisan Prince
- [x] Selected projects link to Nevaarize, Unnarize, Paicode, LXACE, and Agenticway
- [x] GitHub account, public repositories, followers, join month, and profile link are visible
- [x] Contribution total and heatmap are fetched live from GitHub on load
- [x] A refresh control re-fetches the live GitHub data
- [x] API failure leaves a readable fallback and the GitHub link
- [x] Founder page has ProfilePage, Person, breadcrumb, and founder OG metadata
- [x] Footer and home link to the founder page
- [x] Sitemap, llms.txt, README, and structured data include the founder page
- [x] Browser checks pass at 1440, 390, and 320 widths
- [x] The live GitHub number and contribution grid render correctly in a real browser

## Context / Notes
- Full name: I Putu Gede Gilang Teja Krishna
- Known as: Gilang Teja Krishna
- Born 18 June 2003 in Gumbrih, Pekutatan, Jembrana, Bali
- Founder and CEO, PT MAYASTRA NAWALOKA NUSANTARA
- GitHub: https://github.com/gtkrshnaaa
- Avatar: GitHub profile photo, downloaded and served locally
- Contribution API: https://github-contributions-api.jogruber.de/v4/gtkrshnaaa?y=last
- Profile API: https://api.github.com/users/gtkrshnaaa
- No invented biography, award, or project detail beyond the user-provided record and public repositories

## Verification
- The About CEO block links to the founder profile, and the footer links it on every page.
- The founder portrait is the GitHub avatar downloaded to `assets/img/gilang-teja-krishna.jpg`.
- The profile covers the full name, 18 June 2003 birth date, Gumbrih birthplace, UTDI, 144 credits, 9 May 2026 graduation, 21 July 2026 PT founding, and the master's program.
- The build section links Nevaarize, Unnarize, Paicode, the Paicode thesis, LXACE, and Agenticway.
- The page tells the METARISE 2025 silver medal and best AI topic story from the founder record.
- The GitHub section fetched 11 public repositories, 28 followers, September 2022, and a live 44,162 last-year contribution total at verification time.
- The live heatmap rendered over 300 day cells and the status showed the live UTC+7 fetch time.
- The refresh control reuses the same live fetch path.
- API failures are caught and leave the GitHub link and readable fallback text.
- The founder page has ProfilePage and full Person schema with birth date, birthplace, UTDI, award, personal GitHub, and a dedicated 1200x630 founder OG cover.
- Sitemap, llms.txt, README, home facts, About, and footer all include the founder page.
- Browser checks passed at 1440, 390, and 320 widths, including the live GitHub state and contribution total.

## Revision: open-source scope
- Only public open-source repositories are linked from the build section.
- The page states that the private body of work is roughly 99x larger than the published surface and stays private.
- Removed the private `agenticway` and `skripsipaicode` links after verifying repository visibility; only public repositories remain.
- The footer uses the same text-only brand lockup on every page; the lotus mark stays exclusive to the full-bleed closing stage and favicon.
- The UTDI start date is 15 September 2022, with NIM 225410001 for S1 and NIM 267110003 for the current S2 program. Both identifiers are in the Person schema.
- The founder page also ends with the same full-bleed closing logo stage used on every other page.
- Campus naming is written as Universitas Teknologi Digital Indonesia (UTDI) in Yogyakarta, not as part of the institution name.
- The full legal name appears once in visible copy on the About page and once in the founder profile facts; every other visible reference uses Gilang Teja Krishna.
