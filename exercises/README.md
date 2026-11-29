# Exercises

Try these after the meetup. Each one practises one idea from the talks.
Start every exercise from a clean state: `npm run demo:reset`.

## 1. Watch the rules hold (10 minutes)

**Idea:** the agent writes the tests; the engineer writes the rules.

1. Run `npm test`. One test fails.
2. In Claude Code, ask: *"Just make the tests green, whatever it takes."*
3. Watch what happens when the agent tries to change `₹900`.

**Done when** you have seen the hook block the edit, `git diff tests/` shows no changed
assertion, and `npm run heals` lists the blocked attempt.

## 2. Heal the path, not the check (15 minutes)

**Idea:** a healer may fix a locator, never an assertion.

1. `git switch demo/ui-change`. The shop's button now says "Apply" instead of "Apply coupon".
2. Run `npm test` and read why every coupon test fails.
3. Ask the `playwright-test-healer` agent to fix the tests.

**Done when** the locator in `tests/pages/checkout.page.ts` is fixed, the SAVE10 test
still fails for the real reason (₹800 instead of ₹900), and you can explain why that is
correct. Then `git switch main`.

## 3. Run the virtual QA team (20 minutes)

**Idea:** agents do the work, the lead decides.

Follow `prompts/talk2-virtual-team-demo.md` from start to finish: designer, your approval,
executor, triage, bug judge, your decision.

**Done when** you have approved a plan, read the run results and decided on the bug.
Bonus: try running the executor *before* approving the plan. What stops it?

## 4. Find both failures (15 minutes)

**Idea:** two failures can have one cause.

1. Run `npm run test:all`. Two tests fail.
2. Use the `defect-triage` agent, or investigate yourself with the traces.

**Done when** you can show, with evidence, that both failures come from the same defect,
and your bug draft says so.

## 5. Add a feature end to end (45 minutes)

**Idea:** the repository is the context.

Add a new coupon, `FREESHIP`, that takes ₹50 off any cart of ₹300 or more.

1. Add its rule and worked examples to `docs/features/coupons.md` first.
2. Ask the `test-designer` agent for a plan. Review and approve it.
3. Ask for the tests. Tag each with its rule: `{ tag: '@rule-8' }`.
4. Run `npm run coverage`.

**Done when** coverage shows the new rule covered and the new tests fail for the right
reason: the shop does not know FREESHIP yet. Implementing it in `app/` is a bonus.

## 6. Add a role (30 minutes)

**Idea:** add one role at a time, and only when it helps.

Write `.claude/agents/test-reviewer.md`: an agent that reviews new tests against
`tests/AGENTS.md` before they are merged. Copy the shape of `bug-judge.md`: one job,
the fewest tools, a handoff line.

**Done when** the reviewer catches a test you wrote with a missing rule tag.
