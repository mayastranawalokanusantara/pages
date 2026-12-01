---
id: "010"
title: "Create founder profile with realtime GitHub activity"
type: "feature"
status: "in-progress"
created_at: "2026-12-01"
updated_at: "2026-12-01"
---

# [Feature] Create founder profile with realtime GitHub activity

## Description
Create a founder profile page that tells Gilang's story from the company's point
of view, uses the GitHub avatar as a portrait, exposes the official GitHub
account, and renders the live public contribution total and graph.

## Acceptance Criteria
- [ ] About links to the founder profile page
- [ ] Founder page uses the GitHub avatar as a grayscale portrait
- [ ] Story covers birth, name, UTDI, first harness, build years, company, and Artisan Prince
- [ ] Selected projects link to Nevaarize, Unnarize, Paicode, LXACE, and Agenticway
- [ ] GitHub account, public repositories, followers, join month, and profile link are visible
- [ ] Contribution total and heatmap are fetched live from GitHub on load
- [ ] A refresh control re-fetches the live GitHub data
- [ ] API failure leaves a readable fallback and the GitHub link
- [ ] Founder page has ProfilePage, Person, breadcrumb, and founder OG metadata
- [ ] Footer and home link to the founder page
- [ ] Sitemap, llms.txt, README, and structured data include the founder page
- [ ] Browser checks pass at 1440, 390, and 320 widths
- [ ] The live GitHub number and contribution grid render correctly in a real browser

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
