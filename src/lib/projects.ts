import type { StaticImageData } from 'next/image'

import imgMadPartyGames from '../../public/projects/madpartygames.webp'
import imgTrainWithLyon from '../../public/projects/trainwithlyon.webp'
import imgKristinaFourer from '../../public/projects/kristinafourer.webp'
import imgPortfolio from '../../public/projects/shellyfourer.webp'
// import imgCrossSellPms from '../../public/cross-sell-pms.png'
// import imgPacman from '../../public/pacman.png'
// import imgMusicPlayer from '../../public/music-player.png'
// import imgShellsmate from '../../public/shellsmate.png'
// import imgTaxManager from '../../public/tax-manager.png'

export type ProjectCategory = 'designed+built' | 'e-commerce' | 'the-lab'

export type Project = {
  id: string
  title: string
  subtitle: string
  role: string
  stack: string[]
  category: ProjectCategory
  filepath: string
  url: string
  href?: string
  image?: StaticImageData
  version: string
  status: 'live' | 'wip'
}

export const projects: Project[] = [
  // featured
  {
    id: 'madpartygames',
    title: 'madpartygames.com',
    subtitle: 'Shopify store for drinking, weed, erotic and family party games',
    role: 'shopify development',
    stack: ['Shopify', 'Liquid', 'JavaScript', 'CSS'],
    category: 'e-commerce',
    filepath: '~/projects/e-commerce/madpartygames.liquid',
    url: 'madpartygames.com',
    href: 'https://madpartygames.com',
    image: imgMadPartyGames,
    version: 'v1.0.0',
    status: 'live',
  },
  // designed+built
  {
    id: 'trainwithlyon',
    title: 'trainwithlyon.com',
    subtitle: 'elite corporate personal trainer in London',
    role: 'design + photoshoot + development — end to end',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Resend', 'Instagram API'],
    category: 'designed+built',
    filepath: '~/projects/designed+built/trainwithlyon.tsx',
    url: 'trainwithlyon.com',
    href: 'https://trainwithlyon.com',
    image: imgTrainWithLyon,
    version: 'v1.0.0',
    status: 'live',
  },
  {
    id: 'kristina-fourer',
    title: 'kristinafourer.com',
    subtitle: 'a personal blog with a voice of its own',
    role: 'design + development — end to end',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Resend'],
    category: 'designed+built',
    filepath: '~/projects/designed+built/kristina-fourer.tsx',
    url: 'kristinafourer.com',
    href: 'https://kristinafourer.com',
    image: imgKristinaFourer,
    version: 'v1.0.0',
    status: 'live',
  },
  {
    id: 'portfolio',
    title: 'shellyfourer.com',
    subtitle: 'this portfolio — every pixel intentional',
    role: 'design + development — end to end',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Framer Motion'],
    category: 'designed+built',
    filepath: '~/projects/designed+built/portfolio.tsx',
    url: 'shellyfourer.com',
    image: imgPortfolio,
    version: 'v2.0.0',
    status: 'live',
  },
  {
    id: 'cross-sell-pms',
    title: 'cross-sell pms',
    subtitle: 'product management system with cross-sell automation',
    role: 'design + development — end to end',
    stack: ['Next.js', 'TypeScript', 'Spring Boot', 'Java 21', 'MySQL', 'Docker', 'JUnit 5'],
    category: 'designed+built',
    filepath: '~/projects/designed+built/cross-sell-pms.tsx',
    url: 'github.com/shellyfourer/cross-sell-pms',
    href: 'https://github.com/shellyfourer/cross-sell-pms',
    // image: imgCrossSellPms,
    version: 'v2.0.0-wip',
    status: 'wip',
  },
  {
    id: 'tax-manager',
    title: 'freelance tax manager',
    subtitle: 'income and tax manager for Lithuanian freelancers — multi-country planned',
    role: 'design + development — end to end',
    stack: [
      'Next.js',
      'TypeScript',
      'Spring Boot',
      'Java 21',
      'PostgreSQL',
      'Google OAuth 2.0',
      'Docker',
      'GitLab CI',
    ],
    category: 'designed+built',
    filepath: '~/projects/designed+built/tax-manager.tsx',
    url: 'github.com/shellyfourer/Freelance-Work-Tax-Manager',
    href: 'https://github.com/shellyfourer/Freelance-Work-Tax-Manager',
    // image: imgTaxManager,
    version: 'v2.0.0-wip',
    status: 'wip',
  },

  // e-commerce
  {
    id: 'roket',
    title: 'roket agency client work',
    subtitle: 'Shopify, WordPress, and custom web builds for agency clients — details under NDA',
    role: 'web development @ roket.lt',
    stack: ['Shopify', 'Liquid', 'WordPress', 'PHP', 'Next.js', 'TypeScript'],
    category: 'e-commerce',
    filepath: '~/projects/e-commerce/roket.nda',
    url: 'roket.lt',
    href: 'https://roket.lt',
    version: 'v1.0.0',
    status: 'live',
  },

  // the-lab
  {
    id: 'pacman-clone',
    title: 'pacman clone',
    subtitle: 'multi-map arcade classic — ghost AI, achievements, store, leaderboard, bonus fruits',
    role: 'solo project — improving',
    stack: ['C++', 'SFML', 'CMake'],
    category: 'the-lab',
    filepath: '~/projects/the-lab/pacman.cpp',
    url: 'github.com/pratybos/project-shellyfourer',
    href: 'https://github.com/pratybos/project-shellyfourer',
    // image: imgPacman,
    version: 'v2.0.0',
    status: 'wip',
  },
  {
    id: 'music-player',
    title: 'music player',
    subtitle:
      'desktop audio player — shuffle, repeat, metadata, abstract backend for future API streaming',
    role: 'solo project — improving',
    stack: ['C++', 'SFML', 'CMake'],
    category: 'the-lab',
    filepath: '~/projects/the-lab/player.cpp',
    url: 'github.com/shellyfourer/music-player',
    href: 'https://github.com/shellyfourer/music-player',
    // image: imgMusicPlayer,
    version: 'v2.0.0',
    status: 'wip',
  },
  {
    id: 'shellsmate',
    title: 'shellsmate',
    subtitle: 'desktop companion — early stages',
    role: 'solo project',
    stack: ['C++', 'SFML', 'CMake'],
    category: 'the-lab',
    filepath: '~/projects/the-lab/shellsmate.cpp',
    url: '~/projects/shellsmate',
    // image: imgShellsmate,
    version: 'v0.1',
    status: 'wip',
  },
]
