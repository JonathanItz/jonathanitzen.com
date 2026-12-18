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

export interface SkillGroup {
  label: string
  items: string[]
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
    'I\'ve worked on the web since 2017. I\'m currently at CaskX, building caskx.com and Barrel Pick, two platforms for owning barrels of whiskey. Before that I was a software engineer at Kreg Tool Company and the web developer at Happy Medium, working on sites for Kreg Tool, Kreg Academy and The Art of Education University.',
    'I like owning a project end to end, from the first sketch through to deployment, along with the less glamorous work in between: checkout flows, integrations and the middleware that ties systems together.'
  ],

  facts: [
    { label: 'On the web since', value: '2017' },
    { label: 'Works with', value: 'PHP, Laravel, NodeJS, React, Vue' },
    { label: 'Away from the desk', value: 'Ski, rock climb, play video games, travel, watch movies, drink good wine, hang with friends/family' }
  ],

  /** Shown under the About text. Delete the array contents to hide it. */
  skills: [
    {
      label: 'Front end',
      items: ['JavaScript', 'TypeScript', 'React', 'NextJS', 'Vue', 'Redux', 'AlpineJS', 'jQuery', 'HTML', 'CSS', 'SCSS', 'TailwindCSS', 'Bootstrap', 'Blade', 'Livewire', 'Twig']
    },
    {
      label: 'Back end',
      items: ['PHP', 'Laravel', 'Symfony', 'NodeJS', 'Express', 'C#', 'MySQL', 'MongoDB', 'Redis', 'REST APIs', 'WordPress', 'Drupal', 'Pimcore', 'Salesforce Commerce Cloud']
    },
    {
      label: 'Tools & platforms',
      items: ['AWS', 'DigitalOcean', 'Cloudflare', 'Linux', 'Apache', 'Forge', 'Ploi', 'ServerPilot', 'Git', 'GitHub', 'Bitbucket', 'Jira', 'Figma', 'Photoshop', 'Illustrator', 'SEO']
    }
  ] as SkillGroup[],

  /** Delete the array contents to hide the Work section. */
  projects: [
    {
      title: 'Barrel Pick',
      description: 'A platform for buying and owning full barrels of bourbon from partner distilleries. Owners pick a barrel, sample it as it ages, and decide when to bottle it.',
      tags: ['NextJS'],
      href: 'https://barrelpick.com'
    },
    {
      title: 'CaskX',
      description: 'A platform for investing in barrels of bourbon, Scotch and American whiskey from distilleries in the US and Scotland, with an online portal for owners.',
      tags: ['WordPress'],
      href: 'https://caskx.com'
    },
    {
      title: 'Cask Exchange',
      description: 'An online exchange where licensed distilleries, wholesalers and brands buy and sell barrels of bourbon and casks of Scotch. Sellers list at an ask, buyers bid, and matched trades settle through escrow. I led the project from scoping through launch, shaping the roadmap and requirements, coordinating design and engineering, and keeping stakeholders aligned on priorities and timelines.',
      tags: ['Product leadership', 'Project management'],
      href: 'https://platform.caskexchange.com'
    },
    {
      title: 'BarkPass',
      description: 'Mobile-first software for pet licensing and dog park management, used by cities, counties and private dog parks. Working directly with the founder, I planned, designed and built new features.',
      tags: ['Laravel', 'Livewire'],
      href: 'https://barkpass.com'
    },
    {
      title: 'Kreg Tool',
      description: 'The leading DIY woodworking company. On kregtool.com I added Google Pay, Apple Pay and Affirm to checkout, built a rewards program, and reworked the cart, checkout and product pages. Behind the scenes I wrote the APIs and middleware connecting our PHP, Salesforce Commerce Cloud and NodeJS systems, and built a product information management system used across the company.',
      tags: ['Salesforce Commerce Cloud', 'NodeJS', 'React', 'Laravel / PHP', 'TailwindCSS', 'AlpineJS'],
      href: 'https://kregtool.com'
    },
    {
      title: 'Kreg Academy',
      description: 'An online learning platform for DIY woodworkers, with on-demand video behind a paywall tied to kregtool.com accounts. I led development end to end, from concept and design to deployment, pairing a React front end with Laravel and designing the database behind it.',
      tags: ['NextJS', 'Laravel', 'WordPress', 'TailwindCSS', 'Salesforce Commerce Cloud'],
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
      description: 'An online art university, home to a master\'s in art, the PRO skills-learning platform and FLEX. I helped develop and maintain the site, and built a custom LMS plugin from scratch that connects it to Brightspace.',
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
