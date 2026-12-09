// Types + placeholder data for the profile page.
// TODO: replace the sample data below with real values from the GitHub REST
// API (https://api.github.com/users/:login, /:login/repos) or GraphQL.

export interface GithubProfile {
  login: string;
  name: string;
  avatarUrl: string;
  bio: string;
  followers: number;
  following: number;
  publicRepos: number;
  location?: string;
  company?: string;
  websiteUrl?: string;
}

export interface Repo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  /** ISO 8601 timestamp. */
  updatedAt: string;
  url: string;
}

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  /** YYYY-MM-DD. */
  date: string;
  count: number;
  level: ContributionLevel;
}

export const profile: GithubProfile = {
  login: 'octocat',
  name: 'The Octocat',
  avatarUrl: 'https://avatars.githubusercontent.com/u/583231?v=4',
  bio: 'Placeholder bio — building things on the internet.',
  followers: 1234,
  following: 56,
  publicRepos: 8,
  location: 'San Francisco, CA',
  company: '@github',
  websiteUrl: 'https://github.blog',
};

export const repos: Repo[] = [
  {
    id: 1,
    name: 'hello-world',
    description: 'My first repository on GitHub.',
    language: 'TypeScript',
    stars: 2345,
    forks: 1890,
    updatedAt: '2025-11-01T12:00:00Z',
    url: 'https://github.com/octocat/hello-world',
  },
  {
    id: 2,
    name: 'spoon-knife',
    description: 'A tiny utility library. Placeholder description.',
    language: 'JavaScript',
    stars: 812,
    forks: 96,
    updatedAt: '2025-10-18T09:30:00Z',
    url: 'https://github.com/octocat/spoon-knife',
  },
  {
    id: 3,
    name: 'linguist',
    description: 'Language savant, but make it a placeholder.',
    language: 'Ruby',
    stars: 15400,
    forks: 2200,
    updatedAt: '2025-09-02T15:45:00Z',
    url: 'https://github.com/octocat/linguist',
  },
  {
    id: 4,
    name: 'docs-site',
    description: null,
    language: 'Astro',
    stars: 42,
    forks: 7,
    updatedAt: '2025-11-20T08:00:00Z',
    url: 'https://github.com/octocat/docs-site',
  },
  {
    id: 5,
    name: 'scratchpad',
    description: 'Assorted experiments with no description.',
    language: 'Rust',
    stars: 5,
    forks: 0,
    updatedAt: '2025-08-11T22:10:00Z',
    url: 'https://github.com/octocat/scratchpad',
  },
];

function levelFor(count: number): ContributionLevel {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 10) return 3;
  return 4;
}

// Generate ~26 weeks of sample contribution activity so the graph has shape.
export const contributions: ContributionDay[] = Array.from({ length: 182 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (181 - i));
  const count = Math.max(0, Math.round(Math.abs(Math.sin(i / 5)) * 6 + (i % 7 === 0 ? 4 : 0)));
  return {
    date: date.toISOString().slice(0, 10),
    count,
    level: levelFor(count),
  };
});
