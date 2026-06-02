import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiSearch, HiX } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { MdEmail, MdPhone } from 'react-icons/md';

interface Command {
  id: string;
  label: string;
  description?: string;
  icon: React.ReactNode;
  action: () => void;
  category: string;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

const CommandPalette = ({ isOpen, onClose }: CommandPaletteProps) => {
  const [query, setQuery] = useState('');

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    onClose();
  };

  const commands: Command[] = [
    { id: 'nav-home', label: 'Go to Home', icon: '🏠', action: () => scrollTo('home'), category: 'Navigation', description: 'Hero section' },
    { id: 'nav-about', label: 'Go to About', icon: '👤', action: () => scrollTo('about'), category: 'Navigation', description: 'About me' },
    { id: 'nav-skills', label: 'Go to Skills', icon: '⚡', action: () => scrollTo('skills'), category: 'Navigation', description: 'Technical skills' },
    { id: 'nav-experience', label: 'Go to Experience', icon: '💼', action: () => scrollTo('experience'), category: 'Navigation', description: 'Work history' },
    { id: 'nav-projects', label: 'Go to Projects', icon: '🚀', action: () => scrollTo('projects'), category: 'Navigation', description: 'Featured projects' },
    { id: 'nav-services', label: 'Go to Services', icon: '🛠️', action: () => scrollTo('services'), category: 'Navigation', description: 'What I offer' },
    { id: 'nav-contact', label: 'Go to Contact', icon: '📩', action: () => scrollTo('contact'), category: 'Navigation', description: 'Get in touch' },
    {
      id: 'link-github',
      label: 'GitHub Profile',
      icon: <FaGithub />,
      action: () => { window.open('https://github.com/kuldeep', '_blank'); onClose(); },
      category: 'Links',
      description: 'Open GitHub',
    },
    {
      id: 'link-linkedin',
      label: 'LinkedIn Profile',
      icon: <FaLinkedin />,
      action: () => { window.open('https://linkedin.com/in/kuldeep', '_blank'); onClose(); },
      category: 'Links',
      description: 'Open LinkedIn',
    },
    {
      id: 'link-email',
      label: 'Send Email',
      icon: <MdEmail />,
      action: () => { window.location.href = 'mailto:kuldeep@orbitxpay.com'; onClose(); },
      category: 'Contact',
      description: 'kuldeep@orbitxpay.com',
    },
    {
      id: 'link-phone',
      label: 'Call / WhatsApp',
      icon: <FaWhatsapp />,
      action: () => { window.open('https://wa.me/911234567890', '_blank'); onClose(); },
      category: 'Contact',
      description: 'WhatsApp',
    },
    {
      id: 'link-phone-call',
      label: 'Phone Number',
      icon: <MdPhone />,
      action: () => { window.location.href = 'tel:+911234567890'; onClose(); },
      category: 'Contact',
      description: '+91 12345 67890',
    },
  ];

  const filtered = query
    ? commands.filter(c =>
        c.label.toLowerCase().includes(query.toLowerCase()) ||
        c.description?.toLowerCase().includes(query.toLowerCase()) ||
        c.category.toLowerCase().includes(query.toLowerCase())
      )
    : commands;

  const categories = [...new Set(filtered.map(c => c.category))];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKey);
      setQuery('');
    }
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-start justify-center pt-[15vh] px-4"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 p-4 border-b border-slate-200 dark:border-slate-700">
              <HiSearch className="w-5 h-5 text-slate-400 flex-shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search commands, navigate, contact..."
                className="flex-1 bg-transparent text-slate-900 dark:text-white placeholder-slate-400 outline-none text-base"
              />
              <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                <HiX className="w-5 h-5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-sm">No commands found</div>
              ) : (
                categories.map(cat => (
                  <div key={cat}>
                    <div className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      {cat}
                    </div>
                    {filtered.filter(c => c.category === cat).map(cmd => (
                      <button
                        key={cmd.id}
                        onClick={cmd.action}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-left group"
                      >
                        <span className="text-lg w-6 text-center flex-shrink-0 text-slate-500 group-hover:text-primary-500">
                          {cmd.icon}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900 dark:text-white">{cmd.label}</p>
                          {cmd.description && (
                            <p className="text-xs text-slate-400 truncate">{cmd.description}</p>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2.5 border-t border-slate-200 dark:border-slate-700 flex items-center gap-4 text-xs text-slate-400">
              <span>↑↓ Navigate</span>
              <span>↵ Select</span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
