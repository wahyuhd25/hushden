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
    { label: 'DISCIPLINE', value: 'Graphic & web design' },
    { label: 'BASED IN', value: 'Makassar, Indonesia [cek]' },
    { label: 'ACTIVE SINCE', value: '2021' },
  ],
  /** Last field: shown with the red status dot. */
  status: { label: 'STATUS', value: 'Taking commissions' },
  // Each one comes from a work on the menu (schedule wallpapers, the food sale, OKIF).
  rumours: [
    'Turns every class schedule into a wallpaper.',
    'Made nine food-sale menus in nine weeks.',
    'Kept one blue layout for a whole year of posts.',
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
  role: 'Graphic & web designer',
  contact: '[CITY] · [EMAIL@DOMAIN.COM] · [PORTFOLIO.URL]',
  sheets: [
    {
      tab: 'Experience',
      intro: {
        heading: 'Summary',
        text: 'Designer working across print, social media, identity and front-end web, from student-association feeds to company sites.',
      },
      entries: [
        {
          title: 'Hartindo Surya Medika',
          when: '2026',
          meta: 'Front-end internship · Makassar',
          points: ['Built the front end of the company site and its product catalogue.'],
        },
        {
          title: 'OKIF',
          when: '2023 — 2025',
          meta: 'Informatics student organisation · Hasanuddin University',
          points: [
            'One visual system for a year of Instagram posts.',
            'Nine weekly menus for a food sale funding MMIF VIII.',
          ],
        },
        {
          title: 'Coder Institute',
          when: '2023 — 2024',
          meta: 'HMIF FT-UH · Hasanuddin University',
          points: [
            'Event kit for the Exploring Tech Trends seminar.',
            'Social feed promoting bootcamps, educational seminars and more.',
          ],
        },
        {
          title: 'Harian Ujungpandang Ekspres',
          when: '2022',
          meta: 'Internship · Daily newspaper',
          points: ["The paper's 22nd-anniversary mark, its twibbon and profile cover."],
        },
      ],
    },
    {
      tab: 'Projects',
      intro: {
        heading: 'Selected',
        text: 'Three picks from the menu: a website, game art and a full identity. The rest are on the menu.',
      },
      entries: [
        {
          title: 'Edelweiss Portfolio Website',
          when: '2026',
          meta: 'Personal · Web design',
          points: ['A portfolio site for a marketing and content designer.', 'Swiss-style typography on a clean layout.'],
        },
        {
          title: 'Game GFX & YT Thumbnails',
          when: '2026',
          meta: 'Personal, fan work · GFX & thumbnails',
          points: ['Character key art and video thumbnails for gaming content.'],
        },
        {
          title: 'Historia Brand Identity',
          when: '2021',
          meta: 'Gamelab Indonesia [cek] · Brand identity',
          points: ['Logo, business card, proposal, slides and print in one system.'],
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
          title: 'Social media & print',
          when: 'Core',
          meta: 'Feeds · Posters · Event kits · Certificates',
          points: ['[Tools: e.g. Illustrator, Photoshop]'],
        },
        {
          title: 'Identity',
          when: 'Core',
          meta: 'Logo marks · Stationery · Proposals',
          points: ['[Tools: e.g. Illustrator, Figma]'],
        },
        {
          title: 'Web & GFX',
          when: 'Also',
          meta: 'Portfolio sites · Front-end · Key art · Thumbnails',
          points: ['[Tools: e.g. Figma, HTML & CSS, Astro]'],
        },
      ],
    },
  ] satisfies CvSheet[],
};
