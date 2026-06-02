import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp, viewportConfig } from '../../utils/animations';
import SectionHeader from '../ui/SectionHeader';
import { services } from '../../data/services';
import { HiCheckCircle } from 'react-icons/hi';

const Services = () => (
  <section id="services" className="section-padding bg-slate-50 dark:bg-slate-900/50">
    <div className="container-max">
      <SectionHeader
        tag="What I Offer"
        title="Services &"
        highlight="Expertise"
        subtitle="End-to-end development services tailored to your product vision."
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        className="grid sm:grid-cols-2 gap-6"
      >
        {services.map((service, i) => (
          <motion.div
            key={service.id}
            variants={fadeInUp}
            whileHover={{ y: -6 }}
            className="group relative bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:border-primary-500/20 transition-all duration-300 overflow-hidden"
          >
            {/* Background gradient on hover */}
            <div
              className={`absolute inset-0 opacity-0 group-hover:opacity-[0.04] transition-opacity duration-300 bg-gradient-to-br ${service.color}`}
            />

            {/* Icon */}
            <div className="relative mb-5">
              <div
                className={`inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} items-center justify-center text-2xl shadow-lg`}
              >
                {service.icon}
              </div>
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
              {service.title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">{service.description}</p>

            {/* Features */}
            <ul className="space-y-2">
              {service.features.map(feature => (
                <li key={feature} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                  <HiCheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors flex items-center gap-1 group/btn"
              >
                Hire for this
                <span className="translate-x-0 group-hover/btn:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportConfig}
        className="mt-12 relative overflow-hidden rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-primary-600 to-accent-700 text-white text-center"
      >
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-10 bg-white"
              style={{
                width: `${150 + i * 80}px`,
                height: `${150 + i * 80}px`,
                top: `${-20 + i * 20}%`,
                right: `${-10 + i * 5}%`,
              }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.12, 0.05] }}
              transition={{ duration: 4 + i, repeat: Infinity }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <h3 className="text-2xl sm:text-3xl font-bold mb-3">Ready to build something amazing?</h3>
          <p className="text-primary-100 mb-6 max-w-md mx-auto">
            Let's turn your idea into a polished, production-ready product. Available for new projects.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 rounded-xl bg-white text-primary-700 font-bold hover:bg-primary-50 transition-colors shadow-xl"
          >
            Start a Project
          </motion.button>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Services;
