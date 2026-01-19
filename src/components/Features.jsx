import { motion } from 'framer-motion';
import { Network, ShieldCheck, Database, BrainCircuit, Activity, Lock } from 'lucide-react';

const FEATURE_DATA = [
    {
        icon: Network,
        title: "Recursive Reasoning",
        desc: "Agents that spawn sub-agents to solve complex, multi-step problems in parallel without hallucination."
    },
    {
        icon: ShieldCheck,
        title: "Self-Healing",
        desc: "Automatic error detection and patch generation. The system improves its own codebase in real-time."
    },
    {
        icon: Database,
        title: "Infinite Context",
        desc: "Vector-based long-term memory integration allows agents to retain personas and project history forever."
    },
    {
        icon: BrainCircuit,
        title: "Swarm Intelligence",
        desc: "Coordinate thousands of autonomous agents with a single directive. Zero-latency verified communication."
    },
    {
        icon: Activity,
        title: "Live Observability",
        desc: "Trace every thought process. Visualize agent decision trees in real-time with our neural debugger."
    },
    {
        icon: Lock,
        title: "Enterprise Grade",
        desc: "SOC2 Type II certified. Private VPC deployment. Role-based access control for your entire swarm."
    }
];

const FeatureCard = ({ icon: Icon, title, desc, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ y: -5, borderColor: 'rgba(255,255,255,0.2)' }}
        className="glass-panel p-8 rounded-2xl border border-white/5 transition-all duration-300 group hover:shadow-[0_10px_40px_-10px_rgba(112,0,255,0.2)]"
    >
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5">
            <Icon className="text-accent-cyan group-hover:text-white transition-colors" size={24} />
        </div>
        <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
        <p className="text-secondary leading-relaxed text-sm">{desc}</p>
    </motion.div>
);

export default function Features() {
    return (
        <section id="capabilities" className="py-32 px-6 relative z-10">
            <div className="max-w-7xl mx-auto">
                <div className="mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-6"
                    >
                        Architecture_<span className="text-accent-purple">v1</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-secondary max-w-2xl"
                    >
                        Built for the next generation of reasoning. Designed to handle the complexity that generic LLMs cannot.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {FEATURE_DATA.map((feature, idx) => (
                        <FeatureCard key={idx} {...feature} index={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}
