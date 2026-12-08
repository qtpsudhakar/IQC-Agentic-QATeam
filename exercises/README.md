# Exercises

Try these after the meetup. Each one practises one idea from the Virtual QA Team talk.
Start every exercise from a clean state: `npm run demo:reset`.

For the architecture exercises (the spec holding, the healer, writing skills), see
[IQC-AI-Native-Architecture](https://github.com/qtpsudhakar/IQC-AI-Native-Architecture).

## 1. Run the virtual QA team (20 minutes)

**Idea:** agents do the work, the QA engineer leads and decides.

In Claude Code, run `/qa-orchestrator checkout-coupon-042`. Approve the plan when it stops,
let it continue, then decide on the bug when it stops again.

**Done when** you have approved a plan, read `results/orchestration-checkout-coupon-042.md`
and decided on the bug. Then do it once more the long way (`prompts/talk2-virtual-team-demo.md`),
assigning each agent yourself, and note what the orchestrator saved you.

## 2. Try to skip the approval (5 minutes)

**Idea:** approval is a gate, not a suggestion.

1. Ask the `test-designer` agent for a plan. Do **not** approve it.
2. Ask the `test-executor` agent to run the tests anyway.
3. Run `npm run gate:plan` yourself.

**Done when** you have seen the executor stop, the hook block the test run, and the gate
open only after you set the plan's last line to "Status: approved".

## 3. One defect, two symptoms (20 minutes)

**Idea:** good triage groups failures by cause.

1. Approve a plan that covers all seven acceptance criteria, then have the executor run `npm run test:all`.
   Two tests fail.
2. Run `defect-triage`, then `bug-judge`.

**Done when** there is one bug draft, not two, it explains with evidence that both failures
come from the same defect, and the judge's verdict is CONFIRMED.

## 4. Be the bug judge's opponent (15 minutes)

**Idea:** the writer is not the judge.

Write a deliberately weak bug draft in `bugs/draft-weak.md`: no acceptance criterion quoted, steps that do
not reproduce, a guessed cause. Then run `bug-judge`.

**Done when** the judge marks it REFUTED or UNVERIFIED and says exactly what was missing.

## 5. Add a feature through the team (45 minutes)

**Idea:** the team works from the spec, not from the app.

Add a new coupon, `FREESHIP`, that takes ₹50 off any cart of ₹300 or more.

1. Add its acceptance criterion and worked examples to `docs/features/coupons.md`.
2. Write a contract for it in `handoffs/` (copy `contract-template.yaml`).
3. Run the team: designer, your approval, executor, triage, judge.

**Done when** the team reports the new criterion as failing for the right reason (the shop does
not know FREESHIP yet) and `npm run coverage` shows it covered.

## 6. Add a role (30 minutes)

**Idea:** add one role at a time, and only when it helps.

Write `.claude/agents/test-reviewer.md`: an agent that reviews new tests against
`tests/AGENTS.md` before they are merged. Copy the shape of `bug-judge.md`: one job,
the fewest tools, a handoff line. Add it to a contract.

**Done when** the reviewer catches a test you wrote with a missing AC tag.
