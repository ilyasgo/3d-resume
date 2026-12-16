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

export const WORKS: Record<'nl' | 'en', WorksLang> = {
  nl: {
    title: 'Projecten',
    closeLabel: 'Sluiten',
    openLabel: 'Project openen',
    hint: 'Scroll verder',
    visitLabel: 'Bekijk project',
    detailPlaceholder: 'Meer informatie over dit project volgt.',
    countLabel: (n) => `${n} projecten`,
    sections: [
      {
        id: 'projects',
        no: '01',
        title: 'Mijn projecten',
        tagline: 'AI · Veilig browsen · 3D',
        items: [
          {
            name: 'NextMealAI',
            meta: 'AI-gedreven maaltijdplanner',
            slug: 'nextmealai',
            image: '/works/nextmealai-logo.png',
            imageAlt: 'Logo van NextMealAI',
            link: 'https://nextmealai.com',
            tags: ['Gepersonaliseerde weekmenu’s', 'Recepten', 'Voedingswaarden', 'Boodschappenlijsten'],
            description:
              'Een AI-gedreven maaltijdplanner met gepersonaliseerde weekmenu’s, recepten, voedingswaarden en boodschappenlijsten. Ondersteunt vertalingen en metrische en imperiale maateenheden. De AI-modellen voor maaltijdsuggesties worden getraind en geoptimaliseerd op basis van gebruikersvoorkeuren en beoordelingen.',
          },
          {
            name: 'Bobbel',
            meta: 'Veilige browser voor kinderen van 3 tot 12 jaar',
            slug: 'bobbel',
            image: '/works/bobbel-logo.svg',
            imageAlt: 'Bobbel-logo',
            link: 'https://bobbol.nextmealai.com',
            tags: ['Mini 3-5', 'Kids 6-9', 'Junior 10-12', 'Ouderpaneel', 'Klasmodus'],
            description:
              'Een veilige browser voor kinderen van 3 tot 12 jaar, bedoeld voor scholen in West-Vlaanderen. Met Mini (3-5), Kids (6-9) en Junior (10-12), een ouderpaneel en een klasmodus. Geen advertenties, geen tracking en geen gegevens over kinderen; alleen goedgekeurde websites.',
          },
          {
            name: '3D-portfolio',
            meta: 'Dit 3D-cv',
            slug: '3d-portfolio',
            description: 'Dit portfolio is mijn cv in 3D-vorm.',
          },
        ],
      },
    ],
  },
  en: {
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
        tagline: 'AI · Safe browsing · 3D',
        items: [
          {
            name: 'NextMealAI',
            meta: 'AI-driven meal planner',
            slug: 'nextmealai',
            image: '/works/nextmealai-logo.png',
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
            image: '/works/bobbel-logo.svg',
            imageAlt: 'Bobbel logo',
            link: 'https://bobbol.nextmealai.com',
            tags: ['Mini 3-5', 'Kids 6-9', 'Junior 10-12', 'Parent panel', 'Classroom mode'],
            description:
              'A safe browser for children aged 3 to 12, for schools in West Flanders. Includes Mini (3-5), Kids (6-9), and Junior (10-12), a parent panel, and a classroom mode. No ads, no tracking, and no data about children; only approved websites.',
          },
          {
            name: '3D Portfolio',
            meta: 'This 3D resume',
            slug: '3d-portfolio',
            description: 'This portfolio is my resume in 3D.',
          },
        ],
      },
    ],
  },
}

export const SECTION_COVERS: Record<string, string> = {}
