/**
 * Everything the site says about you lives in this file.
 * Edit the text here and the page updates — no need to touch the templates.
 */

export interface Project {
  title: string
  description: string
  year?: string
  tags?: string[]
  /** Leave out to show the project without a link. */
  href?: string
}

export interface SiteLink {
  label: string
  href: string
}

export interface ContactLink extends SiteLink {
  /** Any icon from https://icones.js.org (lucide or simple-icons sets are installed). */
  icon: string
}

export const profile = {
  name: 'Jonathan Itzen',
  firstName: 'Jon',

  /** Small line above the headline. */
  eyebrow: 'Software engineer',

  /** One or two sentences under the headline. */
  tagline: 'I\'ve been building for the web since 2017, mostly with NodeJS, JavaScript, PHP, Laravel, React and VueJS.',

  photo: {
    src: '/jonathan.jpg',
    width: 1600,
    height: 1200,
    alt: 'Jon smiling in a green beanie and glasses, standing on a clifftop above the sea',
    caption: 'Cliffs of Moher, Ireland',
    /** Shown next to the caption. Delete the line to hide it. */
    coordinates: '52.97° N, 9.43° W'
  },

  about: [
    'I\'ve worked on the web since 2017, as the web developer at Happy Medium and as a software engineer at Kreg Tool Company. Along the way I\'ve built or worked on sites for Kreg Tool, Kreg Academy and The Art of Education University.',
    'Outside of work I like rock climbing, skiing, video games, reading, good beer and time with friends.'
  ],

  facts: [
    { label: 'On the web since', value: '2017' },
    { label: 'Works with', value: 'Node, Laravel, React, Vue' },
    { label: 'Away from the desk', value: 'Ski, travel, watch movies, hang with friends/family' }
  ],

  /** Delete the array contents to hide the Work section. */
  projects: [
    {
      title: 'CaskX',
      description: 'A platform for investing in barrels of bourbon, Scotch and American whiskey from distilleries in the US and Scotland, with an online portal for owners.',
      tags: ['WordPress'],
      href: 'https://caskx.com'
    },
    {
      title: 'Barrel Pick',
      description: 'A platform for buying and owning full barrels of bourbon from partner distilleries. Owners pick a barrel, sample it as it ages, and decide when to bottle it.',
      tags: ['NextJS'],
      href: 'https://barrelpick.com'
    },
    {
      title: 'Kreg Tool',
      description: 'The leading DIY woodworking company. I helped develop and maintain the site, improving the cart, checkout, product, category and listing pages, and built middleware connecting internal apps and services.',
      tags: ['Salesforce Commerce Cloud', 'NodeJS', 'Laravel / PHP', 'TailwindCSS', 'AlpineJS'],
      href: 'https://kregtool.com'
    },
    {
      title: 'Kreg Academy',
      description: 'An online learning platform for DIY woodworkers, with on-demand video behind a paywall tied to kregtool.com accounts. I helped lead development end to end, from concept and design to deployment.',
      tags: ['NextJS', 'WordPress', 'TailwindCSS', 'Salesforce Commerce Cloud'],
      href: 'https://www.kregtool.com/academy'
    },
    {
      title: 'Kreg Tool Learn',
      description: 'A resource for DIY woodworkers.',
      tags: ['PHP', 'TailwindCSS', 'AlpineJS'],
      href: 'https://learn.kregtool.com'
    },
    {
      title: 'The Art of Education University',
      description: 'An online art university, home to a master\'s in art, the PRO skills-learning platform and FLEX. I helped develop and maintain the site.',
      tags: ['WordPress', 'SCSS'],
      href: 'https://theartofeducation.edu/'
    }
  ] as Project[],

  /** Shown as a compact list under the projects. Delete the array contents to hide it. */
  otherSites: [
    { label: 'Cutty\'s Okoboji', href: 'https://cuttysofokoboji.org' },
    { label: 'Iowa Finance', href: 'https://iowafinance.com' },
    { label: 'Happy Medium', href: 'https://itsahappymedium.com' },
    { label: 'Josephs Jewelers', href: 'https://josephsjewelers.com' },
    { label: 'Iowa Ortho', href: 'https://iowaortho.com' },
    { label: 'Manatts', href: 'https://manatts.com' }
  ] as SiteLink[],

  contact: {
    heading: 'Say hello.',
    text: 'Have a project in mind, or just want to compare notes? I\'d be glad to hear from you.'
  },

  /** The first link is the highlighted button. */
  links: [
    { label: 'hello@jonathanitzen.com', href: 'mailto:hello@jonathanitzen.com', icon: 'i-lucide-mail' },
    { label: 'GitHub', href: 'https://github.com/JonathanItz', icon: 'i-simple-icons-github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jonathan-itzen/', icon: 'i-simple-icons-linkedin' }
  ] as ContactLink[]
}
