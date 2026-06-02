import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp, scaleIn, viewportConfig } from '../../utils/animations';
import SectionHeader from '../ui/SectionHeader';
import { skillCategories } from '../../data/skills';
import { useState } from 'react';

const SkillBar = ({ name, level, delay = 0 }: { name: string; level: number; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    <div className="flex justify-between items-center mb-1.5">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{name}</span>
      <span className="text-xs font-semibold text-primary-600 dark:text-primary-400">{level}%</span>
    </div>
    <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: delay + 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
      />
    </div>
  </motion.div>
);

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="section-padding bg-white dark:bg-slate-950">
      <div className="container-max">
        <SectionHeader
          tag="Technical Skills"
          title="My Tech"
          highlight="Stack"
          subtitle="A curated toolkit built through years of real-world product development."
        />

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {skillCategories.map((cat, i) => (
            <motion.button
              key={cat.title}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeCategory === i
                  ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.title}
            </motion.button>
          ))}
        </motion.div>

        {/* Active Category Skills */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 gap-8 mb-16"
        >
          <div className="space-y-5">
            {skillCategories[activeCategory].skills.slice(0, 3).map((skill, i) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 0.1} />
            ))}
          </div>
          <div className="space-y-5">
            {skillCategories[activeCategory].skills.slice(3).map((skill, i) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={(i + 3) * 0.1} />
            ))}
          </div>
        </motion.div>

        {/* All Skills Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              variants={scaleIn}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-primary-500/30 dark:hover:border-primary-500/30 transition-all duration-300 overflow-hidden cursor-default"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 bg-gradient-to-br ${category.color}`}
              />

              <div className="text-3xl mb-3">{category.icon}</div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-3">{category.title}</h3>
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map(skill => (
                  <span
                    key={skill.name}
                    className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
