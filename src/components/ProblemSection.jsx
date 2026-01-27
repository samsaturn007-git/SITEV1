import { motion } from 'framer-motion';
import { TrendingDown, Clock, DollarSign, BarChart3, Check } from 'lucide-react';

export default function ProblemSection() {
  const painPoints = [
    {
      icon: Clock,
      number: "8-12",
      unit: "hours",
      label: "Spent on influencer outreach weekly",
      color: "from-accent-primary/20 to-accent-secondary/20"
    },
    {
      icon: TrendingDown,
      number: "60-80%",
      unit: "%",
      label: "Of customer inquiries missed",
      color: "from-accent-rose/20 to-pink-500/20"
    },
    {
      icon: DollarSign,
      number: "₹25K-₹75K",
      unit: "/mo",
      label: "Agency retainer costs",
      color: "from-equator-gold/20 to-yellow-500/20"
    },
    {
      icon: BarChart3,
      number: "0",
      unit: "%",
      label: "Visibility into which marketing drives sales",
      color: "from-accent-secondary/20 to-violet-500/20"
    }
  ];

  return (
    <section className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Fashion SMBs Deserve Better
          </h2>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            The current reality: Your time is valuable. Your money is limited. Your potential is unlimited.
          </p>
        </motion.div>

        {/* Pain Points Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {painPoints.map((point, idx) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`glass-panel rounded-2xl p-6 bg-gradient-to-br ${point.color} border-white/10 hover:border-white/30 transition-all group cursor-pointer`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-white/10 group-hover:bg-white/20 transition-colors">
                    <Icon size={24} className="text-accent-primary" />
                  </div>
                </div>
                <div className="mb-4">
                  <div className="text-2xl md:text-3xl font-bold">
                    {point.number}
                  </div>
                  <div className="text-sm text-secondary">{point.unit}</div>
                </div>
                <p className="text-sm text-secondary">{point.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Before/After Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Before */}
          <div className="glass-panel rounded-2xl p-8 border-red-500/30 bg-red-500/5">
            <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Before Equator
            </h3>
            <ul className="space-y-4">
              {[
                "Manually scrolling through hundreds of creator profiles",
                "Sending repetitive cold DMs to creators (50% ignore rate)",
                "Creating content briefs by hand (no data backing them)",
                "Missing 60% of customer messages across WhatsApp & Instagram",
                "No idea which creator drove which sales",
                "Paying ₹50K-₹75K monthly to agencies"
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex gap-3"
                >
                  <span className="text-red-400 mt-1">✕</span>
                  <span className="text-secondary">{item}</span>
                </motion.div>
              ))}
            </ul>
          </div>

          {/* After */}
          <div className="glass-panel rounded-2xl p-8 border-accent-primary/30 bg-accent-primary/5">
            <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-primary"></span>
              With Equator
            </h3>
            <ul className="space-y-4">
              {[
                "AI finds your perfect creator matches in minutes",
                "Personalized briefs generated with performance predictions",
                "24/7 AI handles all customer conversations automatically",
                "Never miss a sale opportunity again",
                "Real-time dashboard showing exact ROI per creator",
                "₹5K/month + commission (80% savings)"
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex gap-3"
                >
                  <Check size={16} className="text-accent-primary mt-1 flex-shrink-0" />
                  <span className="text-secondary">{item}</span>
                </motion.div>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
