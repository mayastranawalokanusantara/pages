---
id: "009"
title: "Unify translucent scrollbar styling"
type: "refactor"
status: "done"
created_at: "2026-11-30"
updated_at: "2026-11-30"
---

# [Refactor] Unify translucent scrollbar styling

## Description
Give every scrollable surface the same thin, translucent scrollbar with a
transparent track so the flat layout stays clean in light and dark themes.

## Acceptance Criteria
- [x] WebKit scrollbars use a transparent track and rounded translucent thumb
- [x] Firefox uses thin scrollbar width and matching colors
- [x] Scrollbar buttons and corner are suppressed
- [x] Scrollbar gutter stays stable so page width does not jump
- [x] Light and dark themes use separate translucent thumb colors
- [x] Page layout remains free of horizontal overflow at 1440, 390, and 320 widths
- [x] Browser and static checks pass
- [x] README documents the scrollbar treatment

## Context / Notes
- Implement in the global base stylesheet, not per component
- Keep the thumb subtle and low-contrast
- Do not add custom JavaScript scrollbars

## Verification
- WebKit rules set a 9px scrollbar, transparent track and track piece, transparent corner, and no buttons.
- The thumb uses a 2px transparent border, rounded geometry, and a translucent token.
- Firefox uses `scrollbar-width: thin` and the same thumb token on the root and descendants.
- `scrollbar-gutter: stable` prevents page-width jumps when content grows.
- Light mode uses `rgba(10, 10, 10, 0.22)`; dark mode uses `rgba(234, 234, 231, 0.22)`.
- Static and browser checks passed with no horizontal overflow at 1440, 390, and 320 widths.
- A rendered scrollbar crop showed a transparent track with a soft rounded thumb.
