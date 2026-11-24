/**
 * What the keeper's file says (the "Wanna hear some rumour?" page, /about).
 * Everything in [brackets] is a placeholder from the design: replace it with your own details.
 *
 * The left page (personnel file) has fixed rows: 5 fields and 4 rumours fit it. The CV is a
 * stack of sheets, each with its own index tab; a sheet's entries flow down the page (three
 * entries with up to two points each fit above the sheet's footer).
 */

export const PERSONNEL = {
  /** On the folder's tab (inside and outside). */
  fileLabel: 'FILE 03 · THE WORKER',
  number: 'NO. 03-117',
  fields: [
    { label: 'CODENAME', value: 'The Worker' },
    { label: 'DISCIPLINE', value: 'Brand & digital design' },
    { label: 'BASED IN', value: '[City], [Country]' },
    { label: 'ACTIVE SINCE', value: '2018' },
  ],
  /** Last field: shown with the red status dot. */
  status: { label: 'STATUS', value: 'Taking commissions' },
  rumours: [
    'Kerned an entire bar menu by hand. Twice.',
    'Has never shipped a logo without a grid underneath it.',
    'Answers a brief faster than the keeper pours.',
    'Was once a regular here. Nobody remembers which seat.',
  ],
};

export interface CvEntry {
  title: string;
  /** Right-hand column: years, or a level. */
  when: string;
  meta: string;
  points: string[];
}

export interface CvSheet {
  /** Index tab label (also the section heading). */
  tab: string;
  intro: { heading: string; text: string };
  entries: CvEntry[];
}

export const CV = {
  role: 'Brand & digital designer',
  contact: '[CITY] · [EMAIL@DOMAIN.COM] · [PORTFOLIO.URL]',
  sheets: [
    {
      tab: 'Experience',
      intro: {
        heading: 'Summary',
        text: 'Designer working across identity, web and print. Builds systems first, then makes them feel like somewhere. [Two lines about you, your focus and the kind of work you want more of.]',
      },
      entries: [
        {
          title: 'Senior Designer',
          when: '2023 — Now',
          meta: '[Studio name] · [City / Remote]',
          points: [
            'Led identity and web systems for [n] clients, from strategy to launch.',
            "Set up the studio's type and grid standards.",
          ],
        },
        {
          title: 'Visual Designer',
          when: '2020 — 2023',
          meta: '[Agency name] · [City]',
          points: [
            'Designed campaigns, packaging and editorial for [client types].',
            'Built UI kits used across [n] product launches.',
          ],
        },
        {
          title: 'Junior Designer',
          when: '2018 — 2020',
          meta: '[Studio name] · [City]',
          points: ['Production, layout and pre-press for print work.'],
        },
      ],
    },
    {
      tab: 'Projects',
      intro: {
        heading: 'Selected',
        text: '[One or two lines on the projects below: what they have in common, and what you were responsible for on each of them.]',
      },
      entries: [
        {
          title: '[Project name]',
          when: '[2025]',
          meta: '[Client] · [Identity, web]',
          points: ['[What you made, in one line.]', '[The result: a launch, a number, a reaction.]'],
        },
        {
          title: '[Project name]',
          when: '[2024]',
          meta: '[Client] · [Packaging, print]',
          points: ['[What you made, in one line.]', '[The result: a launch, a number, a reaction.]'],
        },
        {
          title: '[Project name]',
          when: '[2022]',
          meta: '[Client] · [Product UI]',
          points: ['[What you made, in one line.]'],
        },
      ],
    },
    {
      tab: 'Skills',
      intro: {
        heading: 'Toolkit',
        text: '[One or two lines on how you work: the process you bring to a brief, and the tools you reach for first.]',
      },
      entries: [
        {
          title: 'Identity & type',
          when: 'Core',
          meta: 'Logo systems · Typography · Guidelines',
          points: ['[Tools: Figma, Illustrator, Glyphs]', '[A line on what you are known for here.]'],
        },
        {
          title: 'Web & product',
          when: 'Core',
          meta: 'UI design · Design systems · Prototyping',
          points: ['[Tools: Figma, Framer, HTML & CSS]', '[A line on what you are known for here.]'],
        },
        {
          title: 'Print & editorial',
          when: 'Also',
          meta: 'Layout · Packaging · Pre-press',
          points: ['[Tools: InDesign, Photoshop]'],
        },
      ],
    },
  ] satisfies CvSheet[],
};
