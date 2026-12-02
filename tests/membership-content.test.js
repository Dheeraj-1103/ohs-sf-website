// Regression tests for Foundation membership copy, tier schemas, and Hugo build output.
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

function parseMembersYaml(yamlText) {
  const tiers = [];
  const members = [];
  let section = null;
  for (const rawLine of yamlText.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, '').trimEnd();
    if (!line.trim()) continue;
    if (/^tiers:\s*$/.test(line)) {
      section = 'tiers';
      continue;
    }
    if (/^members:\s*(\[\])?\s*$/.test(line)) {
      section = 'members';
      continue;
    }
    if (section === 'tiers') {
      const idMatch = line.match(/^\s*-\s*id:\s*(\S+)/);
      if (idMatch) tiers.push(idMatch[1]);
    } else if (section === 'members') {
      const tierMatch = line.match(/^\s*tier:\s*(\S+)/);
      if (tierMatch) members.push(tierMatch[1]);
    }
  }
  return { tiers, members };
}

function findHugoBinary() {
  const candidates = [
    path.join(os.homedir(), '.local', 'bin', 'hugo'),
    'hugo',
  ];
  for (const bin of candidates) {
    try {
      execFileSync(bin, ['version'], { stdio: 'ignore' });
      return bin;
    } catch {
      // Try next candidate.
    }
  }
  return null;
}

test('members.md membership section preserves approved tiers, 6-band schedule, guardrails, and CTAs', () => {
  const content = readRepoFile('content/members.md');
  const normalized = content.replace(/\s+/g, ' ');
  const expectedTiers = [
    'name: Premier',
    'name: General',
    'name: Associate',
    'name: Implementer',
    'name: Qualified Grantors & sponsorships',
  ];
  for (const tier of expectedTiers) {
    assert.ok(content.includes(tier), `Expected ${tier} in content/members.md`);
  }

  for (const bandAmount of [
    '$60,000 / yr', '$50,000 / yr', '$45,000 / yr', '$35,000 / yr', '$25,000 / yr', '$10,000 / yr',
    '$40,000 / yr', '$35,000 / yr', '$30,000 / yr', '$20,000 / yr', '$15,000 / yr', '$5,000 / yr',
    '$0 LF Associate', '$300,000 aggregate', 'under 10 consolidated employees',
    '1 elected non-voting Governing Board Observer seat', 'up to 2', "WHA '27",
  ]) {
    assert.ok(normalized.includes(bandAmount), `Expected "${bandAmount}" in content/members.md`);
  }

  assert.ok(content.includes('joinButton: Join now'), 'Expected joinButton: Join now');
  assert.ok(content.includes('contactButton: Get in touch'), 'Expected contactButton: Get in touch');
  assert.ok(content.includes('optionsButton: View options'), 'Expected optionsButton: View options');

  const retiredSnippets = [
    'name: Gold',
    'name: Inclusive',
    'up to three total',
    'up to three',
    '3 General seats',
    'stand for election to the Governing Board (one seat available)',
    'LMIC for-profits under 100 employees',
    'foundations work',
  ];
  for (const snippet of retiredSnippets) {
    assert.ok(!content.includes(snippet), `Unexpected stale snippet "${snippet}" in content/members.md`);
  }
  assert.ok(!content.includes('generalBenefits:'), 'Expected generalBenefits section to be removed from content/members.md');
  assert.ok(!content.includes('foundingWindow:'), 'Expected foundingWindow boxes to be removed from content/members.md');
  assert.ok(!content.includes('bi-annual in-person Governing Board meetings'), 'Expected bi-annual board meetings line to be dropped');
});

test('foundation.md governance section reflects 4-part structure and approved Charter scope', () => {
  const content = readRepoFile('content/foundation.md');
  for (const expected of [
    'title: Governing Board',
    'title: Technical Advisory Council (TAC)',
    'title: Project TSCs & Open Working Groups',
    'title: External Advisory Council (EAC)',
    'up to 16 seats',
    'Up to 14 voting seats',
    'WHO and an elected Implementer seat',
    'bullets:',
    'practitioner certifications',
  ]) {
    assert.ok(content.includes(expected), `Expected "${expected}" in content/foundation.md`);
  }
  assert.ok(!content.includes('docsButton:'), 'Expected docsButton to be removed from content/foundation.md');
  assert.ok(
    !readRepoFile('hugo.yaml').includes('governanceDocs:'),
    'Expected governanceDocs participation agreement PDF link to be removed from hugo.yaml',
  );
});

test('netlify.toml routes /members and un-PIN-gated /membership-deck locally', () => {
  const toml = readRepoFile('netlify.toml');
  assert.ok(toml.includes('from = "/members"'), 'Expected /members redirect in netlify.toml');
  assert.ok(toml.includes('from = "/membership-deck"'), 'Expected /membership-deck redirect in netlify.toml');
  assert.ok(toml.includes('to = "/decks/membership-deck/"'), 'Expected /membership-deck to route to local /decks/membership-deck/');
  assert.ok(
    !toml.includes('ohs-decks.netlify.app'),
    'Expected no redirect to PIN-gated ohs-decks.netlify.app in netlify.toml',
  );
});

test('static public membership deck is un-PIN-gated and cleaned', () => {
  const deckPath = path.join(ROOT, 'static/decks/membership-deck/index.html');
  assert.ok(fs.existsSync(deckPath), 'Expected static/decks/membership-deck/index.html to exist');
  const deckHtml = fs.readFileSync(deckPath, 'utf8');
  for (const required of [
    'Membership Value Proposition',
    'With Advisory Support',
    'btn-public-print',
    'lf_member_benefits_091624a.pdf',
    'enrollment.lfx.linuxfoundation.org/?project=open-health-stack-foundation',
  ]) {
    assert.ok(deckHtml.includes(required), `Expected "${required}" in public membership deck`);
  }
  for (const forbidden of [
    'ohs-decks.netlify.app',
    'pin-gate',
    'OHS_DECK',
    'noindex, nofollow',
    '[Finalizing two premier members]',
    'open-health-stack-foundation.pdf',
  ]) {
    assert.ok(!deckHtml.includes(forbidden), `Did not expect "${forbidden}" in public membership deck`);
  }
});

test('data/pillars.yaml names the three pillars FHIR Foundations, OHS Player, and AI Commons', () => {
  const pillarsYaml = readRepoFile('data/pillars.yaml');
  for (const name of ['name: FHIR Foundations', 'name: OHS Player', 'name: AI Commons']) {
    assert.ok(pillarsYaml.includes(name), `Expected ${name} in data/pillars.yaml`);
  }
  assert.ok(
    !pillarsYaml.includes('Reference Toolkit'),
    'Did not expect retired pillar name Reference Toolkit in data/pillars.yaml',
  );
});

test('data/members.yaml and data/members_demo.yaml share the same tier IDs', () => {
  const expectedTierIds = ['premier_strategic', 'general_associate', 'supporters', 'advisory_support'];

  const live = parseMembersYaml(readRepoFile('data/members.yaml'));
  assert.deepStrictEqual(live.tiers, expectedTierIds);
  assert.ok(live.members.length > 0, 'data/members.yaml should list the members and supporters');
  for (const memberTier of live.members) {
    assert.ok(live.tiers.includes(memberTier), `Member references unknown tier "${memberTier}"`);
  }

  const demo = parseMembersYaml(readRepoFile('data/members_demo.yaml'));
  assert.deepStrictEqual(demo.tiers, expectedTierIds);
  assert.ok(demo.members.length > 0, 'data/members_demo.yaml should retain sample members');
  for (const memberTier of demo.members) {
    assert.ok(demo.tiers.includes(memberTier), `Demo member references unknown tier "${memberTier}"`);
  }
});

test('Hugo renders foundation.html and members.html with 4-part governance, 6-band fee table, and CTAs', (t) => {
  const hugoBin = findHugoBinary();
  if (!hugoBin) {
    t.skip('hugo binary not installed in this environment');
    return;
  }

  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ohs-website-test-'));
  try {
    execFileSync(hugoBin, ['--gc', '--minify', '--destination', outDir], {
      cwd: ROOT,
      stdio: 'pipe',
    });
    const foundationHtml = fs.readFileSync(path.join(outDir, 'foundation.html'), 'utf8');
    for (const pattern of [
      /<h3>Governing Board<\/h3>/,
      /<h3>Technical Advisory Council \(TAC\)<\/h3>/,
      /<h3>Project TSCs (?:&|&amp;) Open Working Groups<\/h3>/,
      /<h3>External Advisory Council \(EAC\)<\/h3>/,
    ]) {
      assert.match(foundationHtml, pattern, `Expected ${pattern} in foundation.html`);
    }
    assert.strictEqual(
      (foundationHtml.match(/class="?gov-list"?/g) || []).length,
      4,
      'Expected all 4 governance cards to render bullet lists in foundation.html',
    );
    assert.ok(
      !foundationHtml.includes('open-health-stack-foundation.pdf'),
      'Did not expect participation agreement PDF link in foundation.html',
    );

    const html = fs.readFileSync(path.join(outDir, 'members.html'), 'utf8');
    assert.ok(
      !html.includes('open-health-stack-foundation.pdf'),
      'Did not expect participation agreement PDF link in members.html',
    );

    for (const heading of ['Premier', 'General', 'Associate', 'Implementer']) {
      assert.ok(html.includes(`<h3>${heading}</h3>`), `Expected rendered <h3>${heading}</h3>`);
    }
    assert.match(html, /<h3>Qualified Grantors (?:&|&amp;) sponsorships<\/h3>/, 'Expected rendered Qualified Grantors & sponsorships heading');
    assert.ok(!html.includes('<h3>Gold</h3>'), 'Stale <h3>Gold</h3> rendered in members.html');
    assert.ok(!html.includes('<h3>Inclusive</h3>'), 'Stale <h3>Inclusive</h3> rendered in members.html');

    for (const feeCell of ['$60,000 / yr', '$50,000 / yr', '$45,000 / yr', '$35,000 / yr', '$25,000 / yr', '$10,000 / yr', '$40,000 / yr', '$5,000 / yr']) {
      assert.ok(html.includes(feeCell), `Expected fee cell "${feeCell}" in members.html`);
    }
    assert.ok(html.includes('Join the founding cohort.'), 'Expected Founding member window heading in members.html');
    assert.ok(!html.includes('Take a seat at the table.'), 'Did not expect superseded Take a seat heading in members.html');

    const deckOutPath = path.join(outDir, 'decks', 'membership-deck', 'index.html');
    assert.ok(fs.existsSync(deckOutPath), 'Expected Hugo build to copy /decks/membership-deck/index.html');

    assert.ok(!html.includes('General member benefits'), 'Did not expect removed General member benefits heading in members.html');
    assert.ok(!html.includes('benefits-block'), 'Did not expect removed benefits-block in members.html');
    assert.ok(!html.includes('founding-grid'), 'Did not expect removed founding-grid boxes in members.html');
    assert.ok(!html.includes('founding-card'), 'Did not expect removed founding-card boxes in members.html');
    assert.ok(!html.includes('bi-annual in-person Governing Board meetings'), 'Did not expect bi-annual board meetings line in members.html');
    assert.strictEqual(
      (html.match(/class="?tier-bullets"?/g) || []).length,
      5,
      'Expected all 5 membership tier cards to render bullet lists in members.html',
    );

    const sectionOrder = [
      /class="?gov-docs-callout\b/,
      /class="?membership-cta\b/,
      /id="?membership-options"?/,
      /id="?fee-schedule"?/,
    ];
    let lastIdx = -1;
    for (const marker of sectionOrder) {
      const m = html.slice(lastIdx + 1).match(marker);
      assert.ok(m, `Expected ${marker} after index ${lastIdx} in members.html`);
      lastIdx += 1 + m.index;
    }

    assert.match(html, /href="?\/decks\/membership-deck\/"?[^>]*>View Deck\b/);
    assert.match(html, /href="?https:\/\/enrollment\.lfx\.linuxfoundation\.org\/\?project=open-health-stack-foundation"?[^>]*>Join now\b/);
    assert.match(html, /href="?mailto:membership@ohs\.foundation"?[^>]*>Get in touch<\/a>/);
    assert.match(html, /href="?#membership-options"?[^>]*>View options\b/);

    const feeSectionMatch = html.match(/id="?fee-schedule"?[\s\S]*$/);
    assert.ok(feeSectionMatch, 'Expected #fee-schedule section in members.html');
    assert.match(
      feeSectionMatch[0],
      /href="?https:\/\/www\.linuxfoundation\.org\/hubfs\/lf_member_benefits_091624a\.pdf\?hsLang=en"?[^>]*>View Linux Foundation member benefits \(PDF\)/,
      'Expected LF member benefits PDF link inside #fee-schedule in members.html',
    );

    const homeHtml = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
    for (const pillarHeading of ['FHIR Foundations', 'OHS Player', 'AI Commons']) {
      assert.ok(homeHtml.includes(`<h3>${pillarHeading}</h3>`), `Expected <h3>${pillarHeading}</h3> in index.html`);
    }
    for (const pillarTag of ['Pillar 01 · Active', 'Pillar 02 · Active', 'Pillar 03 · Launching']) {
      assert.ok(homeHtml.includes(pillarTag), `Expected "${pillarTag}" in index.html`);
    }
    assert.ok(
      !homeHtml.includes('Reference Toolkit'),
      'Did not expect retired pillar name Reference Toolkit in index.html',
    );
  } finally {
    fs.rmSync(outDir, { recursive: true, force: true });
  }
});
