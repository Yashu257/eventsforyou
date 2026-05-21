import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const features = [
  {
    icon: '✨',
    title: 'Creative Concepts',
    description: 'Unique, innovative ideas that set your event apart from the rest.',
  },
  {
    icon: '📋',
    title: 'End-to-End Management',
    description: 'Complete event planning from concept to execution, hassle-free.',
  },
  {
    icon: '🤝',
    title: 'Premium Vendors',
    description: 'Access to the finest vendors, venues, and talent in the industry.',
  },
  {
    icon: '⚡',
    title: 'Fast Execution',
    description: 'Efficient planning and seamless coordination, every single time.',
  },
  {
    icon: '💎',
    title: 'Luxury Experience',
    description: 'Opulent details and premium touches that leave lasting impressions.',
  },
  {
    icon: '🎯',
    title: 'Personalized Planning',
    description: 'Tailored experiences designed around your unique vision and style.',
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Animated gradient background */}
      <div className="absolute inset-0 animated-gradient opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/20" />

      {/* Floating shapes */}
      <div className="absolute top-20 left-20 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-float pointer-events-none" />
      <div className="absolute bottom-20 right-20 w-56 h-56 bg-white/10 rounded-full blur-2xl animate-float-slow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white font-semibold text-sm mb-4">
            Why Choose Us
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            The <span className="text-gradient-light">Events For You</span> Difference
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-white/80">
            We don't just plan events — we create immersive experiences that captivate, inspire, and leave lasting impressions.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass rounded-3xl p-8 cursor-pointer group hover:bg-white/25 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-3xl mb-5 group-hover:scale-110 group-hover:bg-white/30 transition-all duration-500">
                {feature.icon}
              </div>
              <h3 className="font-heading font-bold text-white text-xl mb-3">
                {feature.title}
              </h3>
              <p className="text-white/75 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
