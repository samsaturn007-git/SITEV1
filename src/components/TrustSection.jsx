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
        title: 'Secure by Design',
        description: 'Security controls and best practices built into every layer of the platform.',
        gradient: 'from-green-500 to-emerald-600'
    },
    {
        icon: Lock,
        title: 'End-to-End Encryption',
        description: 'All data encrypted at rest and in transit for complete data protection.',
        gradient: 'from-blue-500 to-cyan-600'
    },
    {
        icon: Server,
        title: '99.9% Uptime SLA',
        description: 'Reliable infrastructure with redundant systems and automated backups.',
        gradient: 'from-purple-500 to-pink-600'
    },
    {
        icon: Globe2,
        title: 'GDPR Compliant',
        description: 'Full compliance with international data protection and privacy regulations.',
        gradient: 'from-orange-500 to-red-600'
    }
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
                    viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 text-sm font-medium mb-6">
                        <Shield className="w-4 h-4" />
                        Your Data, Protected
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
                    viewport={{ once: true, margin: "0px 0px 200px 0px" }}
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


                {/* Additional Trust Signals */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px 200px 0px" }}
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
