---
"@measured/calibrate-react": patch
---

Preserve a controlled `value` on form controls and route control extras (events, `value`) to every primary control in the adapter, so `textarea` and other controlled inputs aren't reset to their SSR child content.
