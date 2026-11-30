---
id: "008"
title: "Deepen SEO for company, founder, and AI integration focus"
type: "feature"
status: "in-progress"
created_at: "2026-11-30"
updated_at: "2026-11-30"
---

# [Feature] Deepen SEO for company, founder, and AI integration focus

## Description
Strengthen the site's search and entity signals around PT MAYASTRA NAWALOKA
NUSANTARA, founder and CEO Gilang Teja Krishna, and the company's AI integration
focus. Each page should carry metadata and structured data that matches its
actual function rather than repeating the same generic tags.

## Acceptance Criteria
- [x] Home carries Organization, WebSite, and founder-aware WebPage schema
- [x] Services carries a Service OfferCatalog for AI integration, agents, product engineering, and audit
- [x] Work carries software application schema for Mayacode and Mayaagenticway
- [x] About carries Organization and Person schema for founder and CEO Gilang Teja Krishna
- [x] Contact carries ContactPage and contact point schema with the official email
- [x] Every indexable page has a unique title, description, canonical, Open Graph, Twitter, and robots metadata
- [x] An OG cover image is generated and referenced on every page
- [x] Visible copy names the PT, the founder, and the AI integration focus where relevant
- [x] JSON-LD parses cleanly and uses stable entity IDs
- [x] Internal links, sitemap, robots, and canonical URLs remain consistent
- [x] Browser and static checks pass at 1440, 390, and 320 widths
- [x] README and task records document the SEO model

## Context / Notes
- Legal name: PT MAYASTRA NAWALOKA NUSANTARA
- Brand name: Mayastra Nawaloka Nusantara
- Founder and CEO: Gilang Teja Krishna
- Focus: AI integration, agentic systems, AI product engineering, and audit
- Base: Indonesia
- Contact: contact@mayastranawaloka.com
- Do not invent a street address, phone number, founding date, or social profile
- Use one inline JSON-LD graph per page with shared `@id` values across pages

## Verification
- Home carries Organization, WebSite, Person, ContactPoint, logo, OG image, and WebPage nodes.
- The Organization names the PT, points to the founder Person, lists AI integration focus areas, and links the GitHub organization.
- Services carries a four-item OfferCatalog and the Organization references it with `hasOfferCatalog`.
- Work carries separate SoftwareApplication entries for Mayacode and Mayaagenticway with repositories, MIT license, zero-price offers, and the company author.
- About carries an AboutPage, the Organization, the founder Person, and a visible `#leadership` anchor.
- Contact carries a ContactPage and the shared ContactPoint with the official email.
- Every indexable page has a unique title, description, canonical, OG and Twitter image, robots directive, and author.
- The OG cover is a 1200 by 630 PNG and is referenced by every indexable page.
- Visible copy names the PT, Gilang Teja Krishna as founder and CEO, and the AI integration focus.
- The header and footer link the official GitHub organization on every page, and the Organization schema includes it in `sameAs`.
- JSON-LD parsed successfully on all five pages, with one graph per page.
- `llms.txt`, `sitemap.xml`, and `robots.txt` are present.
- Static, SEO, and browser audits passed at 1440, 390, and 320 widths.
- No street address, phone number, founding date, or unverified social profile was introduced.
