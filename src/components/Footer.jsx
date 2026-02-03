import { motion } from 'framer-motion';
import { Twitter, Linkedin, Instagram } from 'lucide-react';
import logoImage from '../assets/eq_image.jpeg';
import longLogo from '../assets/eq_long_logo.jpeg';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Product: [
      { label: 'Features', href: '#features' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Get Started', href: '#demo' }
    ],
    Company: [
      { label: 'Contact', href: 'mailto:hello@equator.ai' }
    ],
    Resources: [
      { label: 'FAQ', href: '#faq' },
      { label: 'For Creators', href: '#demo' },
      { label: 'For Businesses', href: '#demo' }
    ],
    Legal: [
      { label: 'Privacy Policy', href: 'mailto:hello@equator.ai?subject=Privacy%20Policy%20Request' },
      { label: 'Terms of Service', href: 'mailto:hello@equator.ai?subject=Terms%20of%20Service%20Request' }
    ]
  };

  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com/equatorai', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com/company/equatorai', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com/equatorai', label: 'Instagram' }
  ];

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer */}
        <div className="py-12 md:py-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 sm:gap-8">
          {/* Brand Column */}
          <div className="col-span-2">
            <a href="#" className="inline-block mb-6 group">
              <img 
                src={longLogo} 
                alt="Equator - AI-Powered Influencer Marketing Platform Logo" 
                className="h-12 w-auto object-contain rounded-xl shadow-lg ring-2 ring-accent-primary/10 group-hover:ring-accent-primary/30 transition-all"
              />
            </a>
            <p className="text-secondary text-sm leading-relaxed mb-6 max-w-xs">
              Revolutionizing marketing for modern brands and businesses. Connect with creators. Automate engagement. Drive sales.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full bg-surface border border-border flex items-center justify-center text-muted hover:text-accent-primary hover:border-accent-primary/50 hover:shadow-lg hover:shadow-accent-primary/10 transition-all"
                    title={social.label}
                    aria-label={`Visit Equator on ${social.label}`}
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links], catIdx) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1 }}
            >
              <h4 className="font-semibold text-sm text-primary mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link, idx) => (
                  <motion.li 
                    key={idx}
                    whileHover={{ x: 3 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <a
                      href={link.href}
                      className="text-secondary text-sm hover:text-accent-primary transition-colors inline-block"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <img 
              src={logoImage} 
              alt="Equator" 
              className="h-6 w-6 rounded-lg object-cover opacity-60"
            />
            <p className="text-muted text-sm">
              © {currentYear} Equator. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted">
            <a href="mailto:hello@equator.ai?subject=Privacy%20Policy" className="hover:text-primary transition-colors">Privacy</a>
            <a href="mailto:hello@equator.ai?subject=Terms%20of%20Service" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
