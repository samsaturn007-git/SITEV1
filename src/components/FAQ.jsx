import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [expandedIdx, setExpandedIdx] = useState(null);

  const faqs = [
    {
      category: "For Businesses",
      questions: [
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
          q: "Can I approve content before it goes live?",
          a: "Absolutely. By default, all creator content requires your approval before posting. You can toggle this setting anytime. We also have a 'review mode' where you can give feedback for the AI to optimize future briefs."
        },
        {
          q: "What if I'm not tech-savvy?",
          a: "Equator is designed for non-technical users. Our onboarding takes 15 minutes. We have video tutorials, live chat support in Hindi/English, and a dedicated onboarding manager for your first month."
        }
      ]
    },
    {
      category: "For Creators",
      questions: [
        {
          q: "Do I need 10K followers to join?",
          a: "No. We accept creators with 1K+ followers. We believe emerging creators with authentic audiences often drive better engagement than accounts with inflated follower counts."
        },
        {
          q: "How much can I actually earn?",
          a: "Typically ₹15K-₹40K monthly, depending on your follower count and engagement rate. You earn 60-70% of the commission that brands pay. Payments are transparent and automatic on the 5th of each month."
        },
        {
          q: "Do I have to create content I don't believe in?",
          a: "No. You see the brand and product before accepting any collaboration. You can decline brands that don't fit your aesthetic. The AI learns your preferences and stops suggesting mismatches."
        },
        {
          q: "What if I'm not a content creation expert?",
          a: "The AI provides detailed briefs with exact shots, captions, hashtags, and posting times. These are based on what's worked for similar creators and products. Think of it as having a content strategist on your team."
        }
      ]
    },
    {
      category: "General",
      questions: [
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
      ]
    }
  ];

  return (
    <section id="faq" className="relative py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-secondary">
            Everything you need to know about Equator
          </p>
        </motion.div>

        {/* FAQ Sections */}
        <div className="space-y-12">
          {faqs.map((section, sIdx) => (
            <motion.div
              key={sIdx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: sIdx * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6 text-accent-primary">
                {section.category}
              </h3>
              <div className="space-y-3">
                {section.questions.map((item, qIdx) => {
                  const globalIdx = `${sIdx}-${qIdx}`;
                  const isExpanded = expandedIdx === globalIdx;

                  return (
                    <motion.div
                      key={globalIdx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: qIdx * 0.05 }}
                      viewport={{ once: true }}
                      className="glass-panel rounded-xl overflow-hidden border-white/10 hover:border-white/30 transition-all"
                    >
                      <button
                        onClick={() => setExpandedIdx(isExpanded ? null : globalIdx)}
                        className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-colors text-left"
                      >
                        <span className="font-semibold text-lg pr-4">{item.q}</span>
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className="flex-shrink-0"
                        >
                          <ChevronDown size={20} className="text-accent-primary" />
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="border-t border-white/10"
                          >
                            <p className="px-6 py-4 text-secondary leading-relaxed">
                              {item.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions? */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 glass-panel rounded-2xl p-8 text-center border-accent-primary/20 bg-gradient-to-r from-accent-primary/5 to-accent-secondary/5"
        >
          <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
          <p className="text-secondary mb-6">
            Our support team is available 24/7 in Hindi and English
          </p>
          <a
            href="mailto:support@equator.ai"
            className="inline-block px-6 py-3 rounded-lg bg-accent-primary text-black font-semibold hover:shadow-lg hover:shadow-accent-primary/50 transition-all"
          >
            Contact Support
          </a>
        </motion.div>
      </div>
    </section>
  );
}
