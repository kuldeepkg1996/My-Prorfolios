import { motion } from 'framer-motion';
import { fadeInLeft, fadeInRight, staggerContainer, viewportConfig } from '../../utils/animations';
import SectionHeader from '../ui/SectionHeader';
import { experiences } from '../../data/experience';
import Badge from '../ui/Badge';
import { HiBriefcase, HiLocationMarker, HiCalendar } from 'react-icons/hi';

const typeColors: Record<string, string> = {
  'full-time': 'primary',
  'freelance': 'accent',
  'contract': 'success',
  'internship': 'outline',
};

const Experience = () => (
  <section id="experience" className="section-padding bg-slate-50 dark:bg-slate-900/50">
    <div className="container-max">
      <SectionHeader
        tag="Work Experience"
        title="My Career"
        highlight="Journey"
        subtitle="A timeline of my professional growth and key contributions."
      />

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 via-accent-500 to-transparent transform lg:-translate-x-0.5 hidden sm:block" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="space-y-8"
        >
          {experiences.map((exp, i) => (
            <div
              key={exp.id}
              className={`relative flex gap-6 lg:gap-0 ${
                i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-6 lg:left-1/2 transform lg:-translate-x-1/2 hidden sm:flex">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="w-4 h-4 rounded-full bg-gradient-to-br from-primary-500 to-accent-600 border-2 border-white dark:border-slate-950 shadow-lg shadow-primary-500/30 mt-6"
                />
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden lg:block lg:w-1/2" />

              {/* Card */}
              <motion.div
                variants={i % 2 === 0 ? fadeInRight : fadeInLeft}
                whileHover={{ y: -4 }}
                className={`sm:ml-16 lg:ml-0 lg:w-1/2 ${i % 2 === 0 ? 'lg:pl-10' : 'lg:pr-10'}`}
              >
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-primary-500/20 transition-all duration-300">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 flex items-center justify-center flex-shrink-0">
                      <HiBriefcase className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <Badge
                      label={exp.type.replace('-', ' ')}
                      variant={(typeColors[exp.type] as any) || 'default'}
                    />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{exp.role}</h3>
                  <p className="text-primary-600 dark:text-primary-400 font-semibold mb-3">{exp.company}</p>

                  <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400 mb-4">
                    <span className="flex items-center gap-1">
                      <HiCalendar className="w-4 h-4" />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <HiLocationMarker className="w-4 h-4" />
                      {exp.location}
                    </span>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-2 mb-4">
                    {exp.description.slice(0, 3).map((point, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* Achievements */}
                  {exp.achievements && exp.achievements.length > 0 && (
                    <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 mb-4">
                      {exp.achievements.slice(0, 2).map((ach, j) => (
                        <p key={j} className="text-xs text-emerald-700 dark:text-emerald-400 flex items-start gap-1.5">
                          <span className="mt-0.5">🏆</span>
                          {ach}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map(tech => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);

export default Experience;
