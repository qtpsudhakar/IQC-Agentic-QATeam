// Approval gate: a test plan in specs/ must end with "Status: approved" before tests run against it.
// Usage: npm run gate:plan                      (checks every plan in specs/)
//        npm run gate:plan -- specs/checkout-coupon.md
// Exit 0 = approved (or no plans under the gate), exit 1 = waiting for the QA engineer.
// Only plans that carry a "Status:" line are gated; the test-designer agent always writes one.
// Idea credit: stage gates in YevheniiaQA/qa-agent-toolkit and warante/QA_FlowKit. See CREDITS.md.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SPECS = join(root, 'specs');

export function planStatus(file) {
  const lines = readFileSync(file, 'utf8').split('\n').map((l) => l.trim()).filter(Boolean);
  const status = [...lines].reverse().find((l) => /^status\s*:/i.test(l));
  // Plans without a Status line are not part of the team workflow (for example a plan
  // from the Playwright planner), so the gate leaves them alone.
  if (!status) return { approved: true, status: 'no Status line: not gated' };
  return { approved: /^status\s*:\s*approved\b/i.test(status), status };
}

export function plansToCheck(args = []) {
  if (args.length) return args.map((a) => resolve(root, a));
  if (!existsSync(SPECS)) return [];
  return readdirSync(SPECS).filter((f) => f.endsWith('.md') && f.toLowerCase() !== 'readme.md').map((f) => join(SPECS, f));
}

export function waitingPlans(args = []) {
  return plansToCheck(args)
    .map((file) => ({ file, ...planStatus(file) }))
    .filter((p) => !p.approved);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const plans = plansToCheck(process.argv.slice(2));
  if (!plans.length) {
    console.log('Gate: no test plans in specs/ yet. Nothing to approve.');
    process.exit(0);
  }
  const waiting = waitingPlans(process.argv.slice(2));
  for (const f of plans) {
    const s = planStatus(f);
    console.log(`${s.approved ? 'APPROVED' : 'WAITING '}  ${f.replace(root + '/', '').replace(root + '\\', '')}  (${s.status})`);
  }
  if (waiting.length) {
    console.log('\nGate closed: the QA engineer must review the plan and set its last line to "Status: approved".');
    process.exit(1);
  }
  console.log('\nGate open.');
}
