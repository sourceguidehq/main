import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { type IssueFilters, noFilters, workTypes } from './issue-filters.ts';
import { completedQuery, issueQuery } from './issue-query.ts';

const now = new Date('2026-06-15T12:00:00Z');
const organizations = [
  { github: 'rust-lang', categories: ['Programming languages'] },
  { github: 'JetBrains', repo: 'kotlin', categories: ['Programming languages'] },
  { github: 'metabrainz', categories: ['Media', 'Data'] },
];
const build = (filters: Partial<IssueFilters> = {}, at = now) =>
  issueQuery({ ...noFilters, ...filters }, organizations, at);
const typed = (q: string) => build({ q })?.split(' is:open ')[0];

const BASE = 'is:open is:issue archived:false label:"good first issue","good-first-issue"';
const FREE = 'no:assignee -linked:pr';
const ALL = 'org:rust-lang repo:JetBrains/kotlin org:metabrainz';

test('without filters it finds free issues in every organization', () => {
  assert.equal(build(), `${BASE} ${FREE} ${ALL}`);
});

test('each filter adds its own condition', () => {
  assert.equal(build({ q: ' memory  leak ' }), `memory leak ${BASE} ${FREE} ${ALL}`);
  assert.equal(build({ language: 'C++' }), `${BASE} language:"C++" ${FREE} ${ALL}`);
  assert.equal(build({ quiet: true }), `${BASE} comments:0 ${FREE} ${ALL}`);
  assert.equal(build({ active: 'week' }), `${BASE} updated:>=2026-06-08 ${FREE} ${ALL}`);
  assert.equal(build({ active: 'month' }), `${BASE} updated:>=2026-05-16 ${FREE} ${ALL}`);
  assert.equal(build({ taken: true }), `${BASE} ${ALL}`);
  assert.equal(build({ org: 'metabrainz' }), `${BASE} ${FREE} org:metabrainz`);
  assert.equal(build({ category: 'Data' }), `${BASE} ${FREE} org:metabrainz`);
  assert.equal(
    build({ category: 'Programming languages' }),
    `${BASE} ${FREE} org:rust-lang repo:JetBrains/kotlin`
  );
});

test('a type of work is one more label group, next to the beginner labels', () => {
  for (const { value } of workTypes) {
    const groups = build({ type: value })?.match(/label:"[^"]+"(,"[^"]+")*/g);
    assert.equal(groups?.length, 2, value);
  }
  assert.match(build({ type: 'bug' }) ?? '', / label:"bug","type: bug",/);
});

test('sorting does not change the query, so sorts can share a search', () => {
  assert.equal(build({ sort: 'active' }), build({ sort: 'recommended' }));
});

test('the query stays the same all day', () => {
  const filters = { active: 'week' } as const;
  const morning = build(filters, new Date('2026-06-15T00:00:00Z'));
  assert.equal(morning, build(filters, new Date('2026-06-15T23:59:59Z')));
  assert.notEqual(morning, build(filters, new Date('2026-06-16T00:00:00Z')));
});

test('no organization in scope means no query', () => {
  assert.equal(build({ org: 'rust-lang', category: 'Media' }), null);
  assert.equal(build({ org: 'someone-else' }), null);
  assert.equal(build({ category: 'Nothing' }), null);
});

test('typed text cannot add search operators', () => {
  assert.equal(typed('org:evil "quoted" -label:bug'), 'org evil quoted label bug');
  assert.equal(typed('(a OR b) AND NOT --NOT c'), 'a b c');
  assert.equal(typed('repo:a/b is:closed'), 'repo a b is closed');
  assert.equal(typed('c++ node.js utf-8 größe'), 'c++ node.js utf-8 größe');
  // Cut to 100 characters, which must not turn NOTES into a NOT.
  assert.equal(typed(`${'x'.repeat(96)} NOTES`), 'x'.repeat(96));
});

test('finished issues are looked up in every organization', () => {
  assert.equal(
    completedQuery(organizations, now),
    'is:issue is:closed reason:completed closed:>=2026-05-16 ' +
      `label:"good first issue","good-first-issue" ${ALL}`
  );
});

test('the label lists leave the address at a reasonable length', () => {
  const file = new URL('../data/organizations.json', import.meta.url);
  const data = JSON.parse(readFileSync(file, 'utf8')) as {
    organizations: { github?: string; repo?: string; categories: string[] }[];
  };
  const real = data.organizations.flatMap(({ github, ...o }) => (github ? [{ ...o, github }] : []));
  const longest = Math.max(
    ...workTypes.map(({ value }) => {
      const filters = { ...noFilters, type: value, active: 'week', quiet: true } as const;
      return new URLSearchParams({ q: issueQuery(filters, real, now) ?? '' }).toString().length;
    })
  );
  // About 2,500 of these are the organizations.
  assert.ok(longest < 3100, `${longest} characters`);
});
