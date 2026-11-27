import { getCollection } from 'astro:content';

/** Published works: pinned ones first, then newest first. */
export async function getWorks() {
  const works = await getCollection('works', ({ data }) => import.meta.env.DEV || !data.draft);
  return works.sort(
    (a, b) => Number(b.data.pinned) - Number(a.data.pinned) || b.data.date.getTime() - a.data.date.getTime(),
  );
}
