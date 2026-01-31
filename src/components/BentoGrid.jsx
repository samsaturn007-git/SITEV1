import { motion } from 'framer-motion';
import { Cpu, Globe, Zap, Code, Layout, Lock } from 'lucide-react';

const Card = ({ title, desc, icon: Icon, className, delay }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay }}
        className={`liquid-glass-card p-6 flex flex-col justify-between ${className}`}
    >
        <div className="flex justify-between items-start mb-4">
            <div className="bg-gradient-to-br from-accent-primary/20 to-purple/20 p-2 rounded-lg text-accent-primary">
                <Icon size={24} />
            </div>
            <div className="text-secondary font-mono text-xs">0{delay * 10}</div>
        </div>
        <div>
            <h3 className="text-xl font-bold mb-2 text-primary font-sans">{title}</h3>
            <p className="text-secondary text-sm leading-relaxed">{desc}</p>
        </div>
    </motion.div>
);

export default function BentoGrid() {
    return (
        <section className="py-32 px-6 max-w-7xl mx-auto relative z-10">
            <div className="mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 font-mono uppercase">
                    System <span className="text-accent-cyan">Capabilities</span>
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
                {/* Large Tile */}
                <Card
                    title="Swarm Orchestration"
                    desc="Command thousands of agents with natural language. Self-organizing hierarchies form instantly."
                    icon={Globe}
                    className="md:col-span-2 md:row-span-2"
                    delay={0.1}
                />

                {/* Tall Tile */}
                <Card
                    title="Neural Processing"
                    desc="Recursive thought loops allow for deep problem solving beyond standard LLM capabilities."
                    icon={Cpu}
                    className="md:col-span-1 md:row-span-2"
                    delay={0.2}
                />

                {/* Standard Tiles */}
                <Card
                    title="Instant Deploy"
                    desc="Sub-second containerization."
                    icon={Zap}
                    className="md:col-span-1"
                    delay={0.3}
                />
                <Card
                    title="Auto-Code"
                    desc="Agents write and patch their own tools."
                    icon={Code}
                    className="md:col-span-1"
                    delay={0.4}
                />

                {/* Wide Tile */}
                <Card
                    title="Enterprise Security"
                    desc="SOC2 compliant. Private VPC. Zero-trust architecture by default."
                    icon={Lock}
                    className="md:col-span-2"
                    delay={0.5}
                />
                <Card
                    title="Dashboard"
                    desc="Real-time observability trace."
                    icon={Layout}
                    className="md:col-span-2"
                    delay={0.6}
                />
            </div>
        </section>
    );
}
