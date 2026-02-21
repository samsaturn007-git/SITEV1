import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Headphones, Handshake, ArrowRight, Send, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { supabase } from '../lib/supabase';

const contactOptions = [
    {
        icon: MessageSquare,
        title: 'Sales Inquiries',
        description: 'Talk to our sales team about enterprise solutions and custom pricing.',
        action: 'Book a Demo',
        color: 'from-pink-500 to-rose-500'
    },
    {
        icon: Headphones,
        title: 'Customer Support',
        description: 'Get help with your account, billing, or technical issues.',
        action: 'Get Support',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Handshake,
        title: 'Partnerships',
        description: 'Explore partnership opportunities and integrations.',
        action: 'Become a Partner',
        color: 'from-purple-500 to-violet-500'
    }
];

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        role: '',
        message: '',
        type: 'sales'
    });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [fieldErrors, setFieldErrors] = useState({});

    const validateForm = () => {
        const errors = {};
        
        // Name validation
        if (!formData.name.trim()) {
            errors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            errors.name = 'Name must be at least 2 characters';
        }
        
        // Email validation
        if (!formData.email.trim()) {
            errors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            errors.email = 'Please enter a valid email address';
        }
        
        // Message validation
        if (!formData.message.trim()) {
            errors.message = 'Message is required';
        } else if (formData.message.trim().length < 10) {
            errors.message = 'Message must be at least 10 characters';
        } else if (formData.message.length > 2000) {
            errors.message = 'Message must not exceed 2000 characters';
        }
        
        setFieldErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        setIsSubmitting(true);
        setError(null);

        try {
            const { error: supabaseError } = await supabase
                .from('contact_submissions')
                .insert([
                    {
                        name: formData.name.trim(),
                        email: formData.email.trim().toLowerCase(),
                        company: formData.company.trim() || null,
                        role: formData.role || null,
                        message: formData.message.trim(),
                        inquiry_type: formData.type
                    }
                ]);

            if (supabaseError) {
                throw supabaseError;
            }

            setIsSubmitted(true);
        } catch (err) {
            console.error('Form submission error:', err);
            setError('Something went wrong. Please try again or email us at equator735@gmail.com');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear field error when user starts typing
        if (fieldErrors[name]) {
            setFieldErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    return (
        <div className="min-h-screen">
            <PageHeader
                title="Get in Touch"
                subtitle="Have questions? Our team is here to help. Choose the best way to reach us."
                breadcrumbs={[
                    { label: 'Home', href: '/' },
                    { label: 'Contact', href: '/contact' }
                ]}
            />

            {/* Contact Options */}
            <section className="py-20 px-6 relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-20 right-20 w-64 h-64 bg-accent-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-20 left-20 w-64 h-64 bg-purple/10 rounded-full blur-3xl" />

                <div className="max-w-7xl mx-auto relative">
                    <div className="text-center mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-soft text-accent-primary text-sm font-medium mb-6"
                        >
                            <Sparkles className="w-4 h-4" />
                            Choose Your Path
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl font-serif font-bold text-primary mb-4"
                        >
                            How Can We Help You?
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-secondary max-w-2xl mx-auto"
                        >
                            Select the department that best matches your needs
                        </motion.p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {contactOptions.map((option, index) => (
                            <motion.div
                                key={option.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                                className="group relative"
                            >
                                {/* Glow Effect */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${option.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500 rounded-3xl`} />

                                {/* Card */}
                                <div className="relative p-8 rounded-3xl border border-border bg-gradient-to-br from-surface/80 to-surface/40 backdrop-blur-sm hover:border-accent-primary/50 transition-all duration-300 cursor-pointer h-full">
                                    {/* Icon with Animated Background */}
                                    <div className="relative mb-6">
                                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${option.color} flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300`}>
                                            <option.icon className="w-8 h-8 text-white" strokeWidth={2} />
                                        </div>
                                        {/* Sparkle Effect */}
                                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:scale-150 transition-all duration-300" />
                                    </div>

                                    <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent-primary transition-colors">
                                        {option.title}
                                    </h3>
                                    <p className="text-secondary mb-8 leading-relaxed">
                                        {option.description}
                                    </p>

                                    {/* Action Link */}
                                    <div className="flex items-center gap-2 text-accent-primary font-medium group-hover:gap-3 transition-all duration-300">
                                        <span>{option.action}</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-24 px-6 bg-gradient-to-b from-surface/30 to-surface/80 relative overflow-hidden">
                <div className="absolute inset-0 bg-grid opacity-20" />
                {/* Decorative Blurs */}
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple/5 rounded-full blur-3xl" />

                <div className="max-w-3xl mx-auto relative">
                    <div>
                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            {/* Card with enhanced styling */}
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-primary to-purple flex items-center justify-center">
                                        <Send className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-serif font-bold text-primary">
                                            Send Us a Message
                                        </h2>
                                        <p className="text-sm text-secondary">We'll respond within 24 hours</p>
                                    </div>
                                </div>

                            {isSubmitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="liquid-glass p-12 rounded-3xl text-center"
                                >
                                    <div className="w-20 h-20 rounded-full bg-green-soft flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-10 h-10 text-green" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-primary mb-4">Message Sent!</h3>
                                    <p className="text-secondary mb-6">
                                        Thank you for reaching out. Our team will get back to you within 24 hours.
                                    </p>
                                    <button
                                        onClick={() => {
                                            setIsSubmitted(false);
                                            setError(null);
                                            setFormData({
                                                name: '',
                                                email: '',
                                                company: '',
                                                role: '',
                                                message: '',
                                                type: 'sales'
                                            });
                                        }}
                                        className="text-accent-primary font-medium"
                                    >
                                        Send Another Message
                                    </button>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Error Message */}
                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400"
                                        >
                                            <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                            <p className="text-sm">{error}</p>
                                        </motion.div>
                                    )}

                                    {/* Inquiry Type */}
                                    <div>
                                        <label className="block text-sm font-semibold text-primary mb-3">
                                            What can we help you with? *
                                        </label>
                                        <div className="grid grid-cols-3 gap-3">
                                            {['sales', 'support', 'partnership'].map((type) => (
                                                <motion.button
                                                    key={type}
                                                    type="button"
                                                    onClick={() => setFormData(prev => ({ ...prev, type }))}
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    className={`relative py-3 px-4 rounded-xl border text-sm font-medium transition-all overflow-hidden ${formData.type === type
                                                        ? 'border-accent-primary bg-accent-soft text-accent-primary shadow-lg shadow-accent-primary/20'
                                                        : 'border-border text-secondary hover:border-accent-primary/50 hover:bg-accent-soft/30'
                                                        }`}
                                                >
                                                    {formData.type === type && (
                                                        <motion.div
                                                            layoutId="activeType"
                                                            className="absolute inset-0 bg-accent-soft"
                                                            style={{ zIndex: -1 }}
                                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                                        />
                                                    )}
                                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                                </motion.button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Name & Email Row */}
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="group">
                                            <label htmlFor="name" className="block text-sm font-semibold text-primary mb-2 group-focus-within:text-accent-primary transition-colors">
                                                Full Name *
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    className={`w-full px-4 py-3.5 rounded-xl bg-background/80 backdrop-blur-sm border text-primary placeholder:text-muted focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 focus:bg-background transition-all ${fieldErrors.name ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : 'border-border'}`}
                                                    placeholder="John Doe"
                                                />
                                                {fieldErrors.name && (
                                                    <motion.p
                                                        initial={{ opacity: 0, y: -5 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        className="text-xs text-red-400 mt-1.5 flex items-center gap-1"
                                                    >
                                                        <AlertCircle className="w-3 h-3" />
                                                        {fieldErrors.name}
                                                    </motion.p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="group">
                                            <label htmlFor="email" className="block text-sm font-semibold text-primary mb-2 group-focus-within:text-accent-primary transition-colors">
                                                Work Email *
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    className={`w-full px-4 py-3.5 rounded-xl bg-background/80 backdrop-blur-sm border text-primary placeholder:text-muted focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 focus:bg-background transition-all ${fieldErrors.email ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : 'border-border'}`}
                                                    placeholder="john@company.com"
                                                />
                                                {fieldErrors.email && (
                                                    <motion.p
                                                        initial={{ opacity: 0, y: -5 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        className="text-xs text-red-400 mt-1.5 flex items-center gap-1"
                                                    >
                                                        <AlertCircle className="w-3 h-3" />
                                                        {fieldErrors.email}
                                                    </motion.p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Company & Role Row */}
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="group">
                                            <label htmlFor="company" className="block text-sm font-semibold text-primary mb-2 group-focus-within:text-accent-primary transition-colors">
                                                Company
                                            </label>
                                            <input
                                                type="text"
                                                id="company"
                                                name="company"
                                                value={formData.company}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3.5 rounded-xl bg-background/80 backdrop-blur-sm border border-border text-primary placeholder:text-muted focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 focus:bg-background transition-all"
                                                placeholder="Acme Inc."
                                            />
                                        </div>
                                        <div className="group">
                                            <label htmlFor="role" className="block text-sm font-semibold text-primary mb-2 group-focus-within:text-accent-primary transition-colors">
                                                Your Role
                                            </label>
                                            <select
                                                id="role"
                                                name="role"
                                                value={formData.role}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3.5 rounded-xl bg-background/80 backdrop-blur-sm border border-border text-primary focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 focus:bg-background transition-all cursor-pointer"
                                            >
                                                <option value="">Select your role</option>
                                                <option value="marketing">Marketing</option>
                                                <option value="sales">Sales</option>
                                                <option value="product">Product</option>
                                                <option value="engineering">Engineering</option>
                                                <option value="executive">Executive</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div className="group">
                                        <div className="flex items-center justify-between mb-2">
                                            <label htmlFor="message" className="block text-sm font-semibold text-primary group-focus-within:text-accent-primary transition-colors">
                                                Your Message *
                                            </label>
                                            <span className={`text-xs transition-colors ${formData.message.length > 1900 ? 'text-orange-400' : 'text-muted'}`}>
                                                {formData.message.length}/2000
                                            </span>
                                        </div>
                                        <div className="relative">
                                            <textarea
                                                id="message"
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                maxLength={2000}
                                                rows={5}
                                                className={`w-full px-4 py-3.5 rounded-xl bg-background/80 backdrop-blur-sm border text-primary placeholder:text-muted focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 focus:bg-background transition-all resize-none ${fieldErrors.message ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : 'border-border'}`}
                                                placeholder="Tell us how we can help you succeed..."
                                            />
                                            {fieldErrors.message && (
                                                <motion.p
                                                    initial={{ opacity: 0, y: -5 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    className="text-xs text-red-400 mt-1.5 flex items-center gap-1"
                                                >
                                                    <AlertCircle className="w-3 h-3" />
                                                    {fieldErrors.message}
                                                </motion.p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Submit */}
                                    <motion.button
                                        type="submit"
                                        disabled={isSubmitting}
                                        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                                        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                                        className="relative w-full py-4 rounded-xl bg-gradient-to-r from-accent-primary via-purple to-accent-primary bg-size-200 bg-pos-0 hover:bg-pos-100 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-accent-primary/30 hover:shadow-xl hover:shadow-accent-primary/40 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group"
                                    >
                                        {/* Shimmer Effect */}
                                        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                                        {isSubmitting ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                                Send Message
                                            </>
                                        )}
                                    </motion.button>
                                </form>
                            )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FAQ CTA */}
            <section className="py-24 px-6 relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-primary/5 to-transparent" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-accent-primary/10 to-purple/10 rounded-full blur-3xl" />

                <div className="max-w-4xl mx-auto text-center relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative group"
                    >
                        {/* Gradient Border Effect */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-primary via-purple to-accent-primary rounded-3xl opacity-20 group-hover:opacity-40 blur transition-opacity duration-500" />

                        {/* Card Content */}
                        <div className="relative liquid-glass p-12 md:p-16 rounded-3xl border border-border/50">
                            {/* Icon Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-accent-soft to-purple-soft text-accent-primary text-sm font-medium mb-6"
                            >
                                <MessageSquare className="w-4 h-4" />
                                Need Help?
                            </motion.div>

                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-4xl font-serif font-bold text-primary mb-4"
                            >
                                Looking for Quick Answers?
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="text-xl text-secondary mb-10 max-w-2xl mx-auto"
                            >
                                Check out our comprehensive FAQ section for instant answers to common questions about pricing, features, and implementation.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                            >
                                <motion.a
                                    href="/#faq"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-accent-primary via-purple to-accent-primary bg-size-200 bg-pos-0 hover:bg-pos-100 text-white font-semibold shadow-lg shadow-accent-primary/30 hover:shadow-xl hover:shadow-accent-primary/40 transition-all duration-500 group/btn relative overflow-hidden"
                                >
                                    {/* Shimmer Effect */}
                                    <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                                    <span className="relative">View FAQ</span>
                                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform relative" />
                                </motion.a>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
