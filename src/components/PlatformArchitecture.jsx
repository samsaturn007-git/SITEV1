import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Brain, Shield, PenTool, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
};

const layers = [
    {
        id: 'interface',
        name: 'Interface Layer',
        tagline: 'Where Creation Happens',
        icon: PenTool,
        color: 'from-pink-500 to-rose-500',
        bgColor: 'bg-pink-500/10',
        borderColor: 'border-pink-500/30',
        description: 'Beautiful, intuitive tools for every content type.',
        features: [
            { name: 'Canvas Editor', description: 'Long-form content with AI assistance' },
            { name: 'Quick Chat', description: 'Instant answers and ideation' },
            { name: 'Image Studio', description: 'AI-powered visual creation' },
            { name: 'Template Library', description: '100+ proven content frameworks' }
        ]
    },
    {
        id: 'intelligence',
        name: 'Intelligence Layer',
        tagline: 'Your Brand, Perfectly',
        icon: Brain,
        color: 'from-purple-500 to-violet-500',
        bgColor: 'bg-purple-500/10',
        borderColor: 'border-purple-500/30',
        description: 'AI that understands your brand, voice, and audience.',
        features: [
            { name: 'Brand Voice', description: 'Consistent tone across all content' },
            { name: 'Knowledge Base', description: 'Learn from your best content' },
            { name: 'Style Guide', description: 'Enforce brand standards automatically' },
            { name: 'Audience Intel', description: 'Personalize for your customers' }
        ]
    },
    {
        id: 'foundation',
        name: 'Trust Foundation',
        tagline: 'Enterprise-Ready',
        icon: Shield,
        color: 'from-teal-500 to-green-500',
        bgColor: 'bg-teal-500/10',
        borderColor: 'border-teal-500/30',
        description: 'Security, governance, and compliance built-in.',
        features: [
            { name: 'Secure Infrastructure', description: 'Built-in security controls' },
            { name: 'SSO/SAML', description: 'Seamless team access' },
            { name: 'API Access', description: 'Build custom workflows' },
            { name: 'Governance', description: 'Full audit trails & controls' }
        ]
    }
];

export default function PlatformArchitecture() {
    const [activeLayer, setActiveLayer] = useState('intelligence');

    const currentLayer = layers.find(l => l.id === activeLayer);

    return (
        <section className="py-24 px-6 relative overflow-hidden" id="platform">
            {/* Background */}
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-gradient-to-r from-purple/10 to-transparent blur-3xl" />

            <div className="max-w-7xl mx-auto relative">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                    className="text-center mb-16"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-soft border border-purple/20 text-purple text-sm font-medium mb-6">
                        <Layers className="w-4 h-4" />
                        Platform Architecture
                    </span>

                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6">
                        Built for <span className="text-gradient">Scale</span>
                    </h2>

                    <p className="text-xl text-secondary max-w-2xl mx-auto">
                        A complete platform designed from the ground up for enterprise marketing teams.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left - Visual Stack */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                        className="relative"
                    >
                        <div className="relative py-8">
                            {layers.map((layer, index) => (
                                <motion.button
                                    key={layer.id}
                                    onClick={() => setActiveLayer(layer.id)}
                                    className={`w-full text-left mb-4 last:mb-0 p-6 rounded-2xl border-2 transition-all duration-300 ${activeLayer === layer.id
                                            ? `${layer.bgColor} ${layer.borderColor} scale-105 shadow-xl`
                                            : 'bg-surface/50 border-border hover:border-muted'
                                        }`}
                                    whileHover={{ x: 8 }}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${layer.color} flex items-center justify-center`}>
                                            <layer.icon className="w-7 h-7 text-white" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold text-primary">{layer.name}</h3>
                                            <p className="text-muted text-sm">{layer.tagline}</p>
                                        </div>
                                        <ArrowRight className={`w-5 h-5 transition-all ${activeLayer === layer.id ? 'text-primary opacity-100' : 'text-muted opacity-0'
                                            }`} />
                                    </div>
                                </motion.button>
                            ))}

                            {/* Connecting Lines */}
                            <div className="absolute left-10 top-24 bottom-24 w-0.5 bg-gradient-to-b from-pink-500/50 via-purple-500/50 to-teal-500/50" />
                        </div>
                    </motion.div>

                    {/* Right - Details */}
                    <motion.div
                        key={activeLayer}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="liquid-glass p-8 md:p-10 rounded-3xl"
                    >
                        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${currentLayer.bgColor} ${currentLayer.borderColor} border text-sm font-medium mb-6`}>
                            <currentLayer.icon className="w-4 h-4" />
                            {currentLayer.name}
                        </div>

                        <h3 className="text-3xl font-bold text-primary mb-4">
                            {currentLayer.tagline}
                        </h3>

                        <p className="text-xl text-secondary mb-8">
                            {currentLayer.description}
                        </p>

                        <div className="grid sm:grid-cols-2 gap-4">
                            {currentLayer.features.map((feature, index) => (
                                <motion.div
                                    key={feature.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-4 rounded-xl bg-background/50 border border-border"
                                >
                                    <div className="flex items-start gap-3">
                                        <div className={`w-2 h-2 rounded-full mt-2 bg-gradient-to-br ${currentLayer.color}`} />
                                        <div>
                                            <h4 className="font-semibold text-primary">{feature.name}</h4>
                                            <p className="text-sm text-muted">{feature.description}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <Link
                            to="/solutions"
                            className="inline-flex items-center gap-2 mt-8 text-accent-primary font-medium hover:gap-3 transition-all"
                        >
                            Explore the Platform <ArrowRight className="w-4 h-4" />
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
