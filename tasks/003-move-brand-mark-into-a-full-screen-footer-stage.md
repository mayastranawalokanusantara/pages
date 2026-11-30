---
id: "003"
title: "Move brand mark into a full screen footer stage"
type: "feature"
status: "in-progress"
created_at: "2026-11-30"
updated_at: "2026-11-30"
---

# [Feature] Move brand mark into a full screen footer stage

## Description
Remove the lotus mark from the footer brand block and place it in a full
viewport-height brand stage below the footer, at its original 300px size. Fade
the page into the stage from top to bottom with a smooth canvas-to-white
gradient. Remove the PT label above the home hero and move the legal identity
into the footer brand lockup.

## Acceptance Criteria
- [x] Footer shows the Mayastra Nawaloka Nusantara name without the logo image
- [x] Footer subline reads `by PT MAYASTRA NAWALOKA NUSANTARA`
- [x] Home hero no longer shows the PT identity eyebrow
- [x] A full-width, viewport-height brand stage sits after the footer on every page
- [x] The stage renders the supplied logo at its original 300px size, capped to mobile width
- [x] A smooth top-to-bottom gradient blends the footer canvas into the stage surface
- [x] Light and dark themes both blend the logo and stage correctly
- [x] Only the bottom stage and favicon reference the logo image
- [x] Browser checks pass at 1440, 390, and 320 widths with no overflow
- [x] Screenshots reviewed for the stage height, logo size, fade, and dark mode
- [x] README and task records describe the new footer stage

## Verification
- The footer brand lockup reads `Mayastra Nawaloka Nusantara` and `by PT MAYASTRA NAWALOKA NUSANTARA`.
- The home hero starts directly with the display headline; the PT eyebrow is gone.
- The closing stage is exactly one viewport tall at 1440, 390, and 320 widths.
- The stage logo renders at 300px on desktop and stays within the viewport on mobile.
- The light stage blends `#f1f1ef` into white; the dark stage blends `#0a0a0a` into `#050505`.
- The fade is driven by a single vertical gradient with no hard edge at the footer boundary.
- The footer no longer contains a logo image; only the closing stage and favicon use the supplied file.
- 17 screenshots reviewed, including dark mode and the mobile footer crop.
- Static and browser checks passed with no console errors, broken requests, or horizontal overflow.

## Context / Notes
- Source logo is `assets/logo/logo.png`, 300 by 300, and must not be modified
- Keep the site's flat language; the gradient is only the requested transition
- The header remains clock-only
- The brand name is written as `Mayastra Nawaloka Nusantara`; the legal mark is `PT MAYASTRA NAWALOKA NUSANTARA`
