export interface WorkListItem {
  name: string
  meta?: string
  description?: string
  image?: string
  imageAlt?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items: WorkListItem[]
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  visitLabel: string
  detailPlaceholder: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: WorksLang = {
  title: 'Projects',
  closeLabel: 'Close',
  openLabel: 'Open project',
  hint: 'Keep scrolling',
  visitLabel: 'Visit project',
  detailPlaceholder: 'More information about this project will be added later.',
  countLabel: (n) => `${n} projects`,
  sections: [
    {
      id: 'projects',
      no: '01',
      title: 'My projects',
      tagline: 'AI · Safe browsing',
      items: [
        {
          name: 'NextMealAI',
          meta: 'AI-driven meal planner',
          slug: 'nextmealai',
          image: './works/nextmealai-logo.png',
          imageAlt: 'NextMealAI logo',
          link: 'https://nextmealai.com',
          tags: ['Personalized weekly menus', 'Recipes', 'Nutritional values', 'Shopping lists'],
          description:
            'An AI-driven meal planner with personalized weekly menus, recipes, nutritional values, and shopping lists. Supports translations and metric and imperial measurement units. The AI models for meal recommendations are trained and optimized using user preferences and ratings.',
        },
        {
          name: 'Bobbel',
          meta: 'Safe browser for children aged 3 to 12',
          slug: 'bobbel',
          image: './works/bobbel-logo.svg',
          imageAlt: 'Bobbel logo',
          link: 'https://bobbol.nextmealai.com',
          tags: ['Mini 3-5', 'Kids 6-9', 'Junior 10-12', 'Parent panel', 'Classroom mode'],
          description:
            'A safe browser for children aged 3 to 12, for schools in West Flanders. Includes Mini (3-5), Kids (6-9), and Junior (10-12), a parent panel, and a classroom mode. No ads, no tracking, and no data about children; only approved websites.',
        },
      ],
    },
  ],
}

export const SECTION_COVERS: Record<string, string> = {}
