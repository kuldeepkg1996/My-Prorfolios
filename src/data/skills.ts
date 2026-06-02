import type { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    title: 'Mobile Development',
    icon: '📱',
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'React Native', level: 95, icon: '⚛️' },
      { name: 'iOS Development', level: 85, icon: '🍎' },
      { name: 'Android Development', level: 88, icon: '🤖' },
      { name: 'Expo', level: 90, icon: '🚀' },
      { name: 'App Store Deploy', level: 85, icon: '📦' },
      { name: 'Push Notifications', level: 80, icon: '🔔' },
    ],
  },
  {
    title: 'Frontend Development',
    icon: '🎨',
    color: 'from-violet-500 to-purple-500',
    skills: [
      { name: 'React.js', level: 95, icon: '⚛️' },
      { name: 'Next.js', level: 90, icon: '▲' },
      { name: 'TypeScript', level: 88, icon: '🔷' },
      { name: 'JavaScript', level: 95, icon: '🟨' },
      { name: 'Tailwind CSS', level: 92, icon: '🌊' },
      { name: 'Redux Toolkit', level: 85, icon: '🗃️' },
    ],
  },
  {
    title: 'Backend Development',
    icon: '⚙️',
    color: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'Node.js', level: 82, icon: '🟩' },
      { name: 'Express.js', level: 80, icon: '🚂' },
      { name: 'MongoDB', level: 78, icon: '🍃' },
      { name: 'REST APIs', level: 88, icon: '🔗' },
      { name: 'GraphQL', level: 70, icon: '◈' },
      { name: 'Firebase', level: 82, icon: '🔥' },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: '🛠️',
    color: 'from-orange-500 to-rose-500',
    skills: [
      { name: 'Git & GitHub', level: 92, icon: '🐙' },
      { name: 'VS Code', level: 95, icon: '💻' },
      { name: 'Figma', level: 75, icon: '🎨' },
      { name: 'Postman', level: 88, icon: '📮' },
      { name: 'Docker', level: 65, icon: '🐳' },
      { name: 'CI/CD', level: 70, icon: '🔄' },
    ],
  },
];
