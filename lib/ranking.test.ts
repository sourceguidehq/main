import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isDiscouraging, type Rankable, rankIssues } from './ranking.ts';

const now = new Date('2026-06-15T12:00:00Z');
const daysAgo = (days: number) => new Date(now.getTime() - days * 86_400_000).toISOString();

// Unremarkable, so that a change in either direction shows. Every issue gets
// its own organization unless a test says otherwise.
let nextId = 1;
const issue = (changes: Partial<Rankable> = {}): Rankable => {
  const id = nextId++;
  return {
    id,
    org: `org-${id}`,
    labels: [],
    comments: 4,
    assigned: false,
    createdAt: daysAgo(100),
    updatedAt: daysAgo(40),
    byMaintainer: false,
    recentlyCompleted: 0,
    descriptionLength: 50,
    ...changes,
  };
};
const ids = (issues: Rankable[]) => issues.map((i) => i.id);

const better: Record<string, Partial<Rankable>> = {
  'recently created': { createdAt: daysAgo(3) },
  'recently updated': { updatedAt: daysAgo(1) },
  'opened by a maintainer': { byMaintainer: true },
  'well described': { descriptionLength: 800 },
  'in a project that finishes beginner issues': { recentlyCompleted: 1 },
};
const worse: Record<string, Partial<Rankable>> = {
  'with a long thread': { comments: 20 },
  'open for years': { createdAt: daysAgo(1500) },
  'with a discouraging label': { labels: ['help wanted', 'S-blocked'] },
  assigned: { assigned: true },
};

for (const [name, changes] of Object.entries(better)) {
  test(`an issue ${name} goes up`, () => {
    // Created first, so its lower id would lose a tie.
    const special = issue(changes);
    const plain = issue();
    assert.deepEqual(ids(rankIssues([plain, special], now)), [special.id, plain.id]);
  });
}

for (const [name, changes] of Object.entries(worse)) {
  test(`an issue ${name} goes down`, () => {
    const plain = issue();
    const special = issue(changes);
    assert.deepEqual(ids(rankIssues([special, plain], now)), [plain.id, special.id]);
  });
}

test('more finished issues than one make no difference', () => {
  const one = issue({ recentlyCompleted: 1 });
  const many = issue({ recentlyCompleted: 15 });
  const tied = issue({ recentlyCompleted: 1 });
  assert.deepEqual(ids(rankIssues([one, many, tied], now)), [tied.id, many.id, one.id]);
});

test('an assigned issue ranks below a plain one, even when newer and by a maintainer', () => {
  const plain = issue();
  const taken = issue({ assigned: true, byMaintainer: true, createdAt: daysAgo(1) });
  assert.deepEqual(ids(rankIssues([taken, plain], now)), [plain.id, taken.id]);
});

test('spots labels that discourage beginners', () => {
  const labels = [
    's-needs-discussion', '⏰ stale', 'stale', 'status:stale', 'stage/stalled', 'E-hard',
    'E-medium', 'work: medium', 'rfc', 'tracking issue', 'C-tracking-issue', 'kind/epic',
    'on hold', 'wontfix', "won't fix", 'needs: response', 'needs more info', 'needs-info',
    'needs diagnosis', 'needs: breakdown', 'Status: Blocked',
  ];
  assert.deepEqual(labels.filter((label) => !isDiscouraging(label)), []);
});

test('leaves lookalike labels alone', () => {
  const labels = [
    'status/never-stale', 'no-stale', 'discussion welcome', 'component:advanced-networking',
    'impact: medium', 'priority: medium', 'type: medium', 'unblocked', 'E-easy', 'work: small',
    'help wanted', 'needs-regression-test', 'hardware', 'epics-base', '',
  ];
  assert.deepEqual(labels.filter(isDiscouraging), []);
});

test('one busy organization cannot fill the first page', () => {
  const ideal = {
    createdAt: daysAgo(1),
    updatedAt: daysAgo(0),
    byMaintainer: true,
    descriptionLength: 900,
    recentlyCompleted: 3,
  };
  const busy = Array.from({ length: 40 }, () => issue({ ...ideal, org: 'busy' }));
  const others = Array.from({ length: 30 }, () => issue());
  const firstPage = rankIssues([...busy, ...others], now).slice(0, 25);
  const fromBusy = firstPage.filter((i) => i.org === 'busy').length;
  assert.equal(firstPage[0].org, 'busy');
  assert.ok(fromBusy <= 6, `${fromBusy} of 25 are from one organization`);
});

test('a single organization keeps its plain order', () => {
  const good = issue({ org: 'a', byMaintainer: true });
  const plain = issue({ org: 'a' });
  const bad = issue({ org: 'a', labels: ['stale'] });
  assert.deepEqual(ids(rankIssues([bad, plain, good], now)), [good.id, plain.id, bad.id]);
});

const mixed = Array.from({ length: 100 }, (_, i) =>
  issue({
    org: `org-${i % 7}`,
    comments: i % 20,
    createdAt: daysAgo((i * 37) % 1200),
    byMaintainer: i % 3 === 0,
    labels: i % 11 === 0 ? ['stale'] : [],
  })
);

test('pages cut from the ranking never repeat or lose an issue', () => {
  const paged = [0, 25, 50, 75].flatMap((start) => rankIssues(mixed, now).slice(start, start + 25));
  const ascending = (a: number, b: number) => a - b;
  assert.deepEqual(ids(paged).sort(ascending), ids(mixed).sort(ascending));
});

test('the order depends only on the issues, not on how they came in', () => {
  const before = ids(mixed);
  const expected = ids(rankIssues(mixed, now));
  assert.deepEqual(ids(rankIssues(mixed, now)), expected);
  assert.deepEqual(ids(rankIssues([...mixed].reverse(), now)), expected);
  assert.deepEqual(ids(mixed), before, 'the input is left alone');
});

test('nothing in, nothing out', () => {
  assert.deepEqual(rankIssues([], now), []);
});
