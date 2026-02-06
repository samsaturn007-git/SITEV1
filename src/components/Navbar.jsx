import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Sparkles, Target, BarChart3, Zap, Stars, Users, Briefcase, BookOpen, FileText, Building2, Mail, Award, Heart, Layers, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImage from '../assets/eq_image.jpeg';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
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
        setActiveDropdown(null);
    }, [location.pathname]);

    const navItems = [
        {
            label: 'Platform',
            hasDropdown: true,
            items: [
                { label: 'AI Content Engine', href: '/solutions', icon: Target, description: 'Generate any content type' },
                { label: 'Brand Voice AI', href: '/solutions', icon: Layers, description: 'Your brand, perfectly' },
                { label: 'Analytics & Insights', href: '/solutions', icon: BarChart3, description: 'Measure what matters' },
                { label: 'Enterprise Security', href: '/solutions', icon: Shield, description: 'SOC 2 certified' },
            ]
        },
        {
            label: 'Solutions',
            hasDropdown: true,
            items: [
                { label: 'For Product Marketing', href: '/solutions', icon: Target, description: 'Launch products faster' },
                { label: 'For Content Teams', href: '/solutions', icon: FileText, description: 'Scale your content' },
                { label: 'For Growth Marketing', href: '/solutions', icon: Zap, description: 'Accelerate growth' },
                { label: 'For Enterprise', href: '/solutions', icon: Building2, description: 'Custom solutions' },
            ]
        },
        {
            label: 'Resources',
            hasDropdown: true,
            items: [
                { label: 'Blog', href: '/resources', icon: BookOpen, description: 'Latest insights' },
                { label: 'Customer Stories', href: '/resources', icon: Stars, description: 'Real results' },
                { label: 'Academy', href: '/resources', icon: Award, description: 'Free courses' },
                { label: 'Help Center', href: '/contact', icon: Users, description: 'Get support' },
            ]
        },
        {
            label: 'Company',
            hasDropdown: true,
            items: [
                { label: 'About Us', href: '/company', icon: Heart, description: 'Our story' },
                { label: 'Careers', href: '/company', icon: Briefcase, description: "We're hiring!" },
                { label: 'Contact', href: '/contact', icon: Mail, description: 'Get in touch' },
            ]
        },
        { label: 'Pricing', href: '/pricing' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${scrolled
                ? 'py-2'
                : 'py-4'
                }`}
            onMouseLeave={() => setActiveDropdown(null)}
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
                            <div
                                key={item.label}
                                className="relative"
                                onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
                            >
                                {item.hasDropdown ? (
                                    <button
                                        className="relative flex items-center gap-1.5 px-4 py-2.5 text-secondary hover:text-primary transition-colors text-[15px] font-medium group"
                                        aria-expanded={activeDropdown === item.label}
                                    >
                                        {item.label}
                                        <motion.div
                                            animate={{ rotate: activeDropdown === item.label ? 180 : 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <ChevronDown size={14} />
                                        </motion.div>
                                    </button>
                                ) : (
                                    <Link
                                        to={item.href}
                                        className={`relative flex items-center gap-1.5 px-4 py-2.5 transition-colors text-[15px] font-medium ${location.pathname === item.href
                                                ? 'text-accent-primary'
                                                : 'text-secondary hover:text-primary'
                                            }`}
                                    >
                                        {item.label}
                                    </Link>
                                )}

                                {/* Dropdown Menu - Enhanced Mega Menu Style */}
                                <AnimatePresence>
                                    {item.hasDropdown && activeDropdown === item.label && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                            className="absolute top-full left-0 pt-3"
                                        >
                                            <motion.div
                                                className="bg-surface/95 backdrop-blur-xl rounded-2xl border border-border/50 shadow-2xl shadow-black/10 py-3 min-w-[280px] overflow-hidden"
                                                layoutId={`dropdown-${item.label}`}
                                            >
                                                {/* Gradient accent line */}
                                                <motion.div
                                                    className="absolute top-0 left-4 right-4 h-0.5 bg-gradient-to-r from-accent-primary via-purple to-teal rounded-full"
                                                    initial={{ scaleX: 0 }}
                                                    animate={{ scaleX: 1 }}
                                                    transition={{ delay: 0.1, duration: 0.3 }}
                                                />

                                                {item.items.map((subItem) => (
                                                    <Link
                                                        key={subItem.label}
                                                        to={subItem.href}
                                                        className="flex items-start gap-3 px-4 py-3 text-sm hover:bg-accent-primary/5 transition-all group"
                                                        onClick={() => setActiveDropdown(null)}
                                                    >
                                                        <div className="w-9 h-9 rounded-xl bg-accent-soft flex items-center justify-center flex-shrink-0 group-hover:bg-accent-primary/20 transition-colors">
                                                            <subItem.icon size={18} className="text-accent-primary" />
                                                        </div>
                                                        <div>
                                                            <span className="font-medium text-primary block">{subItem.label}</span>
                                                            <span className="text-xs text-muted">{subItem.description}</span>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>

                    {/* Right Side - CTA */}
                    <div className="flex items-center gap-2 justify-end">
                        {/* Get Started - Primary CTA */}
                        <Link
                            to="/contact"
                            className="hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full text-[15px] font-semibold btn-galactic"
                        >
                            <Sparkles size={16} />
                            Get Started
                        </Link>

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
                                        {item.hasDropdown ? (
                                            <>
                                                <button
                                                    className="flex items-center justify-between w-full px-4 py-3.5 text-secondary hover:text-primary hover:bg-accent-primary/5 rounded-xl transition-all font-medium"
                                                    onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                                                >
                                                    {item.label}
                                                    <motion.div
                                                        animate={{ rotate: activeDropdown === item.label ? 180 : 0 }}
                                                        transition={{ duration: 0.2 }}
                                                    >
                                                        <ChevronDown size={16} />
                                                    </motion.div>
                                                </button>
                                                <AnimatePresence>
                                                    {activeDropdown === item.label && (
                                                        <motion.div
                                                            className="pl-4 space-y-1 mt-1"
                                                            initial={{ opacity: 0, height: 0 }}
                                                            animate={{ opacity: 1, height: 'auto' }}
                                                            exit={{ opacity: 0, height: 0 }}
                                                        >
                                                            {item.items.map((subItem) => (
                                                                <Link
                                                                    key={subItem.label}
                                                                    to={subItem.href}
                                                                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted hover:text-primary hover:bg-accent-primary/5 rounded-lg transition-all"
                                                                >
                                                                    <subItem.icon size={16} className="text-accent-primary" />
                                                                    {subItem.label}
                                                                </Link>
                                                            ))}
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </>
                                        ) : (
                                            <Link
                                                to={item.href}
                                                className={`flex items-center justify-between px-4 py-3.5 rounded-xl transition-all font-medium ${location.pathname === item.href
                                                        ? 'text-accent-primary bg-accent-primary/5'
                                                        : 'text-secondary hover:text-primary hover:bg-accent-primary/5'
                                                    }`}
                                            >
                                                {item.label}
                                            </Link>
                                        )}
                                    </motion.div>
                                ))}

                                {/* Mobile CTA Section */}
                                <motion.div
                                    className="pt-4 mt-4 border-t border-border/50 space-y-3"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <Link
                                        to="/contact"
                                        className="block text-center py-3 text-secondary font-medium hover:text-primary transition-colors"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        to="/contact"
                                        className="flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-accent-primary to-purple text-white rounded-xl font-semibold shadow-lg"
                                    >
                                        <Sparkles size={16} />
                                        Start Free Trial
                                    </Link>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
