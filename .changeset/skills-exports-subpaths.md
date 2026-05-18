---
"@measured/calibrate-skills": minor
---

Add an `exports` subpath map (`./*` → `./src/*`) so skills resolve at clean paths — `@measured/calibrate-skills/<skill>/SKILL.md` and `.../<skill>/examples/...` — instead of leaking the internal `src/` directory. References that used the `@measured/calibrate-skills/src/...` form should drop the `src/` segment.
