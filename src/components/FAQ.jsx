import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [expandedIdx, setExpandedIdx] = useState(null);

  const faqs = [
    {
      q: "How does AI handle customer conversations? Is it safe?",
      a: "Equator's AI is trained specifically for fashion retail conversations. It understands context, handles Hindi-English code-switching natively, and can escalate to human team members when needed. All data is encrypted and never shared. You maintain full control and can review/override any AI response."
    },
    {
      q: "What if creators produce bad content?",
      a: "Our quality assurance system reviews content before posting. You can approve every piece before it goes live. Plus, the AI learns what works for your brand over time and automatically matches with higher-quality creators in future collaborations."
    },
    {
      q: "How do you track which sales came from which creator?",
      a: "Every creator gets a unique tracking link and code. When customers purchase using that link/code, we attribute 100% of that sale to that creator. You see real-time analytics showing revenue, conversion rate, and ROI for each creator partnership."
    },
    {
      q: "Do I need 10K followers to join as a creator?",
      a: "No. We accept creators with 1K+ followers. We believe emerging creators with authentic audiences often drive better engagement than accounts with inflated follower counts."
    },
    {
      q: "How much can creators actually earn?",
      a: "Typically ₹15K-₹40K monthly, depending on your follower count and engagement rate. You earn 60-70% of the commission that brands pay. Payments are transparent and automatic on the 5th of each month."
    },
    {
      q: "How long does it take to see results?",
      a: "Most businesses see first sales within 2-3 weeks. Significant growth (2-3x) typically happens in 3-4 months. The AI gets smarter with every collaboration, so month 6 results beat month 1 results."
    },
    {
      q: "What if I want to cancel?",
      a: "Cancel anytime. No long-term contracts. You only pay commission on actual sales, so there's zero risk."
    },
    {
      q: "Is my data private?",
      a: "Yes. All data is encrypted with enterprise-grade security. We comply with India's digital privacy laws. You can request a full data export anytime and we'll delete your data within 30 days if you leave."
    }
  ];

  return (
    <section id="faq" className="section bg-surface border-y border-border">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.span 
            className="badge mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <HelpCircle size={14} className="mr-2" />
            FAQ
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
            <span className="gradient-text-animated">Frequently</span> Asked Questions
          </h2>
          <p className="body-lg">
            Everything you need to know about Equator
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isExpanded = expandedIdx === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="rounded-xl border border-border bg-background overflow-hidden"
              >
                <button
                  onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between hover:bg-surface/50 transition-colors text-left"
                >
                  <span className="font-semibold text-primary pr-4">{item.q}</span>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                  >
                    <ChevronDown size={20} className="text-muted" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <p className="px-6 pb-5 text-secondary leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Help CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12 p-8 rounded-2xl bg-accent-soft border border-accent-primary/20"
        >
          <p className="text-primary font-semibold mb-2">Still have questions?</p>
          <p className="text-secondary text-sm mb-4">Can't find the answer you're looking for? Reach out to our team.</p>
          <a href="mailto:hello@equator.ai" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-surface rounded-full font-semibold text-sm hover:bg-secondary transition-colors">
            Contact support
          </a>
        </motion.div>
      </div>
    </section>
  );
}
