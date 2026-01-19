import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Terminal, Cpu, Shield, Zap } from 'lucide-react';

// Terminal Typing Component
const TerminalWindow = () => {
    const lines = [
        { cmd: "init_swarm --nodes=50 --mode=autonomous", type: "input" },
        { text: "[INFO] Initializing recursive context...", type: "info" },
        { text: "[SUCCESS] Neural link established (50/50 nodes)", type: "success" },
        { text: "[INFO] Optimizing decision trees...", type: "info" },
        { text: "[WARN] Complexity threshold exceeded, auto-scaling...", type: "warning" },
        { text: "[SUCCESS] Swarm active. Awaiting instructions.", type: "success" },
    ];

    return (
        <div className="glass-panel w-full max-w-xl h-[350px] rounded-xl overflow-hidden flex flex-col font-mono text-sm border border-white/10 relative group">
            {/* Header */}
            <div className="bg-white/5 px-4 py-3 flex items-center border-b border-white/5">
                <div className="flex gap-2 mr-4">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="text-secondary text-xs">agent_swarm_deploy.sh</div>
            </div>

            {/* Body */}
            <div className="p-6 flex flex-col gap-2 overflow-y-auto custom-scrollbar">
                {lines.map((line, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.8 + 0.5 }}
                    >
                        {line.type === 'input' ? (
                            <div className="flex">
                                <span className="text-accent-purple mr-2">$</span>
                                <span className="text-white">{line.cmd}</span>
                            </div>
                        ) : (
                            <div className={`
                ${line.type === 'info' ? 'text-[#5dade2]' : ''}
                ${line.type === 'success' ? 'text-[#27c93f]' : ''}
                ${line.type === 'warning' ? 'text-[#ffbd2e]' : ''}
              `}>
                                {line.text}
                            </div>
                        )}
                    </motion.div>
                ))}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: lines.length * 0.8 + 0.5 }}
                    className="flex items-center"
                >
                    <span className="text-accent-purple mr-2">$</span>
                    <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="w-2 h-4 bg-white/50 block"
                    />
                </motion.div>
            </div>

            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/10 to-transparent pointer-events-none group-hover:from-accent-purple/20 transition-all duration-500" />
        </div>
    );
};

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={ref} className="relative min-h-screen flex items-center pt-32 pb-20 px-6 overflow-hidden">

            {/* Content Container */}
            <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">

                {/* Left Column: Text */}
                <motion.div
                    style={{ y, opacity }}
                    className="flex flex-col items-start"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center px-4 py-2 rounded-full border border-accent-cyan/20 bg-accent-cyan/5 text-accent-cyan text-xs font-medium mb-8"
                    >
                        <Zap size={14} className="mr-2" />
                        v2.0 Now Available
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-6xl md:text-8xl font-black leading-[0.9] mb-6 tracking-tighter uppercase font-sans"
                    >
                        Orchestrate <br />
                        <span className="gradient-text glitch-wrapper" data-text="Intelligence">Intelligence</span> <br />
                        At Scale
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg text-secondary max-w-lg mb-10 leading-relaxed"
                    >
                        The world's first self-healing, recursive agentic infrastructure.
                        Deploy autonomous swarms in seconds, not months.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex flex-wrap gap-4"
                    >
                        <button className="px-8 py-4 bg-accent-cyan text-black rounded-none skew-x-[-12deg] font-bold hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_#fff] transition-all duration-200 border border-transparent hover:border-white">
                            <span className="skew-x-[12deg] inline-block">Start Building</span>
                        </button>
                        <button className="px-8 py-4 bg-transparent border border-white/30 text-white rounded-none skew-x-[-12deg] font-medium hover:bg-white hover:text-black transition-all duration-200">
                            <span className="skew-x-[12deg] inline-block">Documentation</span>
                        </button>
                    </motion.div>
                </motion.div>

                {/* Right Column: Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex justify-center lg:justify-end relative"
                >
                    {/* Decorative Background Elements */}
                    <div className="absolute -inset-10 bg-gradient-to-r from-accent-cyan/20 to-accent-purple/20 blur-3xl opacity-30 rounded-full pointer-events-none animate-pulse-slow" />

                    <TerminalWindow />
                </motion.div>

            </div>
        </section>
    );
}
