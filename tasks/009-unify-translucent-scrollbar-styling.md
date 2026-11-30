---
id: "009"
title: "Unify translucent scrollbar styling"
type: "refactor"
status: "in-progress"
created_at: "2026-11-30"
updated_at: "2026-11-30"
---

# [Refactor] Unify translucent scrollbar styling

## Description
Give every scrollable surface the same thin, translucent scrollbar with a
transparent track so the flat layout stays clean in light and dark themes.

## Acceptance Criteria
- [ ] WebKit scrollbars use a transparent track and rounded translucent thumb
- [ ] Firefox uses thin scrollbar width and matching colors
- [ ] Scrollbar buttons and corner are suppressed
- [ ] Scrollbar gutter stays stable so page width does not jump
- [ ] Light and dark themes use separate translucent thumb colors
- [ ] Page layout remains free of horizontal overflow at 1440, 390, and 320 widths
- [ ] Browser and static checks pass
- [ ] README documents the scrollbar treatment

## Context / Notes
- Implement in the global base stylesheet, not per component
- Keep the thumb subtle and low-contrast
- Do not add custom JavaScript scrollbars
