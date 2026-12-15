import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

// An empty blog is a normal state for this site, but `getCollection` logs
// "The collection does not exist or is empty" whenever it has nothing to read.
// Check the folder first so an empty collection stays quiet.
// Keep this pattern in step with `base` in src/content.config.ts.
const entryModules = import.meta.glob('/src/content/blog/**/*.md');

/** Published entries, newest first. Drafts never reach the build. */
export async function getPosts(): Promise<Post[]> {
  if (Object.keys(entryModules).length === 0) return [];
  const posts: Post[] = await getCollection('blog', ({ data }: Post) => !data.draft);
  return posts.sort((a: Post, b: Post) => b.data.date.getTime() - a.data.date.getTime());
}

const dateFormat = new Intl.DateTimeFormat('en', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

/** Frontmatter dates are calendar days; format them in UTC so they do not shift. */
export function formatDate(date: Date): string {
  return dateFormat.format(date);
}
