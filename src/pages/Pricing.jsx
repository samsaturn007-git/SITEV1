import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Zap, Building2, ArrowRight, Shield, Sparkles, Award, Crown, Gem, Lock, CreditCard, Headphones, ChevronDown, BadgeCheck, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAppLoginUrl } from '../lib/app-url';

// Premium color palette
const premiumColors = {
    gold: '#C9A962',
    goldLight: '#E8D5A3',
    goldDark: '#A88B4A',
    platinum: '#E5E4E2',
    obsidian: '#0D0D0D',
    champagne: '#F7E7CE'
};

const plans = [
    {
        name: 'Growth',
        tagline: 'Perfect for growing businesses',
        description: 'Everything you need to scale your creator marketing',
        price: { monthly: 5000, yearly: 4000 },
        icon: Zap,
        iconGradient: 'from-[#4F46E5] to-[#7C3AED]',
        accentColor: '#7C3AED',
        features: [
            { text: 'Unlimited creator matching', included: true },
            { text: 'AI content brief generation', included: true },
            { text: '24/7 AI sales assistant', included: true },
            { text: 'Real-time analytics dashboard', included: true },
            { text: 'Priority email support', included: true },
            { text: 'Up to 50 active campaigns', included: true },
            { text: 'Custom integrations', included: false },
            { text: 'Dedicated account manager', included: false }
        ],
        cta: 'Start Free Trial',
        ctaLink: '/contact'
    },
    {
        name: 'Professional',
        tagline: 'For high-growth teams',
        description: 'Advanced features for scaling operations',
        price: { monthly: 15000, yearly: 12000 },
        icon: Crown,
        iconGradient: 'from-[#C9A962] to-[#E8D5A3]',
        accentColor: '#C9A962',
        popular: true,
        features: [
            { text: 'Everything in Growth, plus:', included: true, highlight: true },
            { text: 'Unlimited active campaigns', included: true },
            { text: 'Advanced AI optimization', included: true },
            { text: 'Custom workflow automation', included: true },
            { text: 'White-label reporting', included: true },
            { text: 'API access & webhooks', included: true },
            { text: 'Priority phone support', included: true },
            { text: 'Quarterly strategy reviews', included: true }
        ],
        cta: 'Start Free Trial',
        ctaLink: '/contact'
    },
    {
        name: 'Enterprise',
        tagline: 'For large organizations',
        description: 'Custom solutions tailored to your needs',
        price: { monthly: null, yearly: null },
        icon: Building2,
        iconGradient: 'from-[#E5E4E2] to-[#C0C0C0]',
        accentColor: '#E5E4E2',
        features: [
            { text: 'Everything in Professional, plus:', included: true, highlight: true },
            { text: 'Unlimited users & seats', included: true },
            { text: 'SSO & SAML authentication', included: true },
            { text: 'Custom SLA guarantees', included: true },
            { text: 'Dedicated success manager', included: true },
            { text: 'On-premise deployment option', included: true },
            { text: 'Custom AI model training', included: true },
            { text: '24/7 priority support', included: true }
        ],
        cta: 'Contact Sales',
        ctaLink: '/contact'
    }
];



const guarantees = [
    { icon: Shield, title: 'Secure Platform', description: 'End-to-end encryption and data protection built-in' },
    { icon: CreditCard, title: '30-Day Money Back', description: 'Full refund, no questions asked' },
    { icon: Lock, title: 'GDPR Compliant', description: 'Your data privacy is our priority' },
    { icon: Headphones, title: '24/7 Support', description: 'Real humans ready to help anytime' }
];



const faqs = [
    {
        q: 'Can I switch plans anytime?',
        a: 'Absolutely. Upgrade or downgrade your plan at any time with instant prorated billing. Your campaigns and data remain intact during transitions.'
    },
    {
        q: 'Is there a free trial available?',
        a: 'Yes! All plans include a 14-day free trial with full access to features. No credit card required to start exploring.'
    },
    {
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit cards, UPI, net banking, and wire transfers for enterprise clients. All payments are processed securely.'
    },
    {
        q: 'How secure is my data?',
        a: 'We comply with India\'s DPDP Act. All data is encrypted at rest and in transit for complete protection.'
    },
    {
        q: 'What kind of support is included?',
        a: 'All plans include email support with fast response times. Professional and Enterprise plans get priority phone support and dedicated account managers.'
    },
    {
        q: 'Can I cancel my subscription?',
        a: 'Yes, you can cancel anytime. If you\'re not satisfied within the first 30 days, we\'ll provide a full refund, no questions asked.'
    }
];



export default function Pricing() {
    const [billing, setBilling] = useState('yearly');
    const [openFaq, setOpenFaq] = useState(null);
    const [hoveredPlan, setHoveredPlan] = useState(null);
    const appLoginUrl = getAppLoginUrl();

    return (
        <div className="min-h-screen bg-background relative overflow-hidden">
            {/* Premium Background Elements */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[120px] animate-drift" style={{ background: 'rgba(201, 169, 98, 0.03)' }} />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple/3 rounded-full blur-[100px] animate-drift-slow" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px]" style={{ background: 'rgba(201, 169, 98, 0.02)' }} />
            </div>

            {/* Premium Hero Section */}
            <section className="relative pt-28 pb-16 px-6 overflow-hidden">
                <div className="max-w-5xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        className="space-y-6"
                    >
                        {/* Premium Badge */}
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full backdrop-blur-sm"
                            style={{
                                background: 'linear-gradient(90deg, rgba(201, 169, 98, 0.1) 0%, rgba(124, 58, 237, 0.08) 50%, rgba(201, 169, 98, 0.1) 100%)',
                                border: '1px solid rgba(201, 169, 98, 0.2)'
                            }}
                        >
                            <Gem className="w-4 h-4 text-[#C9A962]" />
                            <span className="text-sm font-medium text-primary">Premium AI-Powered Platform</span>
                        </motion.div>

                        {/* Main Headline */}
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary font-heading leading-tight">
                            Invest in{' '}
                            <span className="relative inline-block">
                                <span className="gradient-text-animated">Growth</span>
                                <motion.div
                                    className="absolute -bottom-2 left-0 right-0 h-1 rounded-full"
                                    style={{
                                        background: 'linear-gradient(90deg, #C9A962, #E8D5A3, #C9A962)'
                                    }}
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ delay: 0.8, duration: 0.6 }}
                                />
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-secondary max-w-2xl mx-auto leading-relaxed">
                            Premium AI-powered creator marketing that delivers measurable results. 
                            <span className="text-primary font-medium"> Choose the plan that fits your ambitions.</span>
                        </p>

                        {/* Trust Indicators Row */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.5 }}
                            className="flex flex-wrap justify-center items-center gap-6 pt-4"
                        >
                            <div className="flex items-center gap-2 text-sm text-muted">
                                <Shield className="w-4 h-4 text-[#C9A962]" />
                                <span>Secure Platform</span>
                            </div>
                            <div className="w-px h-4 bg-border hidden sm:block" />
                            <div className="flex items-center gap-2 text-sm text-muted">
                                <BadgeCheck className="w-4 h-4 text-[#C9A962]" />
                                <span>GDPR Compliant</span>
                            </div>
                            <div className="w-px h-4 bg-border hidden sm:block" />
                            <div className="flex items-center gap-2 text-sm text-muted">
                                <Lock className="w-4 h-4 text-[#C9A962]" />
                                <span>Encrypted & Secure</span>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Billing Toggle */}
            <section className="py-8 px-6 relative z-10">
                <div className="max-w-7xl mx-auto flex flex-col items-center gap-4">
                    <div 
                        className="relative inline-flex items-center gap-1 p-1.5 rounded-2xl shadow-lg"
                        style={{
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(20, 20, 20, 0.9) 100%)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            backdropFilter: 'blur(12px)'
                        }}
                    >
                        <button
                            onClick={() => setBilling('monthly')}
                            className={`relative px-8 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                                billing === 'monthly'
                                    ? 'text-primary'
                                    : 'text-muted hover:text-secondary'
                            }`}
                        >
                            {billing === 'monthly' && (
                                <motion.div
                                    layoutId="billingToggle"
                                    className="absolute inset-0 rounded-xl shadow-md"
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(201, 169, 98, 0.15) 0%, rgba(20, 20, 20, 0.95) 100%)',
                                        border: '1px solid rgba(201, 169, 98, 0.3)'
                                    }}
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <span className="relative z-10">Monthly</span>
                        </button>
                        <button
                            onClick={() => setBilling('yearly')}
                            className={`relative px-8 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                                billing === 'yearly'
                                    ? 'text-primary'
                                    : 'text-muted hover:text-secondary'
                            }`}
                        >
                            {billing === 'yearly' && (
                                <motion.div
                                    layoutId="billingToggle"
                                    className="absolute inset-0 rounded-xl shadow-md"
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(201, 169, 98, 0.15) 0%, rgba(20, 20, 20, 0.95) 100%)',
                                        border: '1px solid rgba(201, 169, 98, 0.3)'
                                    }}
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <span className="relative z-10">Annual</span>
                        </button>
                    </div>
                    
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-2"
                    >
                        <div 
                            className="px-3 py-1 rounded-full"
                            style={{
                                background: 'rgba(201, 169, 98, 0.1)',
                                border: '1px solid rgba(201, 169, 98, 0.2)'
                            }}
                        >
                            <span className="text-xs font-semibold text-[#C9A962]">Save 20% with annual billing</span>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Premium Pricing Cards */}
            <section className="py-12 px-6 relative z-10">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
                        {plans.map((plan, idx) => (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                onMouseEnter={() => setHoveredPlan(plan.name)}
                                onMouseLeave={() => setHoveredPlan(null)}
                                className={`relative group ${plan.popular ? 'lg:-mt-6 lg:mb-6' : ''}`}
                            >
                                {/* Popular Badge */}
                                {plan.popular && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                        className="absolute -top-5 left-0 right-0 flex justify-center z-30"
                                    >
                                        <div className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-[#C9A962] via-[#E8D5A3] to-[#C9A962] text-[#1a1a1a] text-xs font-bold rounded-full shadow-xl shadow-[#C9A962]/25">
                                            <Crown className="w-4 h-4" />
                                            <span>RECOMMENDED</span>
                                        </div>
                                    </motion.div>
                                )}

                                {/* Liquid Glass Card Container */}
                                <div className={`relative h-full rounded-3xl overflow-hidden transition-all duration-500 group-hover:translate-y-[-4px] group-hover:scale-[1.02] ${
                                    plan.popular
                                        ? 'liquid-glass-card-premium'
                                        : 'liquid-glass-card'
                                }`}
                                style={{
                                    background: plan.popular 
                                        ? 'linear-gradient(135deg, rgba(201, 169, 98, 0.15) 0%, rgba(20, 20, 20, 0.95) 30%, rgba(20, 20, 20, 0.98) 70%, rgba(147, 51, 234, 0.1) 100%)'
                                        : 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(20, 20, 20, 0.9) 100%)',
                                    backdropFilter: 'blur(24px) saturate(150%)',
                                    WebkitBackdropFilter: 'blur(24px) saturate(150%)',
                                    border: plan.popular 
                                        ? '1px solid rgba(201, 169, 98, 0.3)' 
                                        : '1px solid rgba(255, 255, 255, 0.08)',
                                    boxShadow: plan.popular 
                                        ? '0 8px 32px -4px rgba(201, 169, 98, 0.2), inset 0 1px 0 0 rgba(255, 255, 255, 0.1), 0 0 80px -20px rgba(201, 169, 98, 0.15)'
                                        : '0 8px 32px -4px rgba(0, 0, 0, 0.3), inset 0 1px 0 0 rgba(255, 255, 255, 0.05)'
                                }}>
                                    
                                    {/* Glass Shine Effect */}
                                    <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                                        <div className="absolute top-0 left-0 bottom-0 w-px bg-gradient-to-b from-white/10 via-transparent to-transparent" />
                                    </div>

                                    {/* Premium Glow for Popular */}
                                    {plan.popular && (
                                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-[#C9A962]/10 via-transparent to-purple/5 pointer-events-none" />
                                    )}

                                    {/* Hover Glow Effect */}
                                    <motion.div 
                                        className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                                        style={{
                                            background: plan.popular
                                                ? 'radial-gradient(circle at 50% 0%, rgba(201, 169, 98, 0.15) 0%, transparent 60%)'
                                                : 'radial-gradient(circle at 50% 0%, rgba(255, 255, 255, 0.05) 0%, transparent 60%)'
                                        }}
                                    />

                                    {/* Card Content */}
                                    <div className="relative p-8 lg:p-10">
                                        {/* Icon & Header */}
                                        <div className="flex items-start justify-between mb-6">
                                            <div>
                                                <div 
                                                    className="inline-flex p-3 rounded-2xl mb-4 shadow-lg"
                                                    style={{
                                                        background: plan.popular 
                                                            ? 'linear-gradient(135deg, #C9A962 0%, #E8D5A3 100%)'
                                                            : `linear-gradient(135deg, ${plan.accentColor}33 0%, ${plan.accentColor}22 100%)`,
                                                        border: plan.popular ? 'none' : `1px solid ${plan.accentColor}33`
                                                    }}
                                                >
                                                    <plan.icon 
                                                        className="w-6 h-6" 
                                                        strokeWidth={2}
                                                        style={{ color: plan.popular ? '#0D0D0D' : plan.accentColor }}
                                                    />
                                                </div>
                                                <h3 className="text-2xl font-bold text-primary font-heading">{plan.name}</h3>
                                                <p className="text-sm text-secondary mt-1">{plan.tagline}</p>
                                            </div>
                                        </div>

                                        {/* Description */}
                                        <p className="text-sm text-muted mb-6 min-h-[40px]">{plan.description}</p>

                                        {/* Price */}
                                        <div className="mb-8">
                                            {plan.price.monthly ? (
                                                <div className="flex items-baseline gap-1">
                                                    <span className="text-lg text-muted">₹</span>
                                                    <motion.span 
                                                        key={billing}
                                                        initial={{ opacity: 0, y: -10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        className="text-5xl font-bold text-primary font-heading"
                                                    >
                                                        {billing === 'monthly' 
                                                            ? plan.price.monthly.toLocaleString() 
                                                            : plan.price.yearly.toLocaleString()
                                                        }
                                                    </motion.span>
                                                    <span className="text-muted ml-1">/month</span>
                                                </div>
                                            ) : (
                                                <div className="flex items-baseline gap-2">
                                                    <span className="text-4xl font-bold text-primary font-heading">Custom</span>
                                                </div>
                                            )}
                                            {billing === 'yearly' && plan.price.yearly && (
                                                <p className="text-xs text-green mt-2 flex items-center gap-1">
                                                    <TrendingUp className="w-3 h-3" />
                                                    Save ₹{((plan.price.monthly - plan.price.yearly) * 12).toLocaleString()}/year
                                                </p>
                                            )}
                                            {!plan.price.monthly && (
                                                <p className="text-sm text-muted mt-2">Tailored to your requirements</p>
                                            )}
                                        </div>

                                        {/* CTA Button */}
                                        <Link
                                            to={plan.ctaLink}
                                            className="group/btn block w-full text-center py-4 px-6 rounded-2xl font-semibold transition-all duration-300 mb-8"
                                            style={plan.popular ? {
                                                background: 'linear-gradient(135deg, #C9A962 0%, #E8D5A3 50%, #C9A962 100%)',
                                                color: '#0D0D0D',
                                                boxShadow: '0 8px 32px -4px rgba(201, 169, 98, 0.4)'
                                            } : {
                                                background: 'transparent',
                                                border: '2px solid rgba(255, 255, 255, 0.1)',
                                                color: '#fff'
                                            }}
                                            onMouseEnter={(e) => {
                                                if (!plan.popular) {
                                                    e.currentTarget.style.borderColor = 'rgba(201, 169, 98, 0.5)';
                                                    e.currentTarget.style.background = 'rgba(201, 169, 98, 0.05)';
                                                }
                                            }}
                                            onMouseLeave={(e) => {
                                                if (!plan.popular) {
                                                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                                                    e.currentTarget.style.background = 'transparent';
                                                }
                                            }}
                                        >
                                            <span className="flex items-center justify-center gap-2">
                                                {plan.cta}
                                                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                                            </span>
                                        </Link>

                                        {/* Trial Info */}
                                        {plan.price.monthly && (
                                            <p className="text-xs text-center text-muted mb-8">
                                                14-day free trial • No credit card required
                                            </p>
                                        )}

                                        {/* Features List */}
                                        <div className="space-y-4">
                                            {plan.features.map((feature, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: (idx * 0.1) + (i * 0.03), duration: 0.4 }}
                                                    className="flex items-start gap-3"
                                                >
                                                    {feature.included ? (
                                                        <div 
                                                            className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                                                            style={{
                                                                background: feature.highlight && plan.popular
                                                                    ? 'rgba(201, 169, 98, 0.2)'
                                                                    : feature.highlight 
                                                                        ? `${plan.accentColor}33`
                                                                        : 'rgba(34, 197, 94, 0.2)'
                                                            }}
                                                        >
                                                            <Check 
                                                                className="w-3 h-3" 
                                                                strokeWidth={3}
                                                                style={{
                                                                    color: feature.highlight && plan.popular
                                                                        ? '#C9A962'
                                                                        : feature.highlight
                                                                            ? plan.accentColor
                                                                            : '#22c55e'
                                                                }}
                                                            />
                                                        </div>
                                                    ) : (
                                                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-muted/20 flex items-center justify-center mt-0.5">
                                                            <div className="w-2 h-0.5 bg-muted/50 rounded-full" />
                                                        </div>
                                                    )}
                                                    <span 
                                                        className="text-sm"
                                                        style={{
                                                            color: feature.highlight && plan.popular
                                                                ? '#C9A962'
                                                                : feature.highlight
                                                                    ? plan.accentColor
                                                                    : feature.included
                                                                        ? '#a1a1aa'
                                                                        : '#71717a',
                                                            fontWeight: feature.highlight ? 500 : 400
                                                        }}
                                                    >
                                                        {feature.text}
                                                    </span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust & Security Section */}
            <section className="py-20 px-6 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div 
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                            style={{
                                background: 'rgba(201, 169, 98, 0.1)',
                                border: '1px solid rgba(201, 169, 98, 0.2)'
                            }}
                        >
                            <Shield className="w-4 h-4 text-[#C9A962]" />
                            <span className="text-sm font-medium text-[#C9A962]">Your Data, Protected</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary font-heading mb-4">
                            Your Trust is Our Priority
                        </h2>
                        <p className="text-lg text-secondary max-w-2xl mx-auto">
                            We maintain the highest standards of security and compliance to protect your business
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {guarantees.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="group p-6 rounded-2xl backdrop-blur-sm transition-all duration-300 hover:shadow-lg"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(20, 20, 20, 0.8) 100%)',
                                    border: '1px solid rgba(255, 255, 255, 0.08)',
                                    backdropFilter: 'blur(12px)'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = 'rgba(201, 169, 98, 0.3)';
                                    e.currentTarget.style.boxShadow = '0 8px 32px -4px rgba(201, 169, 98, 0.1)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                <div 
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                                    style={{
                                        background: 'linear-gradient(135deg, rgba(201, 169, 98, 0.1) 0%, rgba(201, 169, 98, 0.05) 100%)',
                                        border: '1px solid rgba(201, 169, 98, 0.15)'
                                    }}
                                >
                                    <item.icon className="w-7 h-7 text-[#C9A962]" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-lg font-semibold text-primary mb-2">{item.title}</h3>
                                <p className="text-sm text-muted">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 px-6 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div 
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                            style={{
                                background: 'rgba(124, 58, 237, 0.1)',
                                border: '1px solid rgba(124, 58, 237, 0.2)'
                            }}
                        >
                            <Sparkles className="w-4 h-4 text-purple" />
                            <span className="text-sm font-medium text-purple">Got Questions?</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary font-heading mb-4">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-lg text-secondary max-w-2xl mx-auto">
                            Everything you need to know about our plans and pricing
                        </p>
                    </motion.div>

                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05, duration: 0.4 }}
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full text-left p-6 rounded-2xl transition-all duration-300"
                                    style={{
                                        background: openFaq === i 
                                            ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(20, 20, 20, 0.95) 100%)'
                                            : 'linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(20, 20, 20, 0.8) 100%)',
                                        border: openFaq === i 
                                            ? '1px solid rgba(201, 169, 98, 0.3)'
                                            : '1px solid rgba(255, 255, 255, 0.08)',
                                        boxShadow: openFaq === i ? '0 8px 32px -4px rgba(201, 169, 98, 0.1)' : 'none'
                                    }}
                                >
                                    <div className="flex items-center justify-between gap-4">
                                        <h3 
                                            className="font-semibold text-lg transition-colors"
                                            style={{ color: openFaq === i ? '#C9A962' : '#fff' }}
                                        >
                                            {faq.q}
                                        </h3>
                                        <motion.div
                                            animate={{ rotate: openFaq === i ? 180 : 0 }}
                                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                            className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                                            style={{
                                                background: openFaq === i ? 'rgba(201, 169, 98, 0.2)' : 'rgba(255, 255, 255, 0.05)'
                                            }}
                                        >
                                            <ChevronDown 
                                                className="w-5 h-5 transition-colors"
                                                style={{ color: openFaq === i ? '#C9A962' : '#71717a' }}
                                            />
                                        </motion.div>
                                    </div>
                                    <AnimatePresence>
                                        {openFaq === i && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                                                className="overflow-hidden"
                                            >
                                                <p className="text-secondary mt-4 leading-relaxed pr-12">
                                                    {faq.a}
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Premium CTA Section */}
            <section className="py-20 px-6 relative z-10">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="relative rounded-3xl overflow-hidden"
                        style={{
                            background: 'linear-gradient(135deg, #0D0D0D 0%, #1a1a1a 50%, #0D0D0D 100%)',
                            border: '1px solid rgba(201, 169, 98, 0.3)'
                        }}
                    >
                        {/* Premium Gold Accents */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(201,169,98,0.15),transparent_50%)]" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(147,51,234,0.1),transparent_50%)]" />
                        
                        {/* Glass shine */}
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A962]/50 to-transparent" />

                        {/* Content */}
                        <div className="relative z-10 p-12 md:p-16 text-center">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border backdrop-blur-sm mb-8"
                                style={{
                                    background: 'rgba(201, 169, 98, 0.1)',
                                    borderColor: 'rgba(201, 169, 98, 0.3)'
                                }}
                            >
                                <Gem className="w-4 h-4 text-[#C9A962]" />
                                <span className="text-sm font-medium text-[#C9A962]">Start Your Journey</span>
                            </motion.div>

                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 font-heading">
                                Ready to Transform Your<br />Creator Marketing?
                            </h2>
                            
                            <p className="text-white/70 text-lg mb-10 max-w-2xl mx-auto">
                                Experience the future of AI-powered creator partnerships. 
                                Start your 14-day free trial today—no credit card required.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                                <a
                                    href={appLoginUrl}
                                    className="group px-8 py-4 rounded-2xl font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                                    style={{
                                        background: 'linear-gradient(135deg, #C9A962 0%, #E8D5A3 50%, #C9A962 100%)',
                                        color: '#0D0D0D',
                                        boxShadow: '0 8px 32px -4px rgba(201, 169, 98, 0.4)'
                                    }}
                                >
                                    Start Free Trial
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </a>
                                <Link
                                    to="/contact"
                                    className="px-8 py-4 backdrop-blur-sm text-white border rounded-2xl font-semibold hover:bg-white/5 transition-all duration-300"
                                    style={{
                                        borderColor: 'rgba(255, 255, 255, 0.2)'
                                    }}
                                >
                                    Schedule a Demo
                                </Link>
                            </div>

                            {/* Trust Footer */}
                            <div className="flex flex-wrap justify-center items-center gap-6 text-white/50 text-sm">
                                <div className="flex items-center gap-2">
                                    <Check className="w-4 h-4 text-[#C9A962]" />
                                    <span>14-day free trial</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Check className="w-4 h-4 text-[#C9A962]" />
                                    <span>No credit card required</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Check className="w-4 h-4 text-[#C9A962]" />
                                    <span>Cancel anytime</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Money-Back Guarantee Footer */}
            <section className="py-16 px-6 relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center"
                    >
                        <div 
                            className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                            style={{
                                background: 'linear-gradient(135deg, rgba(201, 169, 98, 0.1) 0%, rgba(201, 169, 98, 0.05) 100%)',
                                border: '1px solid rgba(201, 169, 98, 0.2)'
                            }}
                        >
                            <Award className="w-10 h-10 text-[#C9A962]" strokeWidth={1.5} />
                        </div>
                        <h3 className="text-xl font-semibold text-primary mb-3">30-Day Money-Back Guarantee</h3>
                        <p className="text-muted max-w-xl">
                            Not satisfied? Get a full refund within 30 days, no questions asked. 
                            We're confident you'll love Equator, but if it's not the right fit, we've got you covered.
                        </p>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
