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
- [x] Closing logo scales to the full page content width with no side padding
- [x] Left and right edges touch the page edges at 1440, 390, and 320 widths
- [x] The bottom edge sits flush at the document end with no gap
- [x] The logo keeps its square aspect ratio without cropping
- [x] The top gradient overlays the logo and fades smoothly from the canvas
- [x] Light mode blends into white and dark mode blends into black
- [x] Browser checks confirm full width, flush bottom, no overflow, and loaded asset
- [x] Screenshots reviewed in light and dark at desktop and mobile widths
- [x] README and task records describe the full-bleed stage

## Verification
- The stage has no padding, margin, or minimum height blocking the image.
- The logo width equals the stage width at 1440, 390, and 320 widths.
- The logo keeps a 1:1 rendered ratio and is not cropped.
- The document bottom equals the stage bottom within one pixel.
- The fade now overlays the logo and uses five gradient stops for a smoother dissolve.
- The light stage ends on white; the dark stage ends on black.
- Browser checks passed for full width, flush bottom, loaded asset, no overflow, and no console errors.
- Full-page light and dark screenshots plus the bottom stage crops were reviewed.

## Context / Notes
- Use `assets/logo/logo.png` at its natural square ratio
- Remove stage padding and minimum height so the image defines the stage height
- The gradient is the only allowed non-flat treatment
