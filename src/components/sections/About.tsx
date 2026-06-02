import { motion } from 'framer-motion';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, viewportConfig } from '../../utils/animations';
import SectionHeader from '../ui/SectionHeader';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdEmail, MdLocationOn } from 'react-icons/md';

const highlights = [
  { icon: '📱', label: 'React Native Expert', desc: '5+ years building cross-platform apps' },
  { icon: '⚛️', label: 'React.js & Next.js', desc: 'SSR, SSG, App Router specialist' },
  { icon: '🎯', label: 'Performance Focus', desc: '60fps animations, sub-2s load times' },
  { icon: '🚀', label: 'App Store Launches', desc: '12+ apps on iOS & Android stores' },
];

const infoBadges = [
  { icon: <MdLocationOn />, text: 'India (Remote Available)' },
  { icon: <MdEmail />, text: 'kuldeep@orbitxpay.com' },
  { icon: <FaGithub />, text: 'github.com/kuldeep' },
  { icon: <FaLinkedin />, text: 'linkedin.com/in/kuldeep' },
];

const About = () => (
  <section id="about" className="section-padding bg-slate-50 dark:bg-slate-900/50">
    <div className="container-max">
      <SectionHeader
        tag="About Me"
        title="Crafting Digital"
        highlight="Experiences"
        subtitle="I'm a passionate developer who transforms ideas into polished, production-ready products."
      />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left: Image + Info */}
        <motion.div
          variants={fadeInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop"
              alt="Developer workspace"
              className="w-full h-80 lg:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

            {/* Overlay stats */}
            <div className="absolute bottom-4 left-4 right-4 flex gap-3">
              {[
                { value: '5+', label: 'Years' },
                { value: '50+', label: 'Projects' },
                { value: '30+', label: 'Clients' },
              ].map(stat => (
                <div key={stat.label} className="flex-1 bg-white/15 backdrop-blur-md rounded-xl p-3 text-center border border-white/20">
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-white/80">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Info Badges */}
          <div className="mt-6 grid grid-cols-2 gap-3">
            {infoBadges.map(badge => (
              <div
                key={badge.text}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-400"
              >
                <span className="text-primary-500">{badge.icon}</span>
                <span className="truncate text-xs">{badge.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.p variants={fadeInUp} className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
            I'm <strong className="text-slate-900 dark:text-white">Kuldeep</strong>, a full-stack mobile and web developer
            with over <strong className="text-primary-600 dark:text-primary-400">5 years of experience</strong> building
            products that users love. I specialize in <strong className="text-slate-900 dark:text-white">React Native</strong> for
            cross-platform mobile development and <strong className="text-slate-900 dark:text-white">React.js / Next.js</strong> for
            high-performance web applications.
          </motion.p>

          <motion.p variants={fadeInUp} className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
            From concept to App Store launch, I handle the full product lifecycle — including architecture,
            UI implementation, API integration, performance optimization, and deployment. I've published
            <strong className="text-slate-900 dark:text-white"> 12+ apps</strong> with a combined
            <strong className="text-slate-900 dark:text-white"> 200K+ downloads</strong>.
          </motion.p>

          {/* Highlights Grid */}
          <motion.div variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {highlights.map(item => (
              <motion.div
                key={item.label}
                variants={fadeInUp}
                whileHover={{ y: -4, scale: 1.02 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-primary-500/30 transition-all duration-200"
              >
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white text-sm">{item.label}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Tech Stack chips */}
          <motion.div variants={fadeInUp} className="flex flex-wrap gap-2">
            {['React Native', 'React.js', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Redux Toolkit'].map(tech => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full text-xs font-medium bg-primary-500/10 text-primary-700 dark:text-primary-300 border border-primary-500/20"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
