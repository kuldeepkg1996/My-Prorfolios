import { motion } from 'framer-motion';
import { fadeInUp, viewportConfig } from '../../utils/animations';

interface SectionHeaderProps {
  tag?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
}

const SectionHeader = ({ tag, title, highlight, subtitle, center = true }: SectionHeaderProps) => {
  const parts = highlight ? title.split(highlight) : [title];

  return (
    <motion.div
      className={`mb-16 ${center ? 'text-center' : ''}`}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      variants={fadeInUp}
    >
      {tag && (
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium bg-primary-500/10 text-primary-600 dark:text-primary-400 border border-primary-500/20 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />
          {tag}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
        {parts[0]}
        {highlight && (
          <span className="gradient-text"> {highlight} </span>
        )}
        {parts[1]}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
