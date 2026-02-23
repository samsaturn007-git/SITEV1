import { motion } from 'framer-motion';
import { Clock, TrendingDown, DollarSign, Check, X } from 'lucide-react';

export default function ProblemSection() {
  const painPoints = [
    {
      icon: Clock,
      number: "8-12",
      unit: "hours/week",
      label: "Wasted on cold outreach that creators ignore—while ad tools only automate the spend, not the relationships",
      color: "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-900"
    },
    {
      icon: TrendingDown,
      number: "60-80%",
      unit: "inquiries",
      label: "Lost to unanswered WhatsApp and Instagram DMs because no ad platform handles your customer conversations",
      color: "bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-900"
    },
    {
      icon: DollarSign,
      number: "₹25,000-₹75,000",
      unit: "/month",
      label: "Burned on agency retainers or ad budgets with no clear attribution to actual sales",
      color: "bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-900"
    }
  ];

  return (
    <section className="section relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "0px 0px 200px 0px" }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="badge mb-4 md:mb-6">
            The Problem
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 font-heading px-2">
            Paid Ads Are Getting <span className="hero-title-accent gradient-text-animated">More Expensive. Less Effective.</span>
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl text-secondary max-w-2xl mx-auto font-light px-4">
            Ad costs rise every quarter. Creator-driven content converts 3x better because real people trust real people—not banner ads.
          </p>
        </motion.div>

        {/* Pain Points Grid - 3 columns */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-12 md:mb-20">
          {painPoints.map((point, idx) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                className="liquid-glass-card p-5 sm:p-8 transition-all hover:scale-[1.02]"
              >
                <div className="w-12 h-12 rounded-xl bg-white dark:bg-surface border border-border flex items-center justify-center mb-6">
                  <Icon size={24} className="text-red-500" />
                </div>
                <div className="mb-4">
                  <div className="text-3xl md:text-4xl font-bold text-primary">
                    {point.number}
                  </div>
                  <div className="text-sm text-muted">{point.unit}</div>
                </div>
                <p className="text-secondary">{point.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Before/After Comparison - Amplemarket style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "0px 0px 200px 0px" }}
          className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8"
        >
          {/* Before */}
          <div className="liquid-glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <X size={16} className="text-red-500" />
              </div>
              <h3 className="text-xl font-bold text-primary">Before Equator</h3>
            </div>
            <ul className="space-y-4">
              {[
                "Scrolling through hundreds of creator profiles with no data on who actually converts",
                "Sending cold DMs that get ignored—50% response rate if you're lucky",
                "Losing customers on WhatsApp & Instagram because no one replies at 11 PM",
                "Zero visibility into which marketing spend drove which sale",
                "Paying ₹50K-₹75K/month to agencies who can't tell you your real ROI"
              ].map((item, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                  className="flex gap-3 text-secondary"
                >
                  <X size={16} className="text-red-400 mt-1 flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* After */}
          <div className="liquid-glass-card liquid-glass-glow-pink p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-accent-primary/20 flex items-center justify-center">
                <Check size={16} className="text-accent-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary">With Equator</h3>
            </div>
            <ul className="space-y-4">
              {[
                "AI analyzes 2,000+ creators and ranks them by conversion potential—not just follower count",
                "Every creator gets a personalized brief with predicted engagement scores",
                "24/7 AI answers every WhatsApp & Instagram DM—in Hindi, English, or both",
                "See exactly which creator drove which sale, in real time, down to the rupee",
                "₹5,000/month + commission on actual sales. No ad budget. No agency retainer."
              ].map((item, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  viewport={{ once: true, margin: "0px 0px 200px 0px" }}
                  className="flex gap-3 text-secondary"
                >
                  <Check size={16} className="text-accent-primary mt-1 flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
