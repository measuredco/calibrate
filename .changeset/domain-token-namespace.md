---
"@measured/calibrate-system": patch
---

Rename the internal DTCG vendor `$extensions` namespace from `dev.msrd.calibrate.*` to `co.measured.calibrate.*` (reverse-DNS of the new canonical domain `calibrate.measured.co`). These extensions are stripped before emission, so emitted tokens, CSS, and the catalog are byte-identical — no consumer-facing change.
