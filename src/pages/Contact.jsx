import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, Headphones, Handshake, ArrowRight, Send, CheckCircle, AlertCircle } from 'lucide-react';
import PageHeader from '../components/ui/PageHeader';
import { supabase } from '../lib/supabase';

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
};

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

const offices = [
    {
        city: 'San Francisco',
        address: '100 Market Street, Suite 400',
        country: 'United States',
        phone: '+1 (415) 555-0123'
    },
    {
        city: 'New York',
        address: '350 5th Avenue, Floor 20',
        country: 'United States',
        phone: '+1 (212) 555-0456'
    },
    {
        city: 'London',
        address: '1 Canada Square, Canary Wharf',
        country: 'United Kingdom',
        phone: '+44 20 7946 0958'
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
            setError('Something went wrong. Please try again or email us at hello@equator.ai');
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
            <section className="py-16 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8">
                        {contactOptions.map((option, index) => (
                            <motion.div
                                key={option.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group p-8 rounded-3xl border border-border bg-surface/50 hover:border-accent-primary/30 transition-all duration-300 cursor-pointer"
                            >
                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${option.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    <option.icon className="w-7 h-7 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-primary mb-3">{option.title}</h3>
                                <p className="text-secondary mb-6">{option.description}</p>
                                <span className="inline-flex items-center gap-2 text-accent-primary font-medium group-hover:gap-3 transition-all">
                                    {option.action} <ArrowRight className="w-4 h-4" />
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-24 px-6 bg-surface/50 relative">
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="max-w-7xl mx-auto relative">
                    <div className="grid lg:grid-cols-2 gap-16">
                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-serif font-bold text-primary mb-6">
                                Send Us a Message
                            </h2>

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
                                        <label className="block text-sm font-medium text-primary mb-3">
                                            What can we help you with?
                                        </label>
                                        <div className="grid grid-cols-3 gap-3">
                                            {['sales', 'support', 'partnership'].map((type) => (
                                                <button
                                                    key={type}
                                                    type="button"
                                                    onClick={() => setFormData(prev => ({ ...prev, type }))}
                                                    className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${formData.type === type
                                                        ? 'border-accent-primary bg-accent-soft text-accent-primary'
                                                        : 'border-border text-secondary hover:border-accent-primary/50'
                                                        }`}
                                                >
                                                    {type.charAt(0).toUpperCase() + type.slice(1)}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Name & Email Row */}
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className={`w-full px-4 py-3 rounded-xl bg-background border text-primary placeholder:text-muted focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-colors ${fieldErrors.name ? 'border-red-400' : 'border-border'}`}
                                                placeholder="John Doe"
                                            />
                                            {fieldErrors.name && (
                                                <p className="text-sm text-red-400 mt-1">{fieldErrors.name}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
                                                Work Email *
                                            </label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className={`w-full px-4 py-3 rounded-xl bg-background border text-primary placeholder:text-muted focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-colors ${fieldErrors.email ? 'border-red-400' : 'border-border'}`}
                                                placeholder="john@company.com"
                                            />
                                            {fieldErrors.email && (
                                                <p className="text-sm text-red-400 mt-1">{fieldErrors.email}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Company & Role Row */}
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="company" className="block text-sm font-medium text-primary mb-2">
                                                Company
                                            </label>
                                            <input
                                                type="text"
                                                id="company"
                                                name="company"
                                                value={formData.company}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-primary placeholder:text-muted focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-colors"
                                                placeholder="Acme Inc."
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="role" className="block text-sm font-medium text-primary mb-2">
                                                Your Role
                                            </label>
                                            <select
                                                id="role"
                                                name="role"
                                                value={formData.role}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-primary focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-colors"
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
                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
                                            Your Message * ({formData.message.length}/2000)
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            maxLength={2000}
                                            rows={5}
                                            className={`w-full px-4 py-3 rounded-xl bg-background border text-primary placeholder:text-muted focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-colors resize-none ${fieldErrors.message ? 'border-red-400' : 'border-border'}`}
                                            placeholder="Tell us how we can help..."
                                        />
                                        {fieldErrors.message && (
                                            <p className="text-sm text-red-400 mt-1">{fieldErrors.message}</p>
                                        )}
                                    </div>

                                    {/* Submit */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-primary to-purple text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent-primary/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-5 h-5" />
                                                Send Message
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl font-serif font-bold text-primary mb-6">
                                Other Ways to Reach Us
                            </h2>

                            {/* Direct Contact */}
                            <div className="space-y-6 mb-12">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-accent-soft flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-6 h-6 text-accent-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-primary mb-1">Email Us</h3>
                                        <p className="text-secondary">hello@equator.ai</p>
                                        <p className="text-secondary">support@equator.ai</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-purple-soft flex items-center justify-center flex-shrink-0">
                                        <Phone className="w-6 h-6 text-purple" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-primary mb-1">Call Us</h3>
                                        <p className="text-secondary">+1 (888) 123-4567</p>
                                        <p className="text-muted text-sm">Mon-Fri, 9am-6pm PST</p>
                                    </div>
                                </div>
                            </div>

                            {/* Office Locations */}
                            <h3 className="text-xl font-bold text-primary mb-6">Our Offices</h3>
                            <div className="space-y-6">
                                {offices.map((office) => (
                                    <div
                                        key={office.city}
                                        className="p-6 rounded-2xl border border-border bg-background/50 hover:border-accent-primary/30 transition-all"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-teal-soft flex items-center justify-center flex-shrink-0">
                                                <MapPin className="w-5 h-5 text-teal" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-primary mb-1">{office.city}</h4>
                                                <p className="text-secondary text-sm">{office.address}</p>
                                                <p className="text-secondary text-sm">{office.country}</p>
                                                <p className="text-muted text-sm mt-2">{office.phone}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FAQ CTA */}
            <section className="py-24 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="liquid-glass p-12 rounded-3xl"
                    >
                        <h2 className="text-3xl font-serif font-bold text-primary mb-4">
                            Looking for Quick Answers?
                        </h2>
                        <p className="text-xl text-secondary mb-8">
                            Check out our FAQ section for answers to common questions.
                        </p>
                        <a
                            href="/#faq"
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-accent-primary to-purple text-white font-semibold hover:shadow-lg hover:shadow-accent-primary/25 transition-all duration-300"
                        >
                            View FAQ <ArrowRight className="w-5 h-5" />
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
