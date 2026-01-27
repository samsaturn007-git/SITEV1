import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Instagram, Mail, Heart } from 'lucide-react';
import logoImage from '../assets/eq_image.jpeg';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: ['Features', 'How It Works', 'Pricing', 'Security'],
    Company: ['About', 'Blog', 'Careers', 'Contact'],
    Resources: ['Help Center', 'API Docs', 'Case Studies', 'Status'],
    Legal: ['Privacy', 'Terms', 'Cookies', 'Security']
  };

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Github, href: '#', label: 'GitHub' }
  ];

  return (
    <footer className="relative border-t border-border bg-surface">
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Top Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-5 gap-12 mb-16 pb-16 border-b border-border"
        >
          {/* Branding with Logo */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={logoImage} 
                alt="Equator" 
                className="h-14 w-auto logo-glow"
              />
              <span className="text-2xl font-bold text-primary">
                Equator<span className="text-accent-primary">.ai</span>
              </span>
            </div>
            <p className="text-secondary text-sm leading-relaxed mb-6">
              AI Growth Team for Fashion Businesses. Connecting entrepreneurs with creators. Automating growth.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={idx}
                    href={social.href}
                    whileHover={{ scale: 1.2, y: -4 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center hover:border-accent-primary hover:text-accent-primary transition-all"
                    title={social.label}
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links], catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (catIdx + 1) * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold mb-4 text-primary">{category}</h4>
              <ul className="space-y-3">
                {links.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href="#"
                      className="text-secondary text-sm hover:text-accent-primary transition-colors link-underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16 pb-16 border-b border-border"
        >
          <div className="max-w-md">
            <h4 className="font-semibold mb-2 text-primary">Stay Updated</h4>
            <p className="text-secondary text-sm mb-4">
              Get monthly insights on AI growth, creator trends, and fashion SMB strategies.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-xl bg-background border border-border text-primary placeholder-muted text-sm focus:outline-none focus:border-accent-primary transition-all"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-accent"
              >
                <Mail size={18} />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-muted text-sm">
            © {currentYear} Equator AI. All rights reserved.
          </p>
          <p className="text-muted text-sm text-center md:text-right flex items-center gap-1 justify-center md:justify-end">
            Made with <Heart size={14} className="text-accent-primary" /> in Mumbai. Built for fashion SMBs worldwide.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
