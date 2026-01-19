import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const PriceCard = ({ tier, price, features, recommended }) => (
    <motion.div
        whileHover={{ y: -10 }}
        className={`p-8 border ${recommended ? 'border-accent-cyan bg-accent-cyan/5' : 'border-white/10 bg-black'} relative flex flex-col h-full`}
    >
        {recommended && (
            <div className="absolute top-0 right-0 bg-accent-cyan text-black font-mono text-xs font-bold px-3 py-1 uppercase">
                Recommended
            </div>
        )}
        <h3 className="text-xl font-mono text-secondary mb-2 uppercase">{tier}</h3>
        <div className="text-4xl font-bold mb-6 font-sans">${price}<span className="text-lg text-secondary font-normal">/mo</span></div>

        <ul className="space-y-4 mb-8 flex-1">
            {features.map((feat, i) => (
                <li key={i} className="flex items-start text-sm text-gray-300">
                    <Check size={16} className="text-accent-cyan mr-3 mt-0.5 shrink-0" />
                    {feat}
                </li>
            ))}
        </ul>

        <button className={`w-full py-4 text-sm font-bold uppercase tracking-wider border transition-all duration-200
        ${recommended
                ? 'bg-accent-cyan text-black border-accent-cyan hover:bg-transparent hover:text-accent-cyan'
                : 'bg-transparent text-white border-white/20 hover:bg-white hover:text-black'
            }
    `}>
            Select Plan
        </button>
    </motion.div>
);

export default function Pricing() {
    return (
        <section className="py-32 px-6 bg-black relative z-10 border-t border-white/10">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center font-mono uppercase">
                    Access <span className="text-accent-purple">Tiers</span>
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    <PriceCard
                        tier="Developer"
                        price="0"
                        features={["5 Agents Max", "Public Hub Access", "Community Support", "Basic Context Window"]}
                    />
                    <PriceCard
                        tier="Startup"
                        price="499"
                        features={["50 Agents", "Private VPC", "Priority Email Support", "1M Token Context", "Auto-Healing V1"]}
                        recommended
                    />
                    <PriceCard
                        tier="Enterprise"
                        price="Custom"
                        features={["Unlimited Agents", "On-Premise Deploy", "Dedicated TA", "Infinite Context", "SLA 99.99%"]}
                    />
                </div>
            </div>
        </section>
    );
}
