import { createSignal, createMemo, For, Show } from 'solid-js';
import type { Repo } from '../../data/profile';

interface Props {
  repos: Repo[];
}

type SortKey = 'stars' | 'updated' | 'name';

/**
 * Repository explorer island: search + language filter + sort. The main
 * interactive surface of the profile page, hydrated with `client:visible`.
 */
export default function RepoExplorer(props: Props) {
  const [query, setQuery] = createSignal('');
  const [language, setLanguage] = createSignal('all');
  const [sort, setSort] = createSignal<SortKey>('stars');

  const languages = createMemo(() => {
    const seen = new Set<string>();
    for (const repo of props.repos) {
      if (repo.language) seen.add(repo.language);
    }
    return ['all', ...Array.from(seen).sort()];
  });

  const visible = createMemo(() => {
    const q = query().trim().toLowerCase();
    return props.repos
      .filter((repo) => (language() === 'all' ? true : repo.language === language()))
      .filter(
        (repo) =>
          !q ||
          repo.name.toLowerCase().includes(q) ||
          (repo.description ?? '').toLowerCase().includes(q),
      )
      .sort((a, b) => {
        switch (sort()) {
          case 'stars':
            return b.stars - a.stars;
          case 'updated':
            return +new Date(b.updatedAt) - +new Date(a.updatedAt);
          case 'name':
            return a.name.localeCompare(b.name);
        }
      });
  });

  return (
    <div class="repo-explorer">
      <div class="repo-controls">
        <input
          type="search"
          placeholder="Search repositories…"
          value={query()}
          onInput={(e) => setQuery(e.currentTarget.value)}
        />
        <select value={language()} onChange={(e) => setLanguage(e.currentTarget.value)}>
          <For each={languages()}>{(lang) => <option value={lang}>{lang}</option>}</For>
        </select>
        <select
          value={sort()}
          onChange={(e) => setSort(e.currentTarget.value as SortKey)}
        >
          <option value="stars">Most stars</option>
          <option value="updated">Recently updated</option>
          <option value="name">Name</option>
        </select>
      </div>

      <Show
        when={visible().length > 0}
        fallback={<p class="empty">No repositories match your filters.</p>}
      >
        <ul class="repo-list">
          <For each={visible()}>
            {(repo) => (
              <li class="repo-card">
                <h3>
                  <a href={repo.url} target="_blank" rel="noreferrer">
                    {repo.name}
                  </a>
                </h3>
                <p>{repo.description ?? 'No description.'}</p>
                <div class="repo-meta">
                  <span>{repo.language ?? '—'}</span>
                  <span>★ {repo.stars}</span>
                  <span>⑂ {repo.forks}</span>
                </div>
              </li>
            )}
          </For>
        </ul>
      </Show>
    </div>
  );
}
