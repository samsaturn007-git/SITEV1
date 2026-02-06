import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Instagram, ArrowRight, Mail, Youtube, CheckCircle } from 'lucide-react';
import logoImage from '../assets/eq_image.jpeg';
import longLogo from '../assets/eq_long_logo.jpeg';
import { supabase } from '../lib/supabase';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState('idle'); // idle | loading | success | error
  const [subscribeError, setSubscribeError] = useState('');

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubscribeError('Please enter a valid email address');
      setSubscribeStatus('error');
      return;
    }
    setSubscribeStatus('loading');
    setSubscribeError('');
    try {
      const { error } = await supabase
        .from('newsletter_subscribers')
        .insert([{ email }]);
      if (error) throw error;
      setSubscribeStatus('success');
      setEmail('');
      setTimeout(() => setSubscribeStatus('idle'), 4000);
    } catch (err) {
      console.error('Newsletter signup error:', err);
      setSubscribeError('Something went wrong. Please try again.');
      setSubscribeStatus('error');
      setTimeout(() => setSubscribeStatus('idle'), 4000);
    }
  };

  const footerLinks = {
    Platform: [
      { label: 'AI Content Engine', href: '/solutions' },
      { label: 'Brand Voice AI', href: '/solutions' },
      { label: 'Analytics & Insights', href: '/solutions' },
      { label: 'Integrations', href: '/solutions' },
      { label: 'API Access', href: '/solutions' },
    ],
    Solutions: [
      { label: 'Product Marketing', href: '/solutions' },
      { label: 'Content Teams', href: '/solutions' },
      { label: 'Growth Marketing', href: '/solutions' },
      { label: 'Enterprise', href: '/solutions' },
    ],
    Resources: [
      { label: 'Blog', href: '/resources' },
      { label: 'Customer Stories', href: '/resources' },
      { label: 'Academy', href: '/resources' },
      { label: 'Community', href: '/resources' },
      { label: 'Templates', href: '/resources' },
    ],
    Company: [
      { label: 'About Us', href: '/company' },
      { label: 'Careers', href: '/company', badge: "We're hiring!" },
      { label: 'Press', href: '/company' },
      { label: 'Contact', href: '/contact' },
    ],
    Support: [
      { label: 'Help Center', href: '/contact' },
      { label: 'Status', href: '/contact' },
      { label: 'Security', href: '/company' },
      { label: 'Privacy Policy', href: '/company' },
      { label: 'Terms of Service', href: '/company' },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com/equatorai', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com/company/equatorai', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com/equatorai', label: 'Instagram' },
    { icon: Youtube, href: 'https://youtube.com/@equatorai', label: 'YouTube' },
  ];

  return (
    <footer className="border-t border-border bg-surface/30">
      {/* Newsletter Section */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3">
                Stay ahead with AI marketing insights
              </h3>
              <p className="text-secondary">
                Get weekly tips, tutorials, and industry insights delivered to your inbox.
              </p>
            </div>
            <div>
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address for newsletter"
                    disabled={subscribeStatus === 'loading' || subscribeStatus === 'success'}
                    required
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-background border border-border text-primary placeholder:text-muted focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all disabled:opacity-60"
                  />
                </div>
                <button
                  type="submit"
                  disabled={subscribeStatus === 'loading' || subscribeStatus === 'success'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent-primary to-purple text-white font-semibold hover:shadow-lg hover:shadow-accent-primary/25 transition-all whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {subscribeStatus === 'loading' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Subscribing...
                    </>
                  ) : subscribeStatus === 'success' ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      Subscribed!
                    </>
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
              <p className="text-sm mt-3">
                {subscribeStatus === 'error' && subscribeError ? (
                  <span className="text-red-400">{subscribeError}</span>
                ) : subscribeStatus === 'success' ? (
                  <span className="text-green-400">✓ Thanks for subscribing!</span>
                ) : (
                  <span className="text-muted">No spam. Unsubscribe anytime.</span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer */}
        <div className="py-12 md:py-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-8">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link to="/" className="inline-block mb-6 group">
              <img
                src={longLogo}
                alt="Equator - AI Marketing Platform"
                className="h-12 w-auto object-contain rounded-xl shadow-lg ring-2 ring-accent-primary/10 group-hover:ring-accent-primary/30 transition-all"
              />
            </Link>
            <p className="text-secondary text-sm leading-relaxed mb-6 max-w-xs">
              AI-powered marketing platform that helps teams create, optimize, and scale content across every channel.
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
                    className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center text-muted hover:text-accent-primary hover:border-accent-primary/50 hover:shadow-lg hover:shadow-accent-primary/10 transition-all"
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
              transition={{ delay: catIdx * 0.05 }}
            >
              <h4 className="font-semibold text-sm text-primary mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link, idx) => (
                  <motion.li
                    key={idx}
                    whileHover={{ x: 3 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <Link
                      to={link.href}
                      className="text-secondary text-sm hover:text-accent-primary transition-colors inline-flex items-center gap-2"
                    >
                      {link.label}
                      {link.badge && (
                        <span className="px-2 py-0.5 text-xs font-medium bg-green-soft text-green rounded-full">
                          {link.badge}
                        </span>
                      )}
                    </Link>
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
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
            <Link to="/company" className="hover:text-primary transition-colors">Privacy</Link>
            <Link to="/company" className="hover:text-primary transition-colors">Terms</Link>
            <Link to="/company" className="hover:text-primary transition-colors">Cookies</Link>
            <Link to="/company" className="hover:text-primary transition-colors">Sitemap</Link>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green animate-pulse" />
              <span className="text-green text-xs font-medium">All Systems Operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
