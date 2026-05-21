import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Consultation',
    description: 'We listen to your vision, understand your needs, and define the perfect event blueprint.',
    icon: '💬',
    color: 'from-warm-orange to-golden',
  },
  {
    num: '02',
    title: 'Planning',
    description: 'Our team crafts a detailed plan covering every element — venue, design, vendors, timeline.',
    icon: '📐',
    color: 'from-golden to-peach',
  },
  {
    num: '03',
    title: 'Design',
    description: 'We create stunning visual concepts, mood boards, and immersive design experiences.',
    icon: '🎨',
    color: 'from-pink to-coral',
  },
  {
    num: '04',
    title: 'Execution',
    description: 'Every detail comes to life with precision coordination and flawless production.',
    icon: '⚡',
    color: 'from-coral to-warm-orange',
  },
  {
    num: '05',
    title: 'Celebration',
    description: 'The big moment arrives — you enjoy while we ensure everything runs perfectly.',
    icon: '🎉',
    color: 'from-soft-green to-teal-400',
  },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative bg-deep-purple py-24 sm:py-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '50px 50px',
        }} />
      </div>
      <div className="absolute top-40 left-20 w-64 h-64 bg-warm-orange/10 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-golden/10 rounded-full blur-3xl animate-float-slow pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-peach font-semibold text-sm mb-4">
            Our Process
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            How The <span className="text-gradient-light">Magic Happens</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-white/60">
            A seamless journey from your first call to the final celebration.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-warm-orange via-pink to-soft-green rounded-full -translate-y-1/2 opacity-30" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="relative group"
              >
                <div className="text-center">
                  {/* Step number circle */}
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    className={`relative mx-auto w-24 h-24 rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-2xl group-hover:shadow-3xl transition-shadow duration-500`}
                  >
                    <span className="text-4xl">{step.icon}</span>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white text-deep-purple font-heading font-bold text-xs flex items-center justify-center shadow-lg">
                      {step.num}
                    </div>
                  </motion.div>

                  {/* Connector for desktop */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-[calc(50%+48px)] w-[calc(100%-96px)] h-0.5 bg-gradient-to-r from-white/30 to-white/10" />
                  )}

                  <h3 className="font-heading font-bold text-white text-lg mb-2">
                    {step.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed max-w-[200px] mx-auto">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 80L60 70C120 60 240 40 360 35C480 30 600 40 720 50C840 60 960 70 1080 75C1200 80 1320 80 1380 80L1440 80V100H0Z" fill="#FFF8F0"/>
        </svg>
      </div>
    </section>
  );
}
