import type { StaticImageData } from 'next/image'

import imgMadPartyGames from '../../public/projects/madpartygames.webp'
import imgTrainWithLyon from '../../public/projects/trainwithlyon.webp'
import imgKristinaFourer from '../../public/projects/kristinafourer.webp'
import imgPortfolio from '../../public/projects/shellyfourer.webp'
// import imgCrossSellPms from '../../public/cross-sell-pms.png'
// import imgPacman from '../../public/pacman.png'
// import imgMusicPlayer from '../../public/music-player.png'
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
    subtitle: 'custom-built Shopify store for board games, based in the Netherlands',
    role: 'shopify theme development',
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
    subtitle: 'website for an elite personal trainer in London',
    role: 'design, photoshoot and development, end to end',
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
    subtitle: 'personal blog with a voice of its own',
    role: 'design and development, end to end',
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
    subtitle: 'this portfolio, every pixel intentional',
    role: 'design and development, end to end',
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
    subtitle: 'product management with cross-sell automation',
    role: 'design and development, end to end',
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
    subtitle: 'tax tracking for Lithuanian freelancers',
    role: 'design and development, end to end',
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
    subtitle: 'agency client work, details under NDA',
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
    id: 'distributed-mandelbrot',
    title: 'distributed mandelbrot',
    subtitle: 'Mandelbrot rendering split across multiple machines',
    role: 'research project, in progress',
    stack: ['TypeScript', 'Python', 'FastAPI', 'GitHub Actions'],
    category: 'the-lab',
    filepath: '~/projects/the-lab/coordinator.py',
    url: 'github.com/shellyfourer/mendelbrot-distributed-computing',
    href: 'https://github.com/shellyfourer/mendelbrot-distributed-computing',
    version: 'v0.1',
    status: 'wip',
  },
  {
    id: 'security-detection-dashboard',
    title: 'security detection dashboard',
    subtitle: 'detecting command injection in application logs',
    role: 'research project, in progress',
    stack: ['C++', 'CMake'],
    category: 'the-lab',
    filepath: '~/projects/the-lab/detector.cpp',
    url: 'github.com/shellyfourer/security-detection-dashboard',
    href: 'https://github.com/shellyfourer/security-detection-dashboard',
    version: 'v0.1',
    status: 'wip',
  },
  {
    id: 'atelier',
    title: 'atelier',
    subtitle: 'Claude skill that turns a brief into a full design system',
    role: 'solo project',
    stack: ['Claude Skills', 'Figma', 'HTML', 'CSS'],
    category: 'the-lab',
    filepath: '~/projects/the-lab/atelier.md',
    url: 'github.com/shellyfourer/atelier',
    href: 'https://github.com/shellyfourer/atelier',
    version: 'v1.0.0',
    status: 'live',
  },
  {
    id: 'pacman-clone',
    title: 'pacman clone',
    subtitle: 'multi-map arcade game with ghost AI and achievements',
    role: 'solo project, actively improving',
    stack: ['C++', 'SFML', 'CMake'],
    category: 'the-lab',
    filepath: '~/projects/the-lab/pacman.cpp',
    url: 'github.com/shellyfourer/pacman-clone',
    href: 'https://github.com/shellyfourer/pacman-clone',
    // image: imgPacman,
    version: 'v2.0.0',
    status: 'wip',
  },
  {
    id: 'music-player',
    title: 'music player',
    subtitle: 'desktop audio player with shuffle, repeat and metadata',
    role: 'solo project, actively improving',
    stack: ['C++', 'SFML', 'CMake'],
    category: 'the-lab',
    filepath: '~/projects/the-lab/player.cpp',
    url: 'github.com/shellyfourer/music-player',
    href: 'https://github.com/shellyfourer/music-player',
    // image: imgMusicPlayer,
    version: 'v2.0.0',
    status: 'wip',
  },
]
