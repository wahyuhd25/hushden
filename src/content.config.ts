import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Portfolio works ("the house picks").
 * One Markdown file per project in src/content/works/. Image paths in the frontmatter are
 * relative to the Markdown file; Astro validates they exist and optimises them at build time
 * (jpg, png, webp, avif, gif, svg, tiff are accepted).
 */
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.string(),
      /** When it was done (YYYY-MM-DD): the menu lists works newest first and shows its year. */
      date: z.coerce.date(),
      client: z.string().optional(),
      summary: z.string(),
      cover: image(),
      coverAlt: z.string(),
      gallery: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
            /** `full` spans the whole row, `half` sits side by side with the next half item. */
            size: z.enum(['full', 'half']).default('full'),
          }),
        )
        .default([]),
      /** Listed first on the menu, whatever its date. */
      pinned: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { works };
