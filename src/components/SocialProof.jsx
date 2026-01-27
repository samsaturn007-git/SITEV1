import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function SocialProof() {
  const stats = [
    { number: "₹12 Crore+", label: "In sales generated" },
    { number: "500+", label: "SMBs actively growing" },
    { number: "2,000+", label: "Creators earning" },
    { number: "75%", label: "Average success rate" }
  ];

  const testimonials = [
    {
      quote: "We went from ₹80K to ₹3.2L monthly revenue in 4 months. The AI finds creators who actually understand our customers.",
      author: "Priya Mehta",
      company: "Ethnic Fusion Boutique",
      rating: 5,
      type: "SMB"
    },
    {
      quote: "Finally earning consistent income from my content. ₹28K last month, ₹31K this month. And I'm learning what actually converts.",
      author: "Ananya Shah",
      company: "Fashion Creator (12K followers)",
      rating: 5,
      type: "Creator"
    },
    {
      quote: "The time saved alone is worth it. But the fact that it actually drives sales? Game changer for our small business.",
      author: "Ravi Deshmukh",
      company: "Urban Wear Studio",
      rating: 5,
      type: "SMB"
    },
    {
      quote: "I used to spend hours finding brand partnerships. Now they come to me through Equator. Quality collaborations, proper payment.",
      author: "Zara Khan",
      company: "Lifestyle Creator (8.5K followers)",
      rating: 5,
      type: "Creator"
    }
  ];

  return (
    <section className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-panel rounded-xl p-8 border-accent-primary/20 text-center hover:border-accent-primary/50 transition-all group"
            >
              <div className="text-3xl md:text-4xl font-bold text-accent-primary mb-2 group-hover:scale-110 transition-transform">
                {stat.number}
              </div>
              <p className="text-secondary">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Loved by Fashion Businesses & Creators
          </h2>
          <p className="text-xl text-secondary max-w-2xl mx-auto">
            Real results from real people transforming their fashion journey with Equator.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`glass-panel rounded-2xl p-8 border-white/10 hover:border-white/30 transition-all group ${
                testimonial.type === 'SMB' 
                  ? 'bg-gradient-to-br from-accent-primary/5 to-accent-secondary/5' 
                  : 'bg-gradient-to-br from-accent-rose/5 to-pink-500/5'
              }`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-lg mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-start justify-between pt-6 border-t border-white/10">
                <div>
                  <p className="font-bold text-white">{testimonial.author}</p>
                  <p className="text-sm text-secondary">{testimonial.company}</p>
                </div>
                <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                  testimonial.type === 'SMB'
                    ? 'bg-accent-primary/20 text-accent-primary'
                    : 'bg-accent-rose/20 text-accent-rose'
                }`}>
                  {testimonial.type}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
