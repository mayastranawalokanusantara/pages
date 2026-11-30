---
id: "001"
title: "Build Mayastra company profile static site"
type: "feature"
status: "in-progress"
created_at: "2026-11-30"
updated_at: "2026-11-30"
---

# [Feature] Build Mayastra company profile static site

## Description
Replace the empty GitHub Pages repository with a production company profile for
PT MAYASTRA NAWALOKA NUSANTARA. The site is pure HTML, CSS, and JavaScript, uses
the same monochrome visual language as Mayacode, and presents Mayacode and
Mayaagenticway as the open source flagship work.

## Acceptance Criteria
- [x] Static site works from the repository root with no build step, package, or framework
- [x] Shared header, footer, navigation, theme toggle, mobile menu, and reveal behavior are accessible
- [x] Home page introduces the company, flagship products, and services
- [x] Services page explains harness engineering, agent integration, product work, and audits
- [x] Work page documents Mayacode and Mayaagenticway without invented clients or metrics
- [x] About page covers the company, operating principles, and legal identity
- [x] Contact page provides verified email and GitHub routes without a backend form
- [x] 404 page, favicon, robots, sitemap, and canonical metadata are present
- [x] Layout verified at desktop and mobile in light and dark themes
- [x] Navigation, theme toggle, mobile menu, and internal links verified in a headless browser
- [x] Zero console errors, zero broken requests, zero emojis, zero em dashes
- [x] Typography uses self-hosted Geist and Geist Mono with the OFL license included
- [x] README documents the site structure, local preview, and deployment model

## Verification
- Browser suite ran in the pinned Playwright container with 4 CPUs and the 50 percent free memory cap.
- 17 screenshots reviewed at 1440, 390, and 320 widths: light, dark, mobile menu open, form filled, and every page.
- Theme toggle persisted across reload; Escape closed the mobile menu; trusted click copied the install command.
- No console errors, no failed requests, no horizontal overflow, and no unexpected HTTP responses.
- Every page has one h1, a unique title, a meta description, one active nav item, and no duplicate IDs.
- Labels, button names, link names, image alt checks, and skip link focus all passed.
- Static checks resolved every local link and anchor, validated CNAME and sitemap targets, and balanced CSS braces.
- All JavaScript modules passed `node --check`; the forbidden glyph scan found no emojis and no em dashes.
- Geist and Geist Mono are self-hosted woff2 files under the SIL Open Font License, with the license file committed.

## Context / Notes
- Domain: `www.mayastranawaloka.com` via existing CNAME
- Design reference: Mayacode monochrome tokens from `src/renderer/src/styles/globals.css`
- Verified contact: `developer.mayastranawaloka@gmail.com`
- Verified organization: `https://github.com/mayastranawalokanusantara`
- No invented address, phone number, client, testimonial, or performance metric
