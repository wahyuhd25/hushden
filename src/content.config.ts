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
      year: z.number().int(),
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
      /** Lower numbers are listed first. */
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

export const collections = { works };
