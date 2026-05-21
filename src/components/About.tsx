import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.floor(eased * target);
      setCount(start);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative bg-cream py-24 sm:py-32 overflow-hidden">
      {/* Floating blobs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-peach/20 rounded-full blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-soft-green/10 rounded-full blur-3xl animate-float pointer-events-none" />

      <div ref={sectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image Collage */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="rounded-3xl overflow-hidden shadow-2xl shadow-warm-orange/10"
                >
                  <img
                    src="/images/event-wedding.jpg"
                    alt="Wedding Event"
                    className="w-full h-56 object-cover hover:scale-105 transition-transform duration-700"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="rounded-3xl overflow-hidden shadow-2xl shadow-pink/10"
                >
                  <img
                    src="/images/event-concert.jpg"
                    alt="Concert Event"
                    className="w-full h-40 object-cover hover:scale-105 transition-transform duration-700"
                  />
                </motion.div>
              </div>
              <div className="space-y-4 pt-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="rounded-3xl overflow-hidden shadow-2xl shadow-golden/10"
                >
                  <img
                    src="/images/event-party.jpg"
                    alt="Party Event"
                    className="w-full h-40 object-cover hover:scale-105 transition-transform duration-700"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="rounded-3xl overflow-hidden shadow-2xl shadow-soft-green/10"
                >
                  <img
                    src="/images/event-luxury.jpg"
                    alt="Luxury Event"
                    className="w-full h-56 object-cover hover:scale-105 transition-transform duration-700"
                  />
                </motion.div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.8, duration: 0.5, type: 'spring' }}
              className="absolute -bottom-4 -right-4 sm:right-8 bg-white rounded-2xl shadow-xl px-6 py-4 flex items-center gap-3 z-10"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-warm-orange to-pink flex items-center justify-center text-white text-xl">
                ♡
              </div>
              <div>
                <div className="font-heading font-bold text-deep-purple text-lg">5+ Years</div>
                <div className="text-sm text-deep-purple/60">Of Excellence</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-warm-orange/10 text-warm-orange font-semibold text-sm mb-6">
              About Us
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-deep-purple leading-tight mb-6">
              Where Creativity Meets
              <span className="text-gradient"> Perfection</span>
            </h2>
            <p className="text-lg text-deep-purple/70 leading-relaxed mb-4">
              From intimate celebrations to grand-scale productions, Events For You
              transforms ideas into immersive experiences with creativity, elegance,
              and precision.
            </p>
            <p className="text-base text-deep-purple/60 leading-relaxed mb-10">
              We believe every event tells a story. Our passionate team of planners,
              designers, and coordinators work together to craft moments that leave
              lasting impressions — moments that become cherished memories.
            </p>

            {/* Counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { target: 500, suffix: '+', label: 'Events' },
                { target: 100, suffix: '+', label: 'Clients' },
                { target: 10, suffix: '+', label: 'Cities' },
                { target: 5, suffix: '+', label: 'Years' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="text-3xl sm:text-4xl font-heading font-bold text-gradient">
                    <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-deep-purple/60 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 0L60 10C120 20 240 40 360 50C480 60 600 60 720 55C840 50 960 40 1080 35C1200 30 1320 30 1380 30L1440 30V100H1380C1320 100 1200 100 1080 100C960 100 840 100 720 100C600 100 480 100 360 100C240 100 120 100 60 100H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
