import 'server-only';
import repoLanguages from '@/data/repo-languages.json';

const byRepo = new Map(
  Object.entries(repoLanguages).map(([repo, language]) => [repo.toLowerCase(), language])
);

export const repoLanguage = (repo: string) => byRepo.get(repo.toLowerCase()) ?? '';

// GitHub reports these as languages, but nobody picks an issue by them.
const NOT_FOR_FILTERING = new Set(['CSS', 'Dockerfile', 'HTML', 'Jupyter Notebook', 'Makefile', 'MDX', 'SCSS']);
const MIN_REPOS = 3;

const counts = new Map<string, number>();
for (const language of Array.from(byRepo.values())) {
  counts.set(language, (counts.get(language) ?? 0) + 1);
}

/** Languages used by at least a few repositories that have beginner issues. */
export const languages = Array.from(counts)
  .filter(([language, repos]) => repos >= MIN_REPOS && !NOT_FOR_FILTERING.has(language))
  .map(([language]) => language)
  .sort((a, b) => a.localeCompare(b));
