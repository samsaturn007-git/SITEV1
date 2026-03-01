import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImage from '../assets/eq_image.jpeg';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    const navItems = [
        { label: 'Solutions', href: '/solutions' },
        { label: 'Company', href: '/company' },
        { label: 'Contact', href: '/contact' },
        { label: 'Pricing', href: '/pricing' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${scrolled
                ? 'py-2'
                : 'py-4'
                }`}
        >
            {/* Navbar Container with Glass Effect */}
            <div className={`max-w-7xl mx-auto transition-all duration-300 ease-out ${scrolled ? 'px-4' : 'px-6'
                }`}>
                <div
                    className={`grid grid-cols-3 items-center transition-all duration-300 ease-out ${scrolled
                        ? 'liquid-glass-nav rounded-2xl shadow-xl px-5 py-2.5'
                        : 'bg-transparent px-2 py-2'
                        }`}
                    style={{
                        willChange: scrolled ? 'auto' : 'transform',
                        transform: 'translateZ(0)'
                    }}
                >
                    {/* Logo - Left */}
                    <Link
                        to="/"
                        className="flex items-center group justify-start"
                    >
                        <div className="relative">
                            <img
                                src={logoImage}
                                alt="Equator - AI-Powered Marketing Platform"
                                className="h-14 w-14 rounded-2xl object-cover shadow-lg ring-2 ring-accent-primary/20 group-hover:ring-accent-primary/40 transition-all"
                            />
                        </div>
                    </Link>

                    {/* Desktop Navigation - Center */}
                    <div className="hidden lg:flex items-center gap-1 justify-center">
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                to={item.href}
                                className={`relative flex items-center gap-1.5 px-4 py-2.5 transition-colors text-[15px] font-medium ${location.pathname === item.href
                                        ? 'text-accent-primary'
                                        : 'text-secondary hover:text-primary'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right Side - CTA */}
                    <div className="flex items-center gap-2 justify-end">
                        {/* Sign In */}
                        <a
                            href={`${import.meta.env.VITE_APP_URL || 'http://localhost:3000'}/login`}
                            className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full text-[15px] font-medium text-secondary hover:text-primary transition-colors"
                        >
                            Sign In
                        </a>
                        {/* Get Started - Primary CTA */}
                        <a
                            href={`${import.meta.env.VITE_APP_URL || 'http://localhost:3000'}/signup`}
                            className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full text-[15px] font-semibold btn-galactic"
                        >
                            <Sparkles size={16} />
                            Get Started
                        </a>

                        {/* Mobile Menu Toggle */}
                        <button
                            className="lg:hidden p-2.5 rounded-xl text-primary bg-surface/80 border border-border/50"
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle navigation menu"
                            aria-expanded={isOpen}
                        >
                            {isOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu - Enhanced */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:hidden overflow-hidden"
                    >
                        <div className="mx-4 mt-2 bg-surface/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl max-h-[80vh] overflow-y-auto">
                            <div className="p-4 space-y-1">
                                {navItems.map((item, idx) => (
                                    <motion.div
                                        key={item.label}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                    >
                                        <Link
                                            to={item.href}
                                            className={`flex items-center justify-between px-4 py-3.5 rounded-xl transition-all font-medium ${location.pathname === item.href
                                                    ? 'text-accent-primary bg-accent-primary/5'
                                                    : 'text-secondary hover:text-primary hover:bg-accent-primary/5'
                                                }`}
                                        >
                                            {item.label}
                                        </Link>
                                    </motion.div>
                                ))}

                                {/* Mobile CTA Section */}
                                <motion.div
                                    className="pt-4 mt-4 border-t border-border/50 space-y-3"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <a
                                        href={`${import.meta.env.VITE_APP_URL || 'http://localhost:3000'}/login`}
                                        className="flex items-center justify-center gap-2 py-3.5 text-secondary hover:text-primary transition-colors rounded-xl font-medium"
                                    >
                                        Sign In
                                    </a>
                                    <a
                                        href={`${import.meta.env.VITE_APP_URL || 'http://localhost:3000'}/signup`}
                                        className="flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-accent-primary to-purple text-white rounded-xl font-semibold shadow-lg"
                                    >
                                        <Sparkles size={16} />
                                        Get Started
                                    </a>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
