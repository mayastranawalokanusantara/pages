---
id: "005"
title: "Make closing logo stage full bleed"
type: "feature"
status: "in-progress"
created_at: "2026-11-30"
updated_at: "2026-11-30"
---

# [Feature] Make closing logo stage full bleed

## Description
Make the closing brand logo span the full content width so its left and right
edges touch the viewport edges, keep its square aspect ratio, and let its bottom
edge sit flush against the end of the page. The top fade overlays the logo so the
page dissolves into the mark.

## Acceptance Criteria
- [ ] Closing logo scales to the full page content width with no side padding
- [ ] Left and right edges touch the page edges at 1440, 390, and 320 widths
- [ ] The bottom edge sits flush at the document end with no gap
- [ ] The logo keeps its square aspect ratio without cropping
- [ ] The top gradient overlays the logo and fades smoothly from the canvas
- [ ] Light mode blends into white and dark mode blends into black
- [ ] Browser checks confirm full width, flush bottom, no overflow, and loaded asset
- [ ] Screenshots reviewed in light and dark at desktop and mobile widths
- [ ] README and task records describe the full-bleed stage

## Context / Notes
- Use `assets/logo/logo.png` at its natural square ratio
- Remove stage padding and minimum height so the image defines the stage height
- The gradient is the only allowed non-flat treatment
