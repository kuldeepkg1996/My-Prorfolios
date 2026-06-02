import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { MdEmail, MdFileDownload } from 'react-icons/md';
import { HiArrowDown } from 'react-icons/hi';
import { useTypingEffect } from '../../hooks/useTypingEffect';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../../utils/animations';
import Button from '../ui/Button';

const socialLinks = [
  { icon: <FaGithub />, href: 'https://github.com/kuldeep', label: 'GitHub' },
  { icon: <FaLinkedin />, href: 'https://linkedin.com/in/kuldeep', label: 'LinkedIn' },
  { icon: <FaTwitter />, href: 'https://twitter.com/kuldeep', label: 'Twitter' },
  { icon: <FaWhatsapp />, href: 'https://wa.me/911234567890', label: 'WhatsApp' },
  { icon: <FaInstagram />, href: 'https://instagram.com/kuldeep', label: 'Instagram' },
  { icon: <MdEmail />, href: 'mailto:kuldeep@orbitxpay.com', label: 'Email' },
];

const Hero = () => {
  const { displayText } = useTypingEffect({
    words: ['React Native Developer', 'Frontend Engineer', 'Next.js Specialist', 'Mobile App Builder', 'UI/UX Implementor'],
    typeSpeed: 70,
    deleteSpeed: 40,
    pauseTime: 2500,
  });

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-slate-950"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59,130,246,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59,130,246,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3), transparent 70%)' }}
        />
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.12, 0.2, 0.12],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(59, 130, 246, 0.3), transparent 70%)' }}
        />

        {/* Floating tech badges */}
        {['React Native', 'TypeScript', 'Next.js', 'Node.js', 'MongoDB', 'Redux'].map((tech, i) => (
          <motion.div
            key={tech}
            className="absolute hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/80 dark:border-slate-700/80 shadow-sm text-xs font-medium text-slate-600 dark:text-slate-400"
            style={{
              top: `${15 + (i * 14)}%`,
              right: i % 2 === 0 ? `${3 + (i * 1.5)}%` : undefined,
              left: i % 2 !== 0 ? `${3 + (i * 1.5)}%` : undefined,
            }}
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.4,
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
            {tech}
          </motion.div>
        ))}
      </div>

      <div className="section-padding container-max w-full pt-28 lg:pt-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left order-2 lg:order-1"
          >
            {/* Status Badge */}
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm text-emerald-700 dark:text-emerald-400 font-medium">Available for new projects</span>
            </motion.div>

            {/* Name */}
            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 dark:text-white leading-tight mb-4">
              Hi, I'm{' '}
              <span className="gradient-text">Kuldeep</span>
              <motion.span
                animate={{ rotate: [0, 20, 0, 20, 0] }}
                transition={{ duration: 1.5, delay: 1, repeat: Infinity, repeatDelay: 4 }}
                className="inline-block ml-2"
              >
                👋
              </motion.span>
            </motion.h1>

            {/* Typing Effect */}
            <motion.div variants={fadeInUp} className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 h-12 flex items-center justify-center lg:justify-start">
              <span className="gradient-text">{displayText}</span>
              <span className="inline-block w-0.5 h-8 bg-primary-500 ml-1 animate-pulse" />
            </motion.div>

            {/* Description */}
            <motion.p variants={fadeInUp} className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-xl leading-relaxed mx-auto lg:mx-0">
              I craft <strong className="text-slate-900 dark:text-white font-semibold">high-performance</strong> mobile apps
              and web experiences. Turning ideas into production-ready products with{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">5+ years</strong> of React Native &
              React.js expertise.
            </motion.p>

            {/* Stats Row */}
            <motion.div variants={fadeInUp} className="flex items-center justify-center lg:justify-start gap-8 mb-8">
              {[
                { value: '5+', label: 'Years Exp.' },
                { value: '50+', label: 'Projects' },
                { value: '12+', label: 'Apps Published' },
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
              <Button
                size="lg"
                icon={<MdFileDownload className="w-5 h-5" />}
                iconPosition="left"
                onClick={() => window.open('/resume.pdf', '_blank')}
              >
                Download Resume
              </Button>
              <Button
                variant="outline"
                size="lg"
                icon={<MdEmail className="w-5 h-5" />}
                iconPosition="left"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Contact Me
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={fadeInUp} className="flex items-center gap-3 justify-center lg:justify-start">
              <span className="text-sm text-slate-400">Connect:</span>
              {socialLinks.map(link => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-primary-500 hover:text-white dark:hover:bg-primary-500 transition-colors text-lg"
                >
                  {link.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate="visible"
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Outer ring animation */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #3b82f6, #8b5cf6, #06b6d4, #3b82f6)',
                  padding: '3px',
                  borderRadius: '50%',
                  width: 'calc(100% + 12px)',
                  height: 'calc(100% + 12px)',
                  top: '-6px',
                  left: '-6px',
                }}
              />

              {/* Image container */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white dark:border-slate-950 shadow-2xl">
                <img
                  src="https://api.dicebear.com/7.x/personas/svg?seed=kuldeep&backgroundColor=b6e3f4,c0aede,d1d4f9"
                  alt="Kuldeep - Developer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 to-transparent" />
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-8 bg-white dark:bg-slate-800 rounded-2xl px-4 py-3 shadow-xl border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📱</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">12+ Apps</p>
                    <p className="text-xs text-slate-500">on App Stores</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -top-4 -right-6 bg-white dark:bg-slate-800 rounded-2xl px-4 py-3 shadow-xl border border-slate-200 dark:border-slate-700"
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">⭐</span>
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">4.9/5.0</p>
                    <p className="text-xs text-slate-500">Client Rating</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-1/2 -right-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl px-3 py-2 shadow-xl"
              >
                <div className="text-center">
                  <p className="text-xs font-bold text-white">200K+</p>
                  <p className="text-xs text-primary-200">Downloads</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.5 }}
          className="flex flex-col items-center mt-16"
        >
          <motion.button
            onClick={scrollToAbout}
            className="flex flex-col items-center gap-2 text-slate-400 hover:text-primary-500 transition-colors cursor-pointer"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-xs font-medium uppercase tracking-widest">Scroll Down</span>
            <HiArrowDown className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
