---
"@measured/calibrate-core": patch
---

Exclude `img` from the Root reset's descendant `revert`, so images keep the system's base styling instead of falling back to browser defaults (alongside the existing `svg` exclusion).
