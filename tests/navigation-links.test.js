// Regression tests for the Labs navigation and footer cross-links.
// Run from the repo root with:  node --test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');

function readRepoFile(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function findHugoBinary() {
  for (const bin of [path.join(os.homedir(), '.local', 'bin', 'hugo'), 'hugo']) {
    try {
      execFileSync(bin, ['version'], { stdio: 'ignore' });
      return bin;
    } catch {
      // Try next candidate.
    }
  }
  return null;
}

test('hugo.yaml configures Labs in top navigation, footerProjects, and shared links', () => {
  const hugoYaml = readRepoFile('hugo.yaml');

  assert.match(
    hugoYaml,
    /labs:\s*https:\/\/labs\.ohs\.foundation\b/,
    'Expected params.links.labs to point to https://labs.ohs.foundation',
  );

  assert.match(
    hugoYaml,
    /identifier:\s*labs,\s*name:\s*Labs,\s*url:\s*https:\/\/labs\.ohs\.foundation,\s*weight:\s*27\b/,
    'Expected menus.main Labs item with weight 27 pointing to https://labs.ohs.foundation',
  );

  const footerProjectsBlock = hugoYaml.split('footerProjects:')[1].split(/\n\s*footer\w+:/)[0];
  assert.match(
    footerProjectsBlock,
    /name:\s*Labs,\s*url:\s*"@labs",\s*weight:\s*5\b/,
    'Expected menus.footerProjects to include Labs pointing to @labs before Get involved',
  );
});

test('Hugo renders the Labs external link in desktop nav, mobile nav, and footer across pages', (t) => {
  const hugoBin = findHugoBinary();
  if (!hugoBin) {
    t.skip('hugo binary not installed in this environment');
    return;
  }

  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ohs-nav-test-'));
  const labsAnchorRe = /<a href="?https:\/\/labs\.ohs\.foundation"?[^>]*target="?_blank"?[^>]*rel="?noopener"?[^>]*>Labs<\/a>/;

  try {
    execFileSync(hugoBin, ['--gc', '--minify', '--destination', outDir], {
      cwd: ROOT,
      stdio: 'pipe',
    });

    for (const page of ['index.html', 'foundation.html', 'members.html', 'projects.html', 'community.html', 'blog.html']) {
      const html = fs.readFileSync(path.join(outDir, page), 'utf8');

      const desktopNav = html.match(/<div class="?nav-links"?>([\s\S]*?)<\/div>/);
      assert.ok(desktopNav, `Expected .nav-links in ${page}`);
      assert.match(desktopNav[1], /\/members\.html/, `Expected Members link in desktop nav of ${page}`);
      assert.match(desktopNav[1], labsAnchorRe, `Expected external Labs link in desktop nav of ${page}`);
      assert.ok(
        desktopNav[1].indexOf('https://docs.ohs.foundation') < desktopNav[1].indexOf('https://labs.ohs.foundation'),
        `Expected Labs to appear after Docs in desktop nav of ${page}`,
      );

      const mobileNav = html.match(/<nav class="?mobile-nav"?[^>]*>([\s\S]*?)<\/nav>/);
      assert.ok(mobileNav, `Expected .mobile-nav in ${page}`);
      assert.match(mobileNav[1], labsAnchorRe, `Expected external Labs link in mobile nav of ${page}`);

      const footer = html.match(/<footer class="?site-footer"?>([\s\S]*?)<\/footer>/);
      assert.ok(footer, `Expected .site-footer in ${page}`);
      assert.match(footer[1], labsAnchorRe, `Expected external Labs link in footer of ${page}`);

      const labsFooterIdx = footer[1].indexOf('https://labs.ohs.foundation');
      const getInvolvedIdx = footer[1].indexOf('/projects.html#get-involved');
      assert.ok(labsFooterIdx !== -1 && getInvolvedIdx !== -1 && labsFooterIdx < getInvolvedIdx,
        `Expected Labs link before Get involved in footer of ${page}`,
      );
    }
  } finally {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
});
