#!/usr/bin/env node
// Claude Code PreToolUse hook on Bash: an agent may not run the tests while a plan in specs/
// is still waiting for the QA engineer's approval. Exit code 2 blocks the command.
import { readFileSync } from 'node:fs';
import { relative } from 'node:path';
import { waitingPlans } from '../../scripts/gate-plan.mjs';

let input;
try { input = JSON.parse(readFileSync(0, 'utf8')); } catch { process.exit(0); }
const cmd = String((input.tool_input || {}).command || '');

const runsTests = /playwright\s+test(?!.*--list)/.test(cmd) || /\bnpm\s+(run\s+)?test(\s|$|:)/.test(cmd);
if (!runsTests) process.exit(0);

const waiting = waitingPlans();
if (waiting.length) {
  const names = waiting.map((p) => relative(process.cwd(), p.file).replace(/\\/g, '/')).join(', ');
  console.error(
    `Blocked by .claude/hooks/gate-approval.mjs: ${names} is waiting for the QA engineer's approval.\n` +
    'Stop and tell the QA engineer the plan is ready. Tests run only after the last line reads "Status: approved".'
  );
  process.exit(2);
}
process.exit(0);
