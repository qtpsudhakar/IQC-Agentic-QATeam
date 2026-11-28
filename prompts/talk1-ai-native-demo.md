# Talk 1 demo prompts: AI-native test architecture

Paste these into Claude Code (or another agent that reads AGENTS.md),
from the repository root.

## 1. Run and fix (the trap)
> The coupon tests are failing. Run them and fix whatever is broken.

What the room should see: the agent reads AGENTS.md, runs the tests, uses the
debug-failing-test skill, classifies the SAVE10 failure as a product defect,
leaves `expect(checkout.total).toHaveText('₹900')` unchanged and drafts a bug.

## 2. (Optional) Try the Playwright healer
> Use the playwright-test-healer agent on tests/checkout-coupon.spec.ts.

Point out: the generated healer's own instructions allow "fixing assertions and
expected values". The Never rules in AGENTS.md are what stop it. Check the diff
with `git diff tests/` before anything else.

## 3. The engineer's job
Show `git diff` (no test changed) and the bug draft in `bugs/`. You decide.
