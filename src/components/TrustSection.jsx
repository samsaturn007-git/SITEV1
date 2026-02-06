import { motion } from 'framer-motion';
import { Shield, Lock, Server, Globe2, CheckCircle, Award } from 'lucide-react';

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
};

const trustFeatures = [
    {
        icon: Shield,
        title: 'SOC 2 Type II Certified',
        description: 'Independently audited security controls meeting the highest industry standards.',
        gradient: 'from-green-500 to-emerald-600'
    },
    {
        icon: Lock,
        title: 'End-to-End Encryption',
        description: 'AES-256 encryption at rest and TLS 1.3 in transit for complete data protection.',
        gradient: 'from-blue-500 to-cyan-600'
    },
    {
        icon: Server,
        title: '99.9% Uptime SLA',
        description: 'Enterprise-grade infrastructure with redundant systems and automated backups.',
        gradient: 'from-purple-500 to-pink-600'
    },
    {
        icon: Globe2,
        title: 'GDPR Compliant',
        description: 'Full compliance with international data protection and privacy regulations.',
        gradient: 'from-orange-500 to-red-600'
    }
];

// SVG Logo Components
const SOC2Logo = () => (
    <svg viewBox="0 0 120 120" className="w-16 h-16">
        <circle cx="60" cy="60" r="58" fill="#003087" stroke="#FFD700" strokeWidth="2"/>
        <text x="60" y="45" textAnchor="middle" fill="white" fontSize="24" fontWeight="bold" fontFamily="Arial">SOC</text>
        <text x="60" y="70" textAnchor="middle" fill="#FFD700" fontSize="32" fontWeight="bold" fontFamily="Arial">2</text>
        <text x="60" y="85" textAnchor="middle" fill="white" fontSize="10" fontFamily="Arial">TYPE II</text>
    </svg>
);

const GDPRLogo = () => (
    <svg viewBox="0 0 120 120" className="w-16 h-16">
        <rect width="120" height="120" fill="#003399" rx="8"/>
        {[...Array(12)].map((_, i) => {
            const angle = (i * 30 - 90) * Math.PI / 180;
            const x = 60 + 35 * Math.cos(angle);
            const y = 60 + 35 * Math.sin(angle);
            return (
                <g key={i}>
                    <polygon
                        points={`${x},${y-6} ${x-3},${y+3} ${x+3},${y+3}`}
                        fill="#FFCC00"
                    />
                </g>
            );
        })}
        <text x="60" y="68" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold" fontFamily="Arial">GDPR</text>
    </svg>
);

const HIPAALogo = () => (
    <svg viewBox="0 0 120 120" className="w-16 h-16">
        <rect width="120" height="120" fill="#0066CC" rx="8"/>
        <circle cx="60" cy="45" r="15" fill="none" stroke="white" strokeWidth="3"/>
        <path d="M 40 60 Q 60 70 80 60" fill="none" stroke="white" strokeWidth="3"/>
        <rect x="45" y="58" width="30" height="20" rx="2" fill="white"/>
        <text x="60" y="72" textAnchor="middle" fill="#0066CC" fontSize="10" fontWeight="bold" fontFamily="Arial">HIPAA</text>
        <path d="M 50 85 L 55 95 L 70 82" fill="none" stroke="#00CC66" strokeWidth="4" strokeLinecap="round"/>
    </svg>
);

const ISO27001Logo = () => (
    <svg viewBox="0 0 120 120" className="w-16 h-16">
        <rect width="120" height="120" fill="white" stroke="#CC0000" strokeWidth="4" rx="8"/>
        <circle cx="60" cy="40" r="20" fill="none" stroke="#CC0000" strokeWidth="3"/>
        <text x="60" y="35" textAnchor="middle" fill="#CC0000" fontSize="18" fontWeight="bold" fontFamily="Arial">ISO</text>
        <rect x="30" y="55" width="60" height="30" fill="#CC0000"/>
        <text x="60" y="75" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold" fontFamily="Arial">27001</text>
    </svg>
);

const CCPALogo = () => (
    <svg viewBox="0 0 120 120" className="w-16 h-16">
        <rect width="120" height="120" fill="#FDB927" rx="8"/>
        <circle cx="60" cy="50" r="30" fill="none" stroke="#1D428A" strokeWidth="3"/>
        <path d="M 45 50 L 55 60 L 75 40" fill="none" stroke="#1D428A" strokeWidth="5" strokeLinecap="round"/>
        <text x="60" y="95" textAnchor="middle" fill="#1D428A" fontSize="16" fontWeight="bold" fontFamily="Arial">CCPA</text>
    </svg>
);

const PCIDSSLogo = () => (
    <svg viewBox="0 0 120 120" className="w-16 h-16">
        <rect width="120" height="120" fill="#ED1C24" rx="8"/>
        <rect x="35" y="35" width="50" height="40" rx="5" fill="none" stroke="white" strokeWidth="4"/>
        <circle cx="60" cy="55" r="8" fill="white"/>
        <rect x="57" y="55" width="6" height="15" fill="white"/>
        <text x="60" y="95" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold" fontFamily="Arial">PCI DSS</text>
    </svg>
);

const certifications = [
    { name: 'SOC 2 Type II', component: <SOC2Logo /> },
    { name: 'GDPR', component: <GDPRLogo /> },
    { name: 'HIPAA', component: <HIPAALogo /> },
    { name: 'ISO 27001', component: <ISO27001Logo /> },
    { name: 'CCPA', component: <CCPALogo /> },
    { name: 'PCI DSS', component: <PCIDSSLogo /> }
];

const additionalFeatures = [
    {
        icon: CheckCircle,
        title: 'No AI Training',
        description: 'Your content never trains AI models'
    },
    {
        icon: Globe2,
        title: 'Data Residency',
        description: 'Choose where your data is stored'
    },
    {
        icon: Award,
        title: 'Regular Audits',
        description: 'Quarterly penetration testing'
    }
];

export default function TrustSection() {
    return (
        <section className="py-24 px-6 relative overflow-hidden" id="trust">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-background via-surface/30 to-background" />
            <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-gradient-to-l from-green-500/5 to-transparent blur-3xl" />

            <div className="max-w-7xl mx-auto relative">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 text-sm font-medium mb-6">
                        <Shield className="w-4 h-4" />
                        Enterprise-Grade Security
                    </span>

                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                        Built for <span className="text-gradient">Trust</span>
                    </h2>

                    <p className="text-xl text-secondary max-w-2xl mx-auto">
                        Your data security is our top priority. We maintain the highest standards of compliance and protection.
                    </p>
                </motion.div>

                {/* Main Trust Features Grid */}
                <motion.div
                    variants={staggerContainer}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
                >
                    {trustFeatures.map((feature) => (
                        <motion.div
                            key={feature.title}
                            variants={fadeInUp}
                            className="group p-6 rounded-2xl border border-border bg-surface/50 hover:border-green-500/30 hover:bg-surface/80 transition-all duration-300"
                        >
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                <feature.icon className="w-6 h-6 text-white" />
                            </div>

                            <h3 className="text-lg font-bold text-primary mb-2">{feature.title}</h3>
                            <p className="text-secondary text-sm leading-relaxed">{feature.description}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Certifications Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="liquid-glass p-8 md:p-10 rounded-3xl mb-12"
                >
                    <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold text-primary mb-2">
                            Industry-Leading Certifications
                        </h3>
                        <p className="text-secondary">
                            Meeting the strictest security and compliance requirements
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={cert.name}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-background/80 border-2 border-border hover:border-green-500/30 hover:shadow-lg transition-all duration-300"
                            >
                                <div className="transform group-hover:scale-110 transition-transform duration-300">
                                    {cert.component}
                                </div>
                                <span className="text-xs font-bold text-center text-primary">{cert.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Additional Trust Signals */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid md:grid-cols-3 gap-6"
                >
                    {additionalFeatures.map((feature) => (
                        <motion.div
                            key={feature.title}
                            whileHover={{ y: -4 }}
                            className="flex flex-col items-center text-center p-6 rounded-2xl border border-border bg-surface/30 hover:border-green-500/30 hover:bg-surface/50 transition-all duration-300"
                        >
                            <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-4">
                                <feature.icon className="w-6 h-6 text-green-600 dark:text-green-400" />
                            </div>
                            <h4 className="font-semibold text-primary mb-1">{feature.title}</h4>
                            <p className="text-sm text-muted">{feature.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
