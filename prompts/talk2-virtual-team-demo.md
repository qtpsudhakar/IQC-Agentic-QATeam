# Talk 2 demo prompts: Virtual QA team

Paste these into Claude Code from the repository root. You are the QA engineer.
Each step ends with a HANDOFF line; read it out, then give the next instruction.

## The short way: let the orchestrator assign the work
> /qa-orchestrator checkout-coupon-042

The orchestrator hands the design task to `test-designer`, then **stops** for you to
approve the plan. After you set `Status: approved`, tell it to continue: it assigns
`test-executor`, then `defect-triage`, then `bug-judge`, and stops again for your
decision. Its log is `results/orchestration-checkout-coupon-042.md`.

## The long way: assign each agent yourself
Useful to show what the orchestrator does for you.

## 1. Design (test-designer)
> Use the test-designer agent with the `design` contract in handoffs/checkout-coupon-042.yaml.

Lead checkpoint: open `specs/checkout-coupon.md`, answer any questions,
then change the last line to `Status: approved`.

## 2. Execute (test-executor)
> Use the test-executor agent with the `execution` contract in handoffs/checkout-coupon-042.yaml.

Expected: 3 passed, 1 failed (SAVE10). Handoff goes to defect-triage.

## 3. Triage (defect-triage)
> Use the defect-triage agent with the `triage` contract in handoffs/checkout-coupon-042.yaml.

## 4. Judge (bug-judge)
> Use the bug-judge agent with the `judge` contract in handoffs/checkout-coupon-042.yaml.

Expected: Verdict CONFIRMED, rule 2 quoted, reproduced 2 of 2.

Lead checkpoint: open `bugs/draft-*.md` with the verdict. Decide severity. File it, or not.

## 5. The lead's question to the room
> Which file would you read first?
