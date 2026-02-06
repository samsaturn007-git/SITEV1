import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Sparkles, Zap, Building2, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/ui/PageHeader';

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
};

const plans = [
    {
        name: 'Starter',
        description: 'Perfect for individuals and small teams getting started.',
        price: { monthly: 49, yearly: 39 },
        icon: Sparkles,
        color: 'from-blue-500 to-cyan-500',
        popular: false,
        features: [
            { name: '50,000 words/month', included: true },
            { name: '1 user seat', included: true },
            { name: '50+ templates', included: true },
            { name: 'Browser extension', included: true },
            { name: 'Basic brand voice', included: true },
            { name: 'Email support', included: true },
            { name: 'Custom workflows', included: false },
            { name: 'API access', included: false },
            { name: 'Team collaboration', included: false },
            { name: 'Advanced analytics', included: false }
        ]
    },
    {
        name: 'Professional',
        description: 'For growing teams that need more power and flexibility.',
        price: { monthly: 99, yearly: 79 },
        icon: Zap,
        color: 'from-pink-500 to-purple-500',
        popular: true,
        features: [
            { name: 'Unlimited words', included: true },
            { name: '5 user seats', included: true },
            { name: '100+ templates', included: true },
            { name: 'Browser extension', included: true },
            { name: 'Advanced brand voice', included: true },
            { name: 'Priority support', included: true },
            { name: 'Custom workflows', included: true },
            { name: 'API access', included: true },
            { name: 'Team collaboration', included: true },
            { name: 'Advanced analytics', included: false }
        ]
    },
    {
        name: 'Enterprise',
        description: 'For large organizations with custom requirements.',
        price: { monthly: null, yearly: null },
        icon: Building2,
        color: 'from-orange-500 to-amber-500',
        popular: false,
        features: [
            { name: 'Unlimited everything', included: true },
            { name: 'Unlimited seats', included: true },
            { name: 'Custom templates', included: true },
            { name: 'SSO & SAML', included: true },
            { name: 'Custom brand voice AI', included: true },
            { name: 'Dedicated success manager', included: true },
            { name: 'Custom workflows', included: true },
            { name: 'Full API access', included: true },
            { name: 'Advanced collaboration', included: true },
            { name: 'Enterprise analytics', included: true }
        ]
    }
];

const comparisonFeatures = [
    { category: 'Content Generation', features: ['Words per month', 'Templates', 'Brand Voice', 'Custom Workflows'] },
    { category: 'Collaboration', features: ['Team Seats', 'Real-time Editing', 'Comments', 'Version History'] },
    { category: 'Integrations', features: ['Browser Extension', 'API Access', 'Zapier', 'Custom Integrations'] },
    { category: 'Security', features: ['SOC 2 Type II', 'SSO/SAML', 'Data Encryption', 'Custom Data Retention'] },
    { category: 'Support', features: ['Email Support', 'Priority Support', 'Dedicated CSM', 'SLA'] }
];

const pricingFAQs = [
    {
        question: 'Can I switch plans at any time?',
        answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate any differences.'
    },
    {
        question: 'What counts as a "word"?',
        answer: 'Words are counted based on the AI-generated output. Your inputs and prompts don\'t count toward your word limit.'
    },
    {
        question: 'Do you offer a free trial?',
        answer: 'Yes! All plans come with a 7-day free trial. No credit card required to start.'
    },
    {
        question: 'What happens if I exceed my word limit?',
        answer: 'We\'ll notify you when you\'re approaching your limit. You can upgrade your plan or purchase additional words as needed.'
    },
    {
        question: 'Is there a discount for annual billing?',
        answer: 'Yes! Save 20% when you choose annual billing on any plan.'
    },
    {
        question: 'Do you offer discounts for non-profits?',
        answer: 'Yes! We offer special pricing for qualified non-profit organizations. Contact our sales team to learn more.'
    }
];

export default function Pricing() {
    const [billingCycle, setBillingCycle] = useState('monthly');
    const [expandedFAQ, setExpandedFAQ] = useState(null);

    return (
        <div className="min-h-screen">
            <PageHeader
                title="Simple, Transparent Pricing"
                subtitle="Choose the plan that's right for your team. All plans include a 7-day free trial."
                breadcrumbs={[
                    { label: 'Home', href: '/' },
                    { label: 'Pricing', href: '/pricing' }
                ]}
            />

            {/* Billing Toggle */}
            <section className="pt-8 pb-16 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center justify-center gap-4">
                        <span className={`text-lg font-medium ${billingCycle === 'monthly' ? 'text-primary' : 'text-muted'}`}>
                            Monthly
                        </span>
                        <button
                            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                            className="relative w-16 h-8 rounded-full bg-surface border border-border transition-colors"
                        >
                            <motion.div
                                className="absolute top-1 w-6 h-6 rounded-full bg-gradient-to-r from-accent-primary to-purple"
                                animate={{ left: billingCycle === 'monthly' ? '4px' : '34px' }}
                                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                            />
                        </button>
                        <span className={`text-lg font-medium ${billingCycle === 'yearly' ? 'text-primary' : 'text-muted'}`}>
                            Yearly
                        </span>
                        <span className="ml-2 px-3 py-1 rounded-full bg-green-soft text-green text-sm font-medium">
                            Save 20%
                        </span>
                    </div>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="pb-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8">
                        {plans.map((plan, index) => (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className={`relative rounded-3xl p-8 ${plan.popular
                                        ? 'bg-gradient-to-br from-accent-primary/10 to-purple/10 border-2 border-accent-primary'
                                        : 'bg-surface border border-border'
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                        <span className="px-4 py-2 rounded-full bg-gradient-to-r from-accent-primary to-purple text-white text-sm font-bold">
                                            Most Popular
                                        </span>
                                    </div>
                                )}

                                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-6`}>
                                    <plan.icon className="w-7 h-7 text-white" />
                                </div>

                                <h3 className="text-2xl font-bold text-primary mb-2">{plan.name}</h3>
                                <p className="text-secondary text-sm mb-6">{plan.description}</p>

                                <div className="mb-8">
                                    {plan.price.monthly ? (
                                        <div className="flex items-baseline gap-2">
                                            <span className="text-5xl font-bold text-primary">
                                                ${billingCycle === 'monthly' ? plan.price.monthly : plan.price.yearly}
                                            </span>
                                            <span className="text-muted">/month</span>
                                        </div>
                                    ) : (
                                        <div className="text-3xl font-bold text-primary">Custom Pricing</div>
                                    )}
                                    {billingCycle === 'yearly' && plan.price.yearly && (
                                        <p className="text-sm text-green mt-2">
                                            Billed annually (${plan.price.yearly * 12}/year)
                                        </p>
                                    )}
                                </div>

                                <Link
                                    to="/contact"
                                    className={`block w-full py-4 rounded-xl font-semibold text-center transition-all duration-300 mb-8 ${plan.popular
                                            ? 'bg-gradient-to-r from-accent-primary to-purple text-white hover:shadow-lg hover:shadow-accent-primary/25'
                                            : 'bg-background border border-border text-primary hover:border-accent-primary'
                                        }`}
                                >
                                    {plan.price.monthly ? 'Start Free Trial' : 'Contact Sales'}
                                </Link>

                                <ul className="space-y-4">
                                    {plan.features.map((feature) => (
                                        <li key={feature.name} className="flex items-center gap-3">
                                            {feature.included ? (
                                                <div className="w-5 h-5 rounded-full bg-green-soft flex items-center justify-center">
                                                    <Check className="w-3 h-3 text-green" />
                                                </div>
                                            ) : (
                                                <div className="w-5 h-5 rounded-full bg-surface flex items-center justify-center">
                                                    <X className="w-3 h-3 text-muted" />
                                                </div>
                                            )}
                                            <span className={feature.included ? 'text-primary' : 'text-muted'}>
                                                {feature.name}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Feature Comparison Table */}
            <section className="py-24 px-6 bg-surface/50">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                            Compare All Features
                        </h2>
                        <p className="text-xl text-secondary">
                            A detailed breakdown of what's included in each plan.
                        </p>
                    </motion.div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-border">
                                    <th className="text-left py-4 px-6 text-primary font-semibold">Feature</th>
                                    {plans.map((plan) => (
                                        <th key={plan.name} className="text-center py-4 px-6">
                                            <span className={`font-semibold ${plan.popular ? 'text-accent-primary' : 'text-primary'}`}>
                                                {plan.name}
                                            </span>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {comparisonFeatures.map((category) => (
                                    <>
                                        <tr key={category.category} className="bg-background/50">
                                            <td colSpan={4} className="py-3 px-6 font-bold text-primary text-sm uppercase tracking-wider">
                                                {category.category}
                                            </td>
                                        </tr>
                                        {category.features.map((feature) => (
                                            <tr key={feature} className="border-b border-border/50">
                                                <td className="py-4 px-6 text-secondary">{feature}</td>
                                                <td className="py-4 px-6 text-center">
                                                    <Check className="w-5 h-5 text-green mx-auto" />
                                                </td>
                                                <td className="py-4 px-6 text-center">
                                                    <Check className="w-5 h-5 text-green mx-auto" />
                                                </td>
                                                <td className="py-4 px-6 text-center">
                                                    <Check className="w-5 h-5 text-green mx-auto" />
                                                </td>
                                            </tr>
                                        ))}
                                    </>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Pricing FAQ */}
            <section className="py-24 px-6">
                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-soft border border-accent-primary/20 text-accent-primary text-sm font-medium mb-6">
                            <HelpCircle className="w-4 h-4" />
                            FAQ
                        </span>
                        <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                            Pricing Questions
                        </h2>
                    </motion.div>

                    <div className="space-y-4">
                        {pricingFAQs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="border border-border rounded-2xl overflow-hidden"
                            >
                                <button
                                    onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-surface/50 transition-colors"
                                >
                                    <span className="font-semibold text-primary">{faq.question}</span>
                                    <motion.div
                                        animate={{ rotate: expandedFAQ === index ? 45 : 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <ArrowRight className="w-5 h-5 text-muted" />
                                    </motion.div>
                                </button>
                                <motion.div
                                    initial={false}
                                    animate={{
                                        height: expandedFAQ === index ? 'auto' : 0,
                                        opacity: expandedFAQ === index ? 1 : 0
                                    }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden"
                                >
                                    <p className="px-6 pb-6 text-secondary">{faq.answer}</p>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Enterprise CTA */}
            <section className="py-24 px-6 bg-gradient-to-br from-surface to-background">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="liquid-glass p-12 rounded-3xl"
                    >
                        <Building2 className="w-16 h-16 text-accent-primary mx-auto mb-6" />
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
                            Need a Custom Solution?
                        </h2>
                        <p className="text-xl text-secondary mb-8 max-w-2xl mx-auto">
                            Our enterprise team can build a custom package that fits your organization's unique needs, including advanced security, custom integrations, and dedicated support.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-accent-primary to-purple text-white font-semibold hover:shadow-lg hover:shadow-accent-primary/25 transition-all duration-300"
                        >
                            Contact Enterprise Sales <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
