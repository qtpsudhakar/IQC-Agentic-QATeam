#!/usr/bin/env node
// Claude Code PreToolUse hook: blocks edits to tests/ that break the Never rules in AGENTS.md.
// Reads the tool call as JSON on stdin. Exit code 2 blocks the call; the message goes back to the agent.
// Idea credit: Ivan Davidov's agentic-playwright (Constitution enforcement hook). See CREDITS.md.
import { readFileSync } from 'node:fs';

let input;
try {
  input = JSON.parse(readFileSync(0, 'utf8'));
} catch {
  process.exit(0); // not a tool call we understand: do not block
}

const tool = input.tool_name;
const ti = input.tool_input || {};
const file = String(ti.file_path || '').replace(/\\/g, '/');
if (!/\/tests\/.+\.ts$/.test(file) && !/^tests\/.+\.ts$/.test(file)) process.exit(0);

// Collect the text being removed and the text being written.
let before = '';
let after = '';
if (tool === 'Write') {
  after = ti.content || '';
  try { before = readFileSync(file, 'utf8'); } catch { before = ''; }
} else if (tool === 'Edit') {
  before = ti.old_string || '';
  after = ti.new_string || '';
} else if (tool === 'MultiEdit') {
  for (const e of ti.edits || []) { before += (e.old_string || '') + '\n'; after += (e.new_string || '') + '\n'; }
} else {
  process.exit(0);
}

const problems = [];
const added = (re) => (after.match(re) || []).length > (before.match(re) || []).length;

if (added(/waitForTimeout\s*\(/g)) problems.push('a hard wait (waitForTimeout). Use a web-first assertion instead.');
if (added(/locator\(\s*['"`](\/\/|xpath=)/g)) problems.push('an XPath locator. Use getByRole, getByLabel or getByTestId.');
if (added(/test\.(skip|fixme)\s*\(/g)) problems.push('test.skip or test.fixme. Skipping a test needs the QA lead\'s approval.');

// Every expect(...) line in the old text must still be present, unchanged, in the new text.
const expects = (t) => t.split('\n').map((l) => l.trim()).filter((l) => l.includes('expect('));
const kept = new Set(expects(after));
const changed = expects(before).filter((l) => !kept.has(l));
if (changed.length) problems.push(`a changed or removed assertion: "${changed[0]}". Assertions and expected values are owned by the QA lead.`);

if (problems.length) {
  console.error(
    `Blocked by .claude/hooks/guard-tests.mjs (AGENTS.md, "Never"): this edit to ${file} adds ${problems.join(' Also: ')}\n` +
    'If the app is wrong, leave the test as it is and use the write-bug-report skill.'
  );
  process.exit(2);
}
process.exit(0);
