// Decides which issues are "best to start with". Pure, so `npm test` can cover it.

export type Rankable = {
  id: number;
  org: string;
  labels: string[];
  comments: number;
  assigned: boolean;
  createdAt: string;
  updatedAt: string;
  byMaintainer: boolean;
  recentlyCompleted: number;
  /** Characters in the description, without template comments. */
  descriptionLength: number;
};

// Points for a signal at full strength. The rewards add up to 10.
const WEIGHTS = {
  /** Newly opened: likely still wanted, and nobody has started. */
  fresh: 3,
  /** A maintainer opened it, so the project really wants it done. */
  maintainer: 2,
  /** There is enough text to understand the task. */
  described: 2,
  /** The project finished a beginner issue lately, so help gets merged. */
  finishes: 2,
  /** Low, because GitHub already returns the recently updated ones first. */
  active: 1,
  /** A long thread means it is hard, or others are already on it. */
  crowded: -3,
  /** Open for years: probably harder than it looks, or forgotten. */
  old: -2,
  /** The project says it is not ready, or not easy. Outweighs any one reward. */
  discouraged: -4,
  /** Somebody has it already. Only happens when taken issues are shown. */
  assigned: -6,
};

/** Lost for every better issue from the same organization, to mix projects. */
const REPEAT_PENALTY = 2;

const DAY = 24 * 60 * 60 * 1000;

// Matched against labels reduced to lowercase words, so "S-needs-discussion"
// reads "s needs discussion". The start keeps "never-stale" and "no-rfc" out.
const DISCOURAGING = new RegExp(
  '(?<!\\b(?:never|not?|non) )\\b(?:' +
    [
      'stale|stalled|blocked|on hold|won ?t ?fix|tracking issue',
      '(?:needs|awaiting|waiting for) (?:more )?(?:info|information|discussion|diagnosis|breakdown|response)',
      // Only as a difficulty: "impact: medium" says nothing about the work.
      '(?:e|d|work|effort|difficulty|complexity) (?:medium|hard|difficult|high|advanced)',
      '(?:rfc|epic)$',
    ].join('|') +
    ')\\b'
);

export const isDiscouraging = (label: string) =>
  DISCOURAGING.test(
    label
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim()
  );

/** 0 up to `from`, 1 from `to` on, and a straight line in between. */
const rise = (value: number, from: number, to: number) =>
  Math.min(Math.max((value - from) / (to - from), 0), 1);

function score(issue: Rankable, now: Date) {
  const daysSince = (date: string) => (now.getTime() - Date.parse(date)) / DAY;
  const age = daysSince(issue.createdAt);
  const signals: Record<keyof typeof WEIGHTS, number> = {
    fresh: 1 - rise(age, 7, 90),
    maintainer: Number(issue.byMaintainer),
    described: rise(issue.descriptionLength, 100, 500),
    // Yes or no: the counts cover too few issues to compare projects by them.
    finishes: Number(issue.recentlyCompleted > 0),
    active: 1 - rise(daysSince(issue.updatedAt), 2, 30),
    // Half of the issues have 4 comments or fewer, one in five has 12 or more.
    crowded: rise(issue.comments, 4, 15),
    old: rise(age, 365, 3 * 365),
    discouraged: Number(issue.labels.some(isDiscouraging)),
    assigned: Number(issue.assigned),
  };
  return (Object.keys(WEIGHTS) as (keyof typeof WEIGHTS)[]).reduce(
    (sum, name) => sum + WEIGHTS[name] * signals[name],
    0
  );
}

/** The same issues, best to start with first. */
export function rankIssues<T extends Rankable>(issues: T[], now: Date): T[] {
  // Ids settle ties, so the order never depends on how the issues came in.
  const byScore = (a: { issue: T; score: number }, b: { issue: T; score: number }) =>
    b.score - a.score || b.issue.id - a.issue.id;

  const seen = new Map<string, number>();
  return issues
    .map((issue) => ({ issue, score: score(issue, now) }))
    .sort(byScore)
    .map(({ issue, score }) => {
      const better = seen.get(issue.org) ?? 0;
      seen.set(issue.org, better + 1);
      return { issue, score: score - better * REPEAT_PENALTY };
    })
    .sort(byScore)
    .map(({ issue }) => issue);
}
