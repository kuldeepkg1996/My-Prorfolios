import type { Experience } from '../types';

export const experiences: Experience[] = [
  {
    id: '1',
    role: 'Senior React Native Developer',
    company: 'TechCorp Solutions',
    duration: 'Jan 2023 – Present',
    location: 'Remote',
    type: 'full-time',
    description: [
      'Led the development of 3 cross-platform mobile applications deployed to both App Store and Google Play',
      'Architected scalable React Native codebase with TypeScript, Redux Toolkit, and Context API',
      'Improved app performance by 40% through code splitting, lazy loading, and memory optimization',
      'Collaborated with UI/UX teams to implement pixel-perfect designs with smooth 60fps animations',
      'Integrated RESTful APIs, push notifications, deep linking, and payment gateways',
    ],
    achievements: [
      'Reduced crash rate from 2.1% to 0.3% across all mobile apps',
      'Achieved 4.8★ average rating on App Store for flagship product',
      'Mentored 3 junior developers on React Native best practices',
    ],
    technologies: ['React Native', 'TypeScript', 'Redux Toolkit', 'Firebase', 'REST APIs', 'Expo'],
  },
  {
    id: '2',
    role: 'Frontend Developer',
    company: 'DigitalMinds Agency',
    duration: 'Jun 2021 – Dec 2022',
    location: 'Hybrid',
    type: 'full-time',
    description: [
      'Built responsive web applications using React.js and Next.js for 15+ client projects',
      'Implemented server-side rendering (SSR) and static site generation (SSG) with Next.js',
      'Developed reusable component libraries using Tailwind CSS and Storybook',
      'Integrated third-party APIs including Stripe, Google Maps, and social auth providers',
      'Optimized Core Web Vitals scores achieving 95+ Lighthouse performance scores',
    ],
    achievements: [
      'Delivered all 15 projects on time with zero critical bugs at launch',
      'Increased team productivity by 30% through shared component library',
    ],
    technologies: ['React.js', 'Next.js', 'Tailwind CSS', 'Node.js', 'MongoDB', 'GraphQL'],
  },
  {
    id: '3',
    role: 'React Native Developer',
    company: 'StartupHub',
    duration: 'Jan 2021 – May 2021',
    location: 'Remote',
    type: 'contract',
    description: [
      'Developed the company\'s first mobile application from scratch using React Native',
      'Implemented offline-first architecture with local storage sync',
      'Set up CI/CD pipeline using GitHub Actions for automated testing and deployment',
    ],
    achievements: [
      'Launched MVP within 3 months, acquiring 5,000+ downloads in first week',
    ],
    technologies: ['React Native', 'JavaScript', 'AsyncStorage', 'GitHub Actions'],
  },
  {
    id: '4',
    role: 'Junior Web Developer',
    company: 'WebWorks Studio',
    duration: 'Jun 2020 – Dec 2020',
    location: 'On-site',
    type: 'internship',
    description: [
      'Assisted in developing responsive websites using React.js and vanilla JavaScript',
      'Collaborated with senior developers to implement new features and fix bugs',
      'Participated in code reviews and agile sprint ceremonies',
    ],
    technologies: ['React.js', 'JavaScript', 'CSS3', 'HTML5', 'Git'],
  },
];
