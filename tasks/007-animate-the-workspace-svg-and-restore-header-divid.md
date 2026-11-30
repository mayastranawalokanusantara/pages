---
id: "007"
title: "Animate the workspace SVG and restore header divider"
type: "feature"
status: "in-progress"
created_at: "2026-11-30"
updated_at: "2026-11-30"
---

# [Feature] Animate the workspace SVG and restore header divider

## Description
Restore a clearly visible divider under the explorer project path and source
preview headers, and add lightweight looping motion inside the workspace SVG so
it feels like a living product demo without becoming a distracting GIF.

## Acceptance Criteria
- [x] A visible divider runs across the bottom of all three column headers
- [x] Divider color is strong enough to survive page scaling
- [x] The assistant message shows a blinking streaming caret
- [x] The pending approval label pulses gently
- [x] Motion runs inside the SVG when loaded through an image tag
- [x] Reduced-motion preferences stop the animation
- [x] SVG render and browser checks pass
- [x] Screenshots reviewed for divider visibility and animation artifacts
- [x] Task records describe the divider and animation behavior

## Context / Notes
- Keep the animation monochrome, subtle, and CSS-only inside the SVG
- Do not add external scripts or video files
- The SVG is still the same 1600 by 1000 static artwork otherwise

## Verification
- The header divider now uses the stronger `#d4d4d8` border across the explorer, editor, and chat.
- The divider sits at y=104 and meets the vertical panel separators cleanly.
- The assistant message has a blinking stream caret at its end.
- The pending approval label pulses between 45 percent and full opacity.
- A Chrome CDP check loaded the SVG directly and confirmed both `caret-blink` and `pending-pulse` were running and advancing after 700ms.
- Reduced-motion media rules stop both animations and restore full opacity.
- Static and browser checks passed after the SVG change.
- The rendered SVG was inspected for divider visibility, padding alignment, and clipping.
