---
"@measured/calibrate-core": patch
---

Give `svg` its own Root reset rule (`display: block; max-inline-size: 100%`) instead of grouping it with media elements, so the `block-size: auto` no longer flattens an SVG's intrinsic/attribute height.
