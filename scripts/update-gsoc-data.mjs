// Rebuilds data/organizations.json and data/repo-languages.json from Google's
// official Summer of Code list and GitHub search.
//
//   npm run update:gsoc            newest year already in the data
//   npm run update:gsoc -- 2027    a specific year
//
// Set GITHUB_TOKEN to raise GitHub's rate limit. It works without one.
import { readFile, writeFile } from 'node:fs/promises';

const ORGS_FILE = new URL('../data/organizations.json', import.meta.url);
const LANGUAGES_FILE = new URL('../data/repo-languages.json', import.meta.url);

// Accounts that also host a lot of work unrelated to the GSoC project. For
// these, only the repository Google links to is searched.
const SINGLE_REPO_ACCOUNTS = new Set(['jetbrains', 'laurent22', 'netflix', 'rapid7']);

// Accounts renamed since Google's list was made. GitHub search does not follow
// renames. A missing logo on /organizations is the sign that one belongs here.
const RENAMED_ACCOUNTS = { 'i-tech-uw': 'DIGI-UW', xmacslabs: 'MoganLab' };

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJson(url, headers = {}) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`${url.split('?')[0]} returned ${res.status}`);
  return res.json();
}

async function chooseYear() {
  const requested = process.argv[2];
  if (requested) {
    if (!/^20\d\d$/.test(requested)) throw new Error(`"${requested}" is not a year`);
    return Number(requested);
  }
  return JSON.parse(await readFile(ORGS_FILE, 'utf8')).year;
}

/** Only http(s) links are kept, because these end up in href attributes. */
function link(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

/** "https://github.com/rust-lang/rust" -> ["rust-lang", "rust"] */
function parseGitHub(source) {
  const url = link(source);
  if (!url || !/^(www\.)?github\.com$/i.test(new URL(url).hostname)) return [];
  const path = new URL(url).pathname.split('/').filter(Boolean);
  if (path[0] === 'orgs') path.shift();
  // Some projects link to a GitHub search instead of an account.
  if (path[0] === 'search') return [];
  const [account, repo] = path;
  return [RENAMED_ACCOUNTS[account?.toLowerCase()] ?? account, repo];
}

function toOrganization(org) {
  const [github, repo] = parseGitHub(org.source_code);
  return {
    slug: org.slug,
    name: org.name.trim(),
    tagline: org.tagline.trim(),
    github,
    repo: github && SINGLE_REPO_ACCOUNTS.has(github.toLowerCase()) ? repo : undefined,
    logo: link(org.logo_url),
    website: link(org.website_url),
    ideas: link(org.ideas_link),
    guide: link(org.contributor_guidance_url),
    categories: org.categories,
    tech: org.tech_tags,
  };
}

/** Main language of every repository that has open "good first issue" tickets. */
async function getRepoLanguages(scopes) {
  const token = process.env.GITHUB_TOKEN;
  const headers = {
    Accept: 'application/vnd.github+json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const query = ['good-first-issues:>0', 'archived:false', ...scopes].join(' ');
  const repos = {};
  // GitHub search stops at 1000 results.
  for (let page = 1; page <= 10; page++) {
    const params = new URLSearchParams({ q: query, sort: 'stars', per_page: '100', page: String(page) });
    const { total_count, items } = await getJson(`https://api.github.com/search/repositories?${params}`, headers);
    for (const repo of items) if (repo.language) repos[repo.full_name] = repo.language;
    console.log(`Repositories: page ${page}, ${total_count} in total`);
    if (page * 100 >= total_count) break;
    await sleep(7_000);
  }
  return Object.fromEntries(Object.entries(repos).sort(([a], [b]) => a.localeCompare(b)));
}

const year = await chooseYear();
const listed = await getJson(`https://summerofcode.withgoogle.com/api/program/${year}/organizations/`);
if (!Array.isArray(listed) || listed.length === 0) {
  throw new Error(`Google has not published the ${year} organizations yet`);
}
const organizations = listed.map(toOrganization).sort((a, b) => a.name.localeCompare(b.name));
// Keep in step with searchScope() in lib/issues.ts.
const scopes = organizations
  .filter((o) => o.github)
  .map((o) => (o.repo ? `repo:${o.github}/${o.repo}` : `org:${o.github}`));
const languages = await getRepoLanguages(scopes);

// Written last, so a failed run leaves the existing data untouched.
await writeFile(ORGS_FILE, `${JSON.stringify({ year, organizations }, null, 2)}\n`);
await writeFile(LANGUAGES_FILE, `${JSON.stringify(languages, null, 2)}\n`);
console.log(
  `GSoC ${year}: ${organizations.length} organizations, ${scopes.length} on GitHub, ${Object.keys(languages).length} repositories`
);
