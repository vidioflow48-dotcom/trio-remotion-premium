---
name: remotion-07-qc-render
description: QC and render Remotion story shorts only after each module passes separately; compare contact sheets and verify final media.
---

# 07 QC and Render

## Rules
- QC each module separately before combining: character still, movement plain test, shot stills, text count, set readability, audio levels.
- Final contact sheet every 0.5 seconds. Adjacent frames must not look identical.
- Compare old vs new side by side before claiming improvement.
- Verify final MP4 with ffprobe: duration, resolution, fps, audio sample rate/channels, size.
- State technique honestly: rig, pose-sprite, zoom/pan, or AI motion.

## Test gate
No final render claim until stills, motion segment, text count, and ffprobe pass.
