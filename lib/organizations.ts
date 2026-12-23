import organizations from '@/public/organizations.json';

export type Organization = { org: string; language: string };

export const orgs: Organization[] = organizations;

export const languages = Array.from(new Set(orgs.map((o) => o.language))).sort(
  (a, b) => a.localeCompare(b)
);

export const orgAvatar = (org: string) => `https://github.com/${org}.png?size=80`;
