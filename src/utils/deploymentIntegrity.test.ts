import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('GitHub Pages workflow exists, has valid YAML keys, and matches visible backup copy', () => {
  const workflowPath = path.resolve(ROOT, '.github/workflows/deploy-gh-pages.yml');
  const backupPath = path.resolve(ROOT, 'deploy/deploy-gh-pages.yml');

  assert.equal(fs.existsSync(workflowPath), true, 'Missing .github/workflows/deploy-gh-pages.yml');
  assert.equal(fs.existsSync(backupPath), true, 'Missing visible deploy/deploy-gh-pages.yml');

  const workflow = fs.readFileSync(workflowPath, 'utf8');
  const backup = fs.readFileSync(backupPath, 'utf8');

  assert.equal(workflow, backup, 'Backup deploy workflow must stay identical to .github workflow');
  assert.ok(workflow.includes('cancel-in-progress: false'), 'Must use valid cancel-in-progress key');
  assert.equal(workflow.includes('cancel-progress:'), false, 'Must not contain invalid cancel-progress key');
  assert.ok(workflow.includes('actions/upload-pages-artifact@v3'));
  assert.ok(workflow.includes('actions/deploy-pages@v4'));
  assert.ok(workflow.includes('path: ./dist'));
  assert.ok(workflow.includes('npm run build'));
});

test('Static hosting files (CNAME, .nojekyll, relative base, brand assets) are ready for deployment', () => {
  const cname = fs.readFileSync(path.resolve(ROOT, 'public/CNAME'), 'utf8').trim();
  assert.equal(cname, 'espresso.rexmedia.ae');
  assert.equal(fs.existsSync(path.resolve(ROOT, 'public/.nojekyll')), true);
  assert.equal(fs.existsSync(path.resolve(ROOT, 'public/assets/brand/rex-media-logo-light.png')), true);
  assert.equal(fs.existsSync(path.resolve(ROOT, 'public/assets/brand/rex-media-logo-dark.png')), true);
  assert.equal(fs.existsSync(path.resolve(ROOT, 'DEPLOYMENT.md')), true);

  const viteConfig = fs.readFileSync(path.resolve(ROOT, 'vite.config.ts'), 'utf8');
  assert.ok(viteConfig.includes("base: './'"), 'vite.config.ts must keep relative base ./');
  assert.ok(viteConfig.includes('404.html'), 'vite.config.ts must generate dist/404.html fallback');
});
