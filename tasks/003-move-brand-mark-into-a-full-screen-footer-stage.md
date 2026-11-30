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
gradient. Apply the same shell to every page.

## Acceptance Criteria
- [ ] Footer shows the Mayastra wordmark without the logo image
- [ ] A full-width, viewport-height brand stage sits after the footer on every page
- [ ] The stage renders the supplied logo at its original 300px size, capped to mobile width
- [ ] A smooth top-to-bottom gradient blends the footer canvas into the stage surface
- [ ] Light and dark themes both blend the logo and stage correctly
- [ ] Only the bottom stage and favicon reference the logo image
- [ ] Browser checks pass at 1440, 390, and 320 widths with no overflow
- [ ] Screenshots reviewed for the stage height, logo size, fade, and dark mode
- [ ] README and task records describe the new footer stage

## Context / Notes
- Source logo is `assets/logo/logo.png`, 300 by 300, and must not be modified
- Keep the site's flat language; the gradient is only the requested transition
- The header remains clock-only
