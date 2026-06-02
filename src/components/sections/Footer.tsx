import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp, FaInstagram, FaMedium } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: <FaGithub />, href: 'https://github.com/kuldeep', label: 'GitHub' },
  { icon: <FaLinkedin />, href: 'https://linkedin.com/in/kuldeep', label: 'LinkedIn' },
  { icon: <FaTwitter />, href: 'https://twitter.com/kuldeep', label: 'Twitter' },
  { icon: <FaWhatsapp />, href: 'https://wa.me/911234567890', label: 'WhatsApp' },
  { icon: <FaInstagram />, href: 'https://instagram.com/kuldeep', label: 'Instagram' },
  { icon: <FaMedium />, href: 'https://medium.com/@kuldeep', label: 'Medium' },
  { icon: <MdEmail />, href: 'mailto:kuldeep@orbitxpay.com', label: 'Email' },
];

const Footer = () => {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center text-white font-bold text-lg">
                K
              </div>
              <span className="font-bold text-xl text-white">
                Kuldeep<span className="gradient-text">.</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4 text-slate-500">
              React Native & Frontend Developer crafting exceptional mobile and web experiences.
              Available for freelance & full-time opportunities.
            </p>
            <div className="flex gap-2.5">
              {socialLinks.map(link => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-8 h-8 rounded-lg bg-slate-800 text-slate-400 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all text-sm"
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-slate-400 hover:text-white transition-colors hover:translate-x-1 transform duration-150 inline-flex"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <div className="space-y-3 text-sm">
              <a href="mailto:kuldeep@orbitxpay.com" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                <MdEmail className="w-4 h-4 text-primary-500" />
                kuldeep@orbitxpay.com
              </a>
              <a href="https://wa.me/911234567890" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                <FaWhatsapp className="w-4 h-4 text-emerald-500" />
                +91 12345 67890
              </a>
              <a href="https://github.com/kuldeep" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                <FaGithub className="w-4 h-4 text-slate-400" />
                github.com/kuldeep
              </a>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-slate-800/50 border border-slate-700">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-medium text-white">Available for Work</span>
              </div>
              <p className="text-xs text-slate-400">Open to new opportunities</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
          <p className="text-slate-500">
            © {new Date().getFullYear()} Kuldeep. All rights reserved.
          </p>
          <p className="text-slate-500">
            Built with ⚛️ React · 🎨 Tailwind · ✨ Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
