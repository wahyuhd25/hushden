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
    { label: 'BASED IN', value: 'Makassar, Indonesia' },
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
  contact: 'Makassar, Indonesia · [EMAIL@DOMAIN.COM] · [PORTFOLIO.URL]',
  sheets: [
    {
      tab: 'Experience',
      intro: {
        heading: 'Summary',
        text: 'Designer working across print, social media, identity and front-end web, from student-association feeds to company sites.',
      },
      entries: [
        {
          title: 'Front-end Developer Intern',
          when: '2026',
          meta: 'PT. Hartindo Surya Medika · Makassar',
          points: ['Built the front end of the company site in Next.js.'],
        },
        {
          title: 'Graphic Designer',
          when: '2023 — 2025',
          meta: 'OKIF · Hasanuddin University',
          points: [
            'One visual system for a year of Instagram posts.',
            'Nine weekly menus for a food sale funding MMIF VIII.',
          ],
        },
        {
          title: 'Graphic Designer',
          when: '2023 — 2024',
          meta: 'Coder Institute, HMIF FT-UH · Hasanuddin University',
          points: [
            'Event kit for the Exploring Tech Trends seminar.',
            'Social feed promoting bootcamps, educational seminars and more.',
          ],
        },
        {
          title: 'Graphic Design Intern',
          when: '2022',
          meta: 'Harian Ujungpandang Ekspres · Daily newspaper',
          points: ["The paper's 22nd-anniversary mark, its twibbon and profile cover."],
        },
      ],
    },
    {
      tab: 'Projects',
      intro: {
        heading: 'Selected',
        text: 'Four picks, from a company site to a seminar kit. The rest are on the menu.',
      },
      entries: [
        {
          title: 'Hartindo Surya Medika Website',
          when: '2026',
          meta: 'Internship · Front-end web',
          points: ['Landing page, product catalogue and a contact form.'],
        },
        {
          title: 'Edelweiss Portfolio Website',
          when: '2026',
          meta: 'Personal · Web design',
          points: ['A Swiss-style portfolio site for a marketing and content designer.'],
        },
        {
          title: 'OKIF Social Feed',
          when: '2025',
          meta: 'OKIF · Social media',
          points: ['Holidays, scholarships, research news and a sports day on one blue layout.'],
        },
        {
          title: 'Exploring Tech Trends Seminar',
          when: '2023',
          meta: 'Coder Institute · Event kit',
          points: ['Documentation posts, participant certificates and fundraising posters.'],
        },
      ],
    },
    {
      tab: 'Skills',
      intro: {
        heading: 'Toolkit',
        text: 'Graphic design for print and social media, carried into front-end code.',
      },
      entries: [
        {
          title: 'Front-end web',
          when: 'Core',
          meta: 'Figma · Next.js · React · Astro · HTML & CSS',
          points: ['A company catalogue site in Next.js, and this site in Astro.'],
        },
        {
          title: 'Social media & print',
          when: 'Core',
          meta: 'Feeds · Posters · Menus · Certificates',
          points: ['A year of OKIF posts, the Coder Institute feed and a seminar kit.'],
        },
        {
          title: 'Identity & GFX',
          when: 'Also',
          meta: 'Logo marks · Stationery · Key art · Thumbnails',
          points: ['The UPEKS anniversary mark, the Historia identity and game thumbnails.'],
        },
      ],
    },
  ] satisfies CvSheet[],
};
