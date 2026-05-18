---
"@measured/calibrate-skills": patch
---

Clarify a layout nuance in the skills: `Stack` / `Inline` hold a single fixed arrangement (`Inline` only wraps) and `Grid` / `GridItem` responsiveness is page-level, so a self-contained block needing its own breakpoint-driven layout switch is a genuine custom-with-tokens gap — not a reason to force the layout primitives.
