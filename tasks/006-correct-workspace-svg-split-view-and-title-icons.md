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
- [x] Explorer stays on the left with README.md selected
- [x] Read-only Monaco editor occupies the center with line numbers and file tab
- [x] Chat moves to the right rail with messages, approval card, and composer
- [x] Title bar shows one gear, one moon, and the window controls
- [x] No duplicate sun glyph remains
- [x] Explorer, editor, and chat headers share a 48px bar height and 24px side padding
- [x] Landing and work page alt text and captions describe the split view
- [x] Browser checks and SVG render inspection pass
- [x] Screenshots reviewed for layout accuracy and clipping
- [x] Task records describe the correction

## Context / Notes
- The real Mayacode split view opens the file in the center and moves chat right
- Keep the existing light palette and embedded Geist font
- Preserve the 1600 by 1000 canvas

## Verification
- The workspace now matches the real split view: explorer left, read-only editor center, chat right.
- `README.md` is selected in the explorer and open in the center tab with line numbers.
- The editor tab reports `MARKDOWN` and `29 lines`, matching the rendered code block.
- The chat rail includes the mock conversation, `read_file` row, pending write diff, context bar, and composer.
- The title bar shows one proper gear, one moon, and the three window controls. The duplicate sun is gone.
- The 1600 by 1000 SVG was rendered directly and inspected for clipping and hierarchy.
- Landing and work page alt text and captions now describe the split view accurately.
- Static and browser checks passed on the source tree with no overflow or console errors.

## Revision: panel padding alignment
- All three column headers now end at y=104, giving the explorer, editor, and chat identical 48px bars below the title bar.
- Explorer project text, editor file icon, and chat title all start 24px from their panel edge.
- Explorer controls, editor close button, and chat provider text all end 24px from their panel edge.
- Chat message cards, diff card, and composer align to the same 24px left and right insets.
- The explorer tree and chats use the same 24px base padding before indentation.
