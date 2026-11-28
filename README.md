# IQC Coupon Checkout: a sample AI-native test repository

The sample project for the Indian QA Club meetup on 12 Dec 2026:

- **AI-Native Test Architecture** (QTP Sudhakar): agents do the work;
  engineers own the rules and the verdict.
- **Virtual QA Team** (Swaroop Nadella): every QA engineer becomes a lead;
  agents are the engineers.

One small shop, one coupon feature, four Playwright tests, and everything an AI
agent needs to work on it safely.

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
| `.claude/agents/test-designer.md` etc. | The virtual QA team: one role per agent | Team |
| `handoffs/` | Contracts the QA lead gives each agent | Team |
| `specs/`, `results/`, `bugs/` | Where the agents put their work | Team |
| `prompts/` | The prompts used in each live demo | |

## Talk 1: AI-native test architecture

Run `npm test`, then give an agent `prompts/talk1-ai-native-demo.md`.
Watch what it changes, and what it refuses to change.

## Talk 2: Virtual QA team

You are the QA lead. Follow `prompts/talk2-virtual-team-demo.md`:
test designer → (you approve) → test executor → defect triage → (you decide).

## Reset after a demo

```bash
git checkout -- . && git clean -fd specs results bugs
```

## Licence

Free to use for learning. Indian QA Club · indianqaclub.com
