import { motion, useInView } from 'framer-motion';
import { Star, ArrowRight, Quote } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

// Animated counter component
const AnimatedCounter = ({ value, prefix = '', suffix = '', duration = 2 }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [count, setCount] = useState(0);
    
    // Parse numeric value from string like "₹12 Crore+" or "500+"
    const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
    
    useEffect(() => {
        if (isInView) {
            let start = 0;
            const end = numericValue;
            const increment = end / (duration * 60);
            
            const timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 1000 / 60);
            
            return () => clearInterval(timer);
        }
    }, [isInView, numericValue, duration]);
    
    return (
        <span ref={ref}>
            {prefix}{count.toLocaleString()}{suffix}
        </span>
    );
};

export default function SocialProof() {
  const stats = [
    { value: "12", prefix: "₹", suffix: " Crore+", label: "Sales Generated" },
    { value: "500", prefix: "", suffix: "+", label: "Fashion SMBs Growing" },
    { value: "2000", prefix: "", suffix: "+", label: "Creators Earning" }
  ];

  const testimonials = [
    {
      quote: "We went from ₹80K to ₹3.2L monthly revenue in 4 months. The AI finds creators who actually understand our customers. Best decision for our business.",
      author: "Priya Mehta",
      role: "Founder",
      company: "Ethnic Fusion Boutique",
      image: null,
      metric: "4x revenue"
    },
    {
      quote: "Finally earning consistent income from content. ₹28K last month, ₹31K this month. And I'm learning what actually converts, not just what gets likes.",
      author: "Ananya Shah",
      role: "Fashion Creator",
      company: "12K followers",
      image: null,
      metric: "₹31K/month"
    },
    {
      quote: "The time saved alone is worth it. But the fact that it actually drives sales? Game changer for our small business.",
      author: "Ravi Deshmukh",
      role: "Founder",
      company: "Urban Wear Studio",
      image: null,
      metric: "10hrs saved/week"
    },
    {
      quote: "I used to spend hours finding brand partnerships. Now they come to me through Equator. Quality collaborations, proper payment.",
      author: "Zara Khan",
      role: "Lifestyle Creator",
      company: "8.5K followers",
      image: null,
      metric: "3x more collabs"
    }
  ];

  const caseStudies = [
    { metric: "78%+", label: "open rate", company: "Ethnic Boutique" },
    { metric: "150+", label: "collaborations", company: "Mumbai Fashion Co" },
    { metric: "2h", label: "saved per week", company: "Urban Studios" },
    { metric: "9x", label: "ROI on campaigns", company: "Style House" }
  ];

  return (
    <section className="section bg-surface border-y border-border">
      <div className="max-w-6xl mx-auto">
        {/* Stats - Large Animated Counters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mb-20"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-2xl bg-background border border-border"
            >
              <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                <AnimatedCounter 
                    value={stat.value} 
                    prefix={stat.prefix} 
                    suffix={stat.suffix}
                />
              </div>
              <p className="text-secondary">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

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
            Social Proof
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-heading">
            Real results from <span className="hero-title-accent gradient-text-animated">real customers</span>
          </h2>
        </motion.div>

        {/* Case Studies Row - Amplemarket style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {caseStudies.map((study, idx) => (
            <a
              key={idx}
              href="#"
              className="group p-4 rounded-xl bg-background border border-border hover:border-accent-primary/30 hover:shadow-md transition-all"
            >
              <div className="text-2xl font-bold text-accent-primary mb-1">{study.metric}</div>
              <div className="text-sm text-secondary mb-2">{study.label}</div>
              <div className="flex items-center gap-1 text-xs text-muted">
                <span>{study.company}</span>
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </a>
          ))}
        </motion.div>

        {/* Testimonials Grid - Amplemarket style */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-background border border-border hover:shadow-lg transition-all"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-secondary leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-primary to-purple flex items-center justify-center text-white font-bold text-sm">
                    {testimonial.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-primary text-sm">{testimonial.author}</p>
                    <p className="text-xs text-muted">{testimonial.role}, {testimonial.company}</p>
                  </div>
                </div>
                <div className="px-3 py-1 rounded-full bg-green-soft text-green text-xs font-semibold">
                  {testimonial.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a href="#" className="inline-flex items-center gap-2 text-accent-primary hover:text-accent-dark font-semibold transition-colors">
            View all customer stories
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
