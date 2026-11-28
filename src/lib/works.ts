import { getCollection, type CollectionEntry } from 'astro:content';

/** Published works: pinned ones first, then newest first. */
export async function getWorks() {
  const works = await getCollection('works', ({ data }) => import.meta.env.DEV || !data.draft);
  return works.sort(
    (a, b) => Number(b.data.pinned) - Number(a.data.pinned) || b.data.date.getTime() - a.data.date.getTime(),
  );
}

/** A work's pictures: its cover, then its gallery. */
export const pictures = (work: CollectionEntry<'works'>) => [
  { src: work.data.cover, alt: work.data.coverAlt, caption: 'Cover' },
  ...work.data.gallery.map((g) => ({ src: g.src, alt: g.alt, caption: g.caption ?? g.alt })),
];
