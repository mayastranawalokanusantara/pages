---
id: "006"
title: "Correct workspace SVG split view and title icons"
type: "fix"
status: "in-progress"
created_at: "2026-11-30"
updated_at: "2026-11-30"
---

# [Fix] Correct workspace SVG split view and title icons

## Description
Correct the Mayacode workspace SVG so it matches the real split-view behavior:
clicking a file opens a read-only Monaco editor in the center and moves the chat
to the right rail. Replace the settings glyph that looked like a second sun with
a proper gear, and show a single moon theme control.

## Acceptance Criteria
- [ ] Explorer stays on the left with README.md selected
- [ ] Read-only Monaco editor occupies the center with line numbers and file tab
- [ ] Chat moves to the right rail with messages, approval card, and composer
- [ ] Title bar shows one gear, one moon, and the window controls
- [ ] No duplicate sun glyph remains
- [ ] Landing and work page alt text and captions describe the split view
- [ ] Browser checks and SVG render inspection pass
- [ ] Screenshots reviewed for layout accuracy and clipping
- [ ] Task records describe the correction

## Context / Notes
- The real Mayacode split view opens the file in the center and moves chat right
- Keep the existing light palette and embedded Geist font
- Preserve the 1600 by 1000 canvas
