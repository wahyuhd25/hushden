import { getCollection } from 'astro:content';

/** Published works, sorted by `order`, then newest year first. */
export async function getWorks() {
  const works = await getCollection('works', ({ data }) => import.meta.env.DEV || !data.draft);
  return works.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}
