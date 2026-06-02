import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInLeft, fadeInRight, fadeInUp, viewportConfig } from '../../utils/animations';
import SectionHeader from '../ui/SectionHeader';
import { MdEmail, MdPhone, MdLocationOn, MdSend, MdCheckCircle } from 'react-icons/md';
import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp } from 'react-icons/fa';

const contactInfo = [
  {
    icon: <MdEmail className="w-5 h-5" />,
    label: 'Email',
    value: 'kuldeep@orbitxpay.com',
    href: 'mailto:kuldeep@orbitxpay.com',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: <MdPhone className="w-5 h-5" />,
    label: 'Phone',
    value: '+91 12345 67890',
    href: 'tel:+911234567890',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: <FaWhatsapp className="w-5 h-5" />,
    label: 'WhatsApp',
    value: '+91 12345 67890',
    href: 'https://wa.me/911234567890',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: <MdLocationOn className="w-5 h-5" />,
    label: 'Location',
    value: 'India (Remote Available)',
    href: undefined,
    color: 'from-orange-500 to-rose-500',
  },
];

const socialLinks = [
  { icon: <FaGithub className="w-5 h-5" />, href: 'https://github.com/kuldeep', label: 'GitHub' },
  { icon: <FaLinkedin className="w-5 h-5" />, href: 'https://linkedin.com/in/kuldeep', label: 'LinkedIn' },
  { icon: <FaTwitter className="w-5 h-5" />, href: 'https://twitter.com/kuldeep', label: 'Twitter' },
  { icon: <FaWhatsapp className="w-5 h-5" />, href: 'https://wa.me/911234567890', label: 'WhatsApp' },
];

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact = () => {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Valid email is required';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (formData.message.trim().length < 20) newErrors.message = 'Message must be at least 20 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    // Simulate API call — integrate EmailJS here
    await new Promise(r => setTimeout(r, 1500));
    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-xl border ${
      errors[field]
        ? 'border-red-400 bg-red-50 dark:bg-red-900/10'
        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800'
    } text-slate-900 dark:text-white placeholder-slate-400 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all text-sm`;

  return (
    <section id="contact" className="section-padding bg-white dark:bg-slate-950">
      <div className="container-max">
        <SectionHeader
          tag="Contact"
          title="Let's Work"
          highlight="Together"
          subtitle="Have a project in mind? I'd love to discuss how I can help bring it to life."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <motion.div variants={fadeInLeft} className="mb-8">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Get in Touch</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                I'm currently available for freelance work and full-time roles. Whether you have a project,
                a question, or just want to say hi — my inbox is always open!
              </p>
            </motion.div>

            <motion.div variants={staggerContainer} className="space-y-4 mb-8">
              {contactInfo.map(item => (
                <motion.div
                  key={item.label}
                  variants={fadeInLeft}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-md flex-shrink-0`}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                        className="font-semibold text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-semibold text-slate-900 dark:text-white">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Social Links */}
            <motion.div variants={fadeInLeft}>
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Follow Me</p>
              <div className="flex gap-3">
                {socialLinks.map(link => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center hover:bg-primary-500 hover:text-white transition-all"
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 bg-white dark:bg-slate-900 rounded-3xl border border-emerald-500/30 shadow-xl"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >
                  <MdCheckCircle className="w-20 h-20 text-emerald-500 mx-auto mb-4" />
                </motion.div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Message Sent!</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-6">I'll get back to you within 24 hours.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-6 py-2.5 rounded-xl bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors"
                >
                  Send Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Name *</label>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={e => { setFormData(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: undefined })); }}
                      className={inputClass('name')}
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email *</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={e => { setFormData(f => ({ ...f, email: e.target.value })); setErrors(er => ({ ...er, email: undefined })); }}
                      className={inputClass('email')}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Subject *</label>
                  <input
                    type="text"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={e => { setFormData(f => ({ ...f, subject: e.target.value })); setErrors(er => ({ ...er, subject: undefined })); }}
                    className={inputClass('subject')}
                  />
                  {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Message *</label>
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={e => { setFormData(f => ({ ...f, message: e.target.value })); setErrors(er => ({ ...er, message: undefined })); }}
                    className={`${inputClass('message')} resize-none`}
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold hover:from-primary-500 hover:to-accent-500 transition-all shadow-lg shadow-primary-500/25 disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <MdSend className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
