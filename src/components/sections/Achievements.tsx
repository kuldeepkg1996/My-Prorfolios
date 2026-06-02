import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp, scaleIn, viewportConfig } from '../../utils/animations';
import SectionHeader from '../ui/SectionHeader';
import { achievements, certifications } from '../../data/achievements';
import { useInView } from 'react-intersection-observer';

const CountUp = ({ target, suffix = '' }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true });
  const startedRef = useRef(false);

  useEffect(() => {
    if (inView && !startedRef.current) {
      startedRef.current = true;
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const Achievements = () => (
  <section id="achievements" className="section-padding bg-white dark:bg-slate-950">
    <div className="container-max">
      <SectionHeader
        tag="Achievements"
        title="Numbers That"
        highlight="Speak"
        subtitle="Milestones and recognitions from years of dedicated work."
      />

      {/* Achievements Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="grid grid-cols-2 lg:grid-cols-3 gap-5 mb-16"
      >
        {achievements.map(item => (
          <motion.div
            key={item.id}
            variants={scaleIn}
            whileHover={{ y: -6, scale: 1.02 }}
            className="group text-center bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-primary-500/20 transition-all duration-300"
          >
            <div className="text-4xl mb-3">{item.icon}</div>
            <p className="text-3xl sm:text-4xl font-bold gradient-text mb-1">
              <CountUp
                target={parseInt(item.value.replace(/\D/g, ''))}
                suffix={item.value.replace(/[0-9]/g, '')}
              />
            </p>
            <p className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base mb-1">{item.title}</p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{item.description}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Certifications */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportConfig}
      >
        <h3 className="text-xl font-bold text-slate-900 dark:text-white text-center mb-8">
          Certifications & Recognition
        </h3>
        <div className="flex flex-wrap justify-center gap-4">
          {certifications.map(cert => (
            <motion.div
              key={cert.title}
              whileHover={{ y: -4, scale: 1.02 }}
              className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg hover:border-primary-500/20 transition-all duration-200"
            >
              <span className="text-2xl">{cert.icon}</span>
              <div>
                <p className="font-semibold text-sm text-slate-900 dark:text-white">{cert.title}</p>
                <p className="text-xs text-slate-500">{cert.issuer} · {cert.year}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default Achievements;
