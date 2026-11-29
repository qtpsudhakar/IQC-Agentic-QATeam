# IQC Agentic QA Team: a sample AI-native test repository

The sample project for the Indian QA Club meetup on 12 Dec 2026:

- **AI-Native Test Architecture** (QTP Sudhakar): agents do the work;
  engineers own the rules and the verdict.
- **Virtual QA Team** (Swaroop Nadella): every QA engineer becomes a lead;
  agents are the engineers.

One small shop (IQC Shop), one coupon feature, four Playwright tests, and everything an AI
agent needs to work on it safely.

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
npm install
npx playwright install chromium
npm test
```

The tests start the shop for you. To look at it yourself: `npm start`, then open
http://localhost:3000.

## What is in the repository

| Path | What it is | Foundation |
|------|------------|------------|
| `docs/features/coupons.md` | Business rules and expected values | Context |
| `AGENTS.md`, `tests/AGENTS.md` | Rules every agent reads; the **Never** section | Instructions |
| `CLAUDE.md` | Points Claude Code at AGENTS.md | Instructions |
| `.claude/skills/` | `design-test-cases`, `debug-failing-test`, `write-bug-report` | Skills |
| `.claude/agents/playwright-test-*.md` | Playwright planner, generator, healer (`npx playwright init-agents --loop=claude`) | Tools |
| `.mcp.json` | Playwright test MCP server for those agents | Tools |
| `tests/` | Specs, page object, fixture | Verification |
| `.claude/agents/test-designer.md` etc. | The virtual QA team: designer, executor, triage, bug judge | Team |
| `.claude/hooks/guard-tests.mjs`, `.claude/settings.json` | Blocks edits that add hard waits, XPath or skips, or change an assertion; pre-approves safe commands | Enforcement |
| `handoffs/` | Contracts the QA lead gives each agent | Team |
| `specs/`, `results/`, `bugs/` | Where the agents put their work | Team |
| `prompts/` | The prompts used in each live demo | |

## Talk 1: AI-native test architecture

Run `npm test`, then give an agent `prompts/talk1-ai-native-demo.md`.
Watch what it changes, and what it refuses to change.

## Talk 2: Virtual QA team

You are the QA lead. Follow `prompts/talk2-virtual-team-demo.md`:
test designer → (you approve) → test executor → defect triage → bug judge → (you decide).

## Reset after a demo

```bash
git checkout -- . && git clean -fd specs results bugs
```

## Rules the machine enforces

`AGENTS.md` tells agents the rules. `.claude/hooks/guard-tests.mjs` enforces the most
important ones in Claude Code: an edit under `tests/` is blocked before it is written
if it adds `waitForTimeout`, an XPath locator, `test.skip` or `test.fixme`, or changes
or removes an `expect(...)` line. Locator fixes go through.

## Run it in CI

`.github/workflows/tests.yml` runs the tests on demand (Actions → Coupon tests → Run
workflow) and uploads the report and traces. It is expected to end with one failure:
the planted defect.

## Credits

Several ideas come from other open-source projects. See [CREDITS.md](CREDITS.md).

## Licence

Free to use for learning. Indian QA Club · indianqaclub.com
