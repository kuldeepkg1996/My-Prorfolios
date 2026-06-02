import type { Service } from '../types';

export const services: Service[] = [
  {
    id: '1',
    title: 'React Native App Development',
    description: 'Build high-performance, cross-platform mobile apps for iOS and Android with a single codebase.',
    icon: '📱',
    color: 'from-blue-500 to-cyan-500',
    features: [
      'Cross-platform iOS & Android apps',
      'App Store & Play Store deployment',
      'Native device features integration',
      'Smooth 60fps animations',
      'Offline-first architecture',
      'Push notifications & deep linking',
    ],
  },
  {
    id: '2',
    title: 'Frontend Web Development',
    description: 'Create blazing-fast, SEO-optimized web applications using React and Next.js.',
    icon: '🌐',
    color: 'from-violet-500 to-purple-500',
    features: [
      'React.js & Next.js applications',
      'Server-side rendering (SSR/SSG)',
      'Performance optimization',
      'Responsive & accessible design',
      'TypeScript implementation',
      'Core Web Vitals optimization',
    ],
  },
  {
    id: '3',
    title: 'UI/UX Implementation',
    description: 'Transform Figma/Adobe XD designs into pixel-perfect, interactive interfaces.',
    icon: '🎨',
    color: 'from-rose-500 to-pink-500',
    features: [
      'Pixel-perfect design implementation',
      'Framer Motion animations',
      'Component library development',
      'Dark/light mode support',
      'Micro-interactions & effects',
      'Accessibility (WCAG 2.1) compliance',
    ],
  },
  {
    id: '4',
    title: 'API Integration & Backend',
    description: 'Integrate REST/GraphQL APIs and build scalable Node.js backend services.',
    icon: '⚙️',
    color: 'from-emerald-500 to-teal-500',
    features: [
      'REST & GraphQL API integration',
      'Node.js & Express backend',
      'MongoDB database design',
      'Firebase & Supabase integration',
      'Authentication & authorization',
      'Real-time with WebSockets',
    ],
  },
];
