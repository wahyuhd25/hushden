import { getCollection } from 'astro:content';

/** Published works, newest first. */
export async function getWorks() {
  const works = await getCollection('works', ({ data }) => import.meta.env.DEV || !data.draft);
  return works.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
