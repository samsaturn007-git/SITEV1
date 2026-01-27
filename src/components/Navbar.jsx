import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Rocket } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import logoImage from '../assets/eq_image.jpeg';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { isDark, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { label: 'How It Works', href: '#how-it-works' },
        { label: 'Features', href: '#features' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'FAQ', href: '#faq' }
    ];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled ? 'py-2' : 'py-4'
            }`}
        >
            <div className={`max-w-7xl mx-auto px-6 transition-all duration-300`}>
                <div className={`glass-panel rounded-2xl px-6 py-3 flex justify-between items-center ${
                    scrolled ? 'shadow-lg' : ''
                }`}>
                    {/* Logo - Bigger and more prominent */}
                    <motion.a
                        href="#"
                        className="flex items-center gap-3 group cursor-pointer"
                        whileHover={{ scale: 1.02 }}
                    >
                        <img 
                            src={logoImage} 
                            alt="Equator" 
                            className="h-12 w-auto object-contain logo-glow"
                        />
                        <span className="text-xl font-bold text-primary hidden sm:block">
                            Equator<span className="text-accent-primary">.ai</span>
                        </span>
                    </motion.a>

                    {/* Desktop Links */}
                    <div className="hidden lg:flex items-center gap-8">
                        {navItems.map((item) => (
                            <motion.a
                                key={item.label}
                                href={item.href}
                                className="text-secondary hover:text-primary transition-colors text-sm font-medium link-underline"
                                whileHover={{ y: -2 }}
                            >
                                {item.label}
                            </motion.a>
                        ))}
                    </div>

                    {/* Right Side: Theme Toggle + CTA */}
                    <div className="flex items-center gap-4">
                        {/* Theme Toggle Button */}
                        <motion.button
                            onClick={toggleTheme}
                            whileHover={{ scale: 1.1, rotate: 15 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 rounded-xl bg-surface border border-border hover:border-accent-primary transition-all"
                            aria-label="Toggle theme"
                        >
                            {isDark ? (
                                <Sun size={20} className="text-accent-primary" />
                            ) : (
                                <Moon size={20} className="text-secondary" />
                            )}
                        </motion.button>

                        {/* Desktop CTA */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="hidden md:flex btn-accent items-center gap-2"
                        >
                            <span>Start Free Trial</span>
                            <Rocket size={16} />
                        </motion.button>

                        {/* Mobile Menu Toggle */}
                        <button
                            className="lg:hidden p-2 text-primary"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-4 right-4 mt-2 glass-panel rounded-2xl p-6 flex flex-col gap-4 lg:hidden"
                    >
                        {/* Mobile Logo */}
                        <div className="flex items-center gap-3 pb-4 border-b border-border">
                            <img 
                                src={logoImage} 
                                alt="Equator" 
                                className="h-10 w-auto object-contain"
                            />
                            <span className="text-lg font-bold text-primary">
                                Equator<span className="text-accent-primary">.ai</span>
                            </span>
                        </div>

                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className="text-secondary hover:text-accent-primary text-lg py-2 transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                {item.label}
                            </a>
                        ))}
                        <button 
                            className="mt-4 w-full btn-accent justify-center flex items-center gap-2"
                            onClick={() => setIsOpen(false)}
                        >
                            Start Free Trial <Rocket size={16} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
