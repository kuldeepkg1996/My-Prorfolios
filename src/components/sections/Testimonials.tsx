import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { staggerContainer, fadeInUp, viewportConfig } from '../../utils/animations';
import SectionHeader from '../ui/SectionHeader';
import { testimonials } from '../../data/testimonials';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi';
import { FaQuoteLeft } from 'react-icons/fa';

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-1">
    {[...Array(5)].map((_, i) => (
      <span key={i} className={`text-sm ${i < rating ? 'text-amber-400' : 'text-slate-300 dark:text-slate-600'}`}>
        ★
      </span>
    ))}
  </div>
);

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent(c => (c + 1) % testimonials.length);

  return (
    <section id="testimonials" className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="container-max">
        <SectionHeader
          tag="Testimonials"
          title="What Clients"
          highlight="Say"
          subtitle="Real feedback from people I've had the pleasure of working with."
        />

        {/* Featured Testimonial */}
        <div className="relative max-w-3xl mx-auto mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-xl text-center relative overflow-hidden"
            >
              {/* Decorative quote */}
              <div className="absolute top-6 left-6 text-primary-500/10">
                <FaQuoteLeft className="w-16 h-16" />
              </div>

              <img
                src={testimonials[current].avatar}
                alt={testimonials[current].name}
                className="w-16 h-16 rounded-full mx-auto mb-4 border-2 border-primary-500/30"
              />

              <StarRating rating={testimonials[current].rating} />

              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mt-4 mb-6 relative z-10">
                "{testimonials[current].content}"
              </p>

              <div>
                <p className="font-bold text-slate-900 dark:text-white">{testimonials[current].name}</p>
                <p className="text-sm text-primary-600 dark:text-primary-400">
                  {testimonials[current].role} · {testimonials[current].company}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all flex items-center justify-center"
            >
              <HiChevronLeft className="w-5 h-5" />
            </motion.button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current
                      ? 'w-6 h-2 bg-primary-500'
                      : 'w-2 h-2 bg-slate-300 dark:bg-slate-600 hover:bg-primary-400'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all flex items-center justify-center"
            >
              <HiChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Mini Cards Row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={t.id}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              onClick={() => setCurrent(i)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                current === i
                  ? 'border-primary-500/50 bg-primary-500/5 shadow-lg'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-primary-500/30'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full" />
                <div>
                  <p className="font-semibold text-sm text-slate-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.company}</p>
                </div>
              </div>
              <StarRating rating={t.rating} />
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-3">"{t.content}"</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
