export type Project = {
  name: string
  repo: string
  description: string
  url: string
  homepage?: string
  language: string
  languages: string[]
  stars: number
  forks: number
  fork: boolean
  updated: string
}

export const profile = {
  name: 'ivo',
  handle: 'ivomink',
  bio: 'i like opeth',
  company: '@YmirNetwork',
  location: 'Israel',
  avatar: '/avatar.png',
  url: 'https://github.com/ivomink',
  repos: 16,
  followers: 3,
  following: 17,
  readmeRepo: 'ivomink/ivomink',
  readmeUrl: 'https://github.com/ivomink/ivomink',
  readme: {
    heading: 'Hi there',
    intro: [
      'Feel free to DM me on matters on my Discord, either @ivomink.',
    ],
    links: [
      { label: 'steam', value: 'steamcommunity.com/id/ivomink', href: 'https://steamcommunity.com/id/ivomink' },
      { label: 'telegram', value: 't.me/ivomink', href: 'https://t.me/ivomink/' },
      { label: 'matrix', value: 'ivomink:matrix.org', href: 'https://matrix.to/#/@ivomink:matrix.org' },
      { label: 'discord', value: '@ivomink', href: undefined },
    ],
    setup: [
      'Gentoo Linux on my Thinkpad x250',
      'Arch Linux on my gaming main rig',
      'Fedora Linux on my main HP laptop',
    ],
  },
}

export const projects: Project[] = [
  {
    name: 'clover-14',
    repo: 'ivomink/clover-14',
    description:
      'A fork of the game Space Station 14, with the main focus on Character Customization, Immersive RP and a laid-back environment.',
    url: 'https://github.com/ivomink/clover-14',
    language: 'C#',
    languages: ['C#', 'Fluent', 'Python', 'Lua'],
    stars: 5,
    forks: 6,
    fork: false,
    updated: '2026-04-27',
  },
  {
    name: 'oda',
    repo: 'ivomink/oda',
    description:
      'OpenDA (Open Desktop Assistant) — Your personal Mascot Desktop Pet and Helper!',
    url: 'https://github.com/ivomink/oda',
    language: 'C#',
    languages: ['C#'],
    stars: 0,
    forks: 0,
    fork: false,
    updated: '2026-04-12',
  },
  {
    name: 'install-zerene',
    repo: 'ivomink/install-zerene',
    description:
      'Shell tooling for installing Zerene — an automated install/setup script fork.',
    url: 'https://github.com/ivomink/install-zerene',
    language: 'Shell',
    languages: ['Shell'],
    stars: 0,
    forks: 0,
    fork: true,
    updated: '2026-04-28',
  },
  {
    name: 'Itzushi-project',
    repo: 'ivomink/Itzushi-project',
    description:
      'A fork of delta-v: horror survival set in 1980s Japan, inspired by Japanese folklore and RPGmaker-esque horror like Corpse Party.',
    url: 'https://github.com/ivomink/Itzushi-project',
    homepage: 'https://deltav.gay',
    language: 'C#',
    languages: ['C#', 'Fluent', 'Python'],
    stars: 0,
    forks: 0,
    fork: true,
    updated: '2026-05-18',
  },
  {
    name: 'ivomink',
    repo: 'ivomink/ivomink',
    description: 'My own personal page repo — profile README and config.',
    url: 'https://github.com/ivomink/ivomink',
    language: 'Markdown',
    languages: ['Markdown'],
    stars: 1,
    forks: 0,
    fork: false,
    updated: '2026-06-05',
  },
]
