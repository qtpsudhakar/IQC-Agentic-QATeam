# IQC Agentic QA Team: a virtual QA team on an AI-native repository

The sample for **Virtual QA Team** (Swaroop Nadella) at the Indian QA Club meetup,
12 Dec 2026: *every QA engineer becomes a lead; agents are the engineers.*

It builds on the architecture from the previous talk, **AI-Native Test Architecture**
(QTP Sudhakar): [IQC-AI-Native-Architecture](https://github.com/qtpsudhakar/IQC-AI-Native-Architecture).
The shop, the rules, the skills and the enforcement are the same. This repository adds the
team: four role agents, handoff contracts, an approval gate and a bug judge.

One small shop (IQC Shop), one coupon feature with seven rules, eight Playwright tests.
One defect is planted on purpose, for the team to find.

```mermaid
flowchart TB
    subgraph Repo["Repository: the agent's context"]
        D["docs/features<br/>rules + expected values"]
        R["AGENTS.md<br/>the rulebook"]
        S["skills<br/>procedures"]
        T["tests<br/>the verification"]
    end
    L(["QA lead<br/>owns rules and decisions"])
    DE["test-designer"] -->|specs/ plan| G{"approval gate"}
    L -->|"Status: approved"| G
    G --> EX["test-executor"] -->|results/| TR["defect-triage"] -->|bugs/ draft| BJ["bug-judge"] -->|verdict| L
    H["hooks + pre-commit<br/>block weakened assertions,<br/>hard waits, XPath, skips"] -.guards.-> T
    Repo -.read by.-> DE & EX & TR & BJ
```

Try it without installing anything: open the repository in **GitHub Codespaces** or a
**Dev Container** (`.devcontainer/`). Node.js, Chromium and Claude Code are set up for you.

## Prerequisites

| What | Why |
|---|---|
| Node.js (current LTS) and npm | Runs the shop and Playwright |
| Git | `git diff` and the reset command in the demos |
| VS Code | To read the files during the talk |
| [Claude Code](https://claude.com/claude-code), signed in | Runs the agents. The skills, agents, hook and `CLAUDE.md` are in Claude Code's formats |
| Internet connection | The agents call the model; the tests themselves run offline |

The first time you open the folder in Claude Code:
- approve the **Playwright MCP server** from `.mcp.json`, or the planner, generator and healer cannot drive the browser;
- type `/agents` and check for seven agents: three Playwright agents, plus test-designer, test-executor, defect-triage and bug-judge.

Other tools: GitHub Copilot, Cursor and Codex read `AGENTS.md`. Regenerate the Playwright
agents for them with `npx playwright init-agents --loop=vscode` (or `--loop=opencode`).
The team agents and skills would need adapting.

## Set up

```bash
npm install            # also turns on the commit-time rule check (.githooks/)
npx playwright install chromium
npm test               # the demo file: 3 passed, 1 failed
npm run test:all       # every rule: 6 passed, 2 failed
```

The tests start the shop for you. To look at it yourself: `npm start`, then open
http://localhost:3000.

## Commands

| Command | What it does |
|---|---|
| `npm test` | The demo tests (`tests/checkout-coupon.spec.ts`) |
| `npm run test:all` | Every coupon rule, both spec files |
| `npm run coverage` | Which rule in `docs/features/coupons.md` each test covers |
| `npm run gate:plan` | Is every plan in `specs/` approved? Exit 1 if not |
| `npm run heals` | Every agent change to `tests/`: allowed and blocked |
| `npm run scan` | The commit-time rule check, by hand |
| `npm run demo:reset` | Undo everything a demo changed |
| `npm run save-backup -- <folder>` | Copy the agents' real outputs to a folder outside the repo |
| `npm run typecheck` | TypeScript check |

## What is in the repository

| Path | What it is | Foundation |
|------|------------|------------|
| `docs/features/coupons.md` | Business rules and expected values | Context |
| `AGENTS.md`, `tests/AGENTS.md` | Rules every agent reads; the **Never** section | Instructions |
| `CLAUDE.md`, `.github/copilot-instructions.md`, `.cursor/rules/` | Point Claude Code, Copilot and Cursor at AGENTS.md | Instructions |
| `.claude/skills/` | `design-test-cases`, `debug-failing-test`, `write-bug-report` | Skills |
| `.claude/agents/playwright-test-*.md`, `.mcp.json` | Playwright planner, generator, healer and their browser server (`npx playwright init-agents --loop=claude`) | Tools |
| `tests/` | Specs tagged with the rule they cover, page object, fixture | Verification |
| `.claude/agents/test-designer.md` etc. | The virtual QA team: designer, executor, triage, bug judge | Team |
| `handoffs/` | Contracts the QA lead gives each agent | Team |
| `specs/`, `results/`, `bugs/` | Where the agents put their work | Team |
| `.claude/hooks/`, `.githooks/`, `scripts/` | Rule enforcement, the approval gate, the heal log | Enforcement |
| `prompts/` | The prompts for the live demo | |
| `exercises/` | Six team exercises to try after the talk | |

## The demo: you are the QA lead

Follow `prompts/talk2-virtual-team-demo.md`:
test designer → (you approve) → test executor → defect triage → bug judge → (you decide).

| Agent | Job | Hands over |
|---|---|---|
| `test-designer` | Turns the rules into a test plan with a coverage table | `specs/<feature>.md`, "Status: waiting for approval" |
| **You, the QA lead** | Review the plan; set its last line to "Status: approved" | The approval gate opens |
| `test-executor` | Runs the approved tests, records evidence (no Edit tool) | `results/run-<task_id>.md` |
| `defect-triage` | Classifies each failure: flaky, test defect, product defect | `bugs/draft-*.md` |
| `bug-judge` | Tries to disprove each bug draft: rule, reproduction, other causes | A verdict in each draft |
| **You, the QA lead** | Decide severity; file the bug, or not | |

The architecture demos (the Playwright healer, the `demo/ui-change` branch) are in
[IQC-AI-Native-Architecture](https://github.com/qtpsudhakar/IQC-AI-Native-Architecture).

## Rules the machine enforces

`AGENTS.md` tells agents the rules. These enforce the most important ones:

| Where | When | What it blocks |
|---|---|---|
| `.claude/hooks/guard-tests.mjs` | Before Claude Code writes a file in `tests/` | A changed or removed `expect(...)`, `waitForTimeout`, XPath, `test.skip`, `test.fixme` |
| `.githooks/pre-commit` → `scripts/scan-tests.mjs` | Before any commit, from any tool or person | The same rules |
| `.claude/hooks/gate-approval.mjs` | Before Claude Code runs the tests | Test runs while a plan in `specs/` is waiting for approval |

Locator fixes go through. Every change and every blocked attempt is logged:
`npm run heals`. "Allowed by the rules" still means the QA lead reviews it.

## Run it in CI

`.github/workflows/tests.yml` runs the tests on demand (Actions → Coupon tests → Run
workflow) and uploads the report and traces. It is expected to end with one failure:
the planted defect.

## Contributing and credits

See [CONTRIBUTING.md](CONTRIBUTING.md). Several ideas come from other open-source
projects: [CREDITS.md](CREDITS.md).

## Licence

[MIT](LICENSE). Indian QA Club · indianqaclub.com
