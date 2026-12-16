import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const BRANCH_TO_WORKER = {
  main: 'cardetailing',
  'preview/demo': 'demo-cardetailing',
  'preview/g-werkz': 'g-werkz-detail',
  'preview/detail-doctor': 'detail-doctor',
  'preview/dgn-garage': 'dgn-garage',
  'preview/demo-v2': 'demo-cardetailing-v2',
  'preview/detail-doctor-v2': 'detail-doctor-v2',
  'preview/g-werkz-v2': 'g-werkz-detail-v2',
  'preview/dgn-garage-v2': 'dgn-garage-v2',
  'preview/demo-v3': 'demo-cardetailing-v3',
  'preview/detail-doctor-v3': 'detail-doctor-v3',
  'preview/g-werkz-v3': 'g-werkz-detail-v3',
  'preview/dgn-garage-v3': 'dgn-garage-v3',
};

const run = (cmd) => execSync(cmd, { encoding: 'utf8' }).trim();
const branch = run('git rev-parse --abbrev-ref HEAD');
const dirty = run('git status --porcelain --untracked-files=no');

if (dirty) {
  console.error('❌ Refusing to deploy with uncommitted changes to tracked files:\n' + dirty);
  process.exit(1);
}

const wrangler = JSON.parse(readFileSync('wrangler.jsonc', 'utf8'));
const expectedWorker = BRANCH_TO_WORKER[branch];

if (!expectedWorker) {
  console.error(
    `❌ Refusing to deploy from unmapped branch "${branch}". Switch to a registered branch (${Object.keys(BRANCH_TO_WORKER).join(', ')}).`
  );
  process.exit(1);
}

if (wrangler.name !== expectedWorker) {
  console.error(
    `❌ Branch/Worker mismatch: branch "${branch}" expects Worker "${expectedWorker}", but wrangler.jsonc targets "${wrangler.name}".`
  );
  process.exit(1);
}

console.log(`✅ Deploy guard passed: branch "${branch}" -> Worker "${wrangler.name}"`);
