interface BadgeProps {
  label: string;
  variant?: 'default' | 'primary' | 'accent' | 'success' | 'outline';
  size?: 'sm' | 'md';
}

const variantClasses = {
  default: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
  primary: 'bg-primary-500/10 text-primary-700 dark:text-primary-300 border border-primary-500/20',
  accent: 'bg-accent-500/10 text-accent-700 dark:text-accent-300 border border-accent-500/20',
  success: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20',
  outline: 'border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400',
};

const sizeClasses = {
  sm: 'text-xs px-2.5 py-1',
  md: 'text-sm px-3 py-1.5',
};

const Badge = ({ label, variant = 'default', size = 'sm' }: BadgeProps) => (
  <span className={`inline-flex items-center rounded-full font-medium ${variantClasses[variant]} ${sizeClasses[size]}`}>
    {label}
  </span>
);

export default Badge;
