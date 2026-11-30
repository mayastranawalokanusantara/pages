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
- [ ] A visible divider runs across the bottom of all three column headers
- [ ] Divider color is strong enough to survive page scaling
- [ ] The assistant message shows a blinking streaming caret
- [ ] The pending approval label pulses gently
- [ ] Motion runs inside the SVG when loaded through an image tag
- [ ] Reduced-motion preferences stop the animation
- [ ] SVG render and browser checks pass
- [ ] Screenshots reviewed for divider visibility and animation artifacts
- [ ] Task records describe the divider and animation behavior

## Context / Notes
- Keep the animation monochrome, subtle, and CSS-only inside the SVG
- Do not add external scripts or video files
- The SVG is still the same 1600 by 1000 static artwork otherwise
