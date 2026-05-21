import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    title: 'Wedding Planning',
    description: 'Dream weddings designed with love, elegance, and unforgettable details.',
    icon: '💍',
    gradient: 'from-pink to-coral',
    image: '/images/event-wedding.jpg',
  },
  {
    title: 'Corporate Events',
    description: 'Professional conferences, launches, and brand activations.',
    icon: '🏢',
    gradient: 'from-warm-orange to-golden',
    image: '/images/event-corporate.jpg',
  },
  {
    title: 'Birthday Celebrations',
    description: 'Fun, themed birthday bashes that create lasting memories.',
    icon: '🎂',
    gradient: 'from-golden to-peach',
    image: '/images/event-party.jpg',
  },
  {
    title: 'Music Festivals',
    description: 'Large-scale festivals with world-class production and energy.',
    icon: '🎵',
    gradient: 'from-deep-purple to-pink',
    image: '/images/event-concert.jpg',
  },
  {
    title: 'Destination Events',
    description: 'Breathtaking events at stunning locations worldwide.',
    icon: '✈️',
    gradient: 'from-soft-green to-teal-400',
    image: '/images/event-luxury.jpg',
  },
  {
    title: 'Luxury Private Parties',
    description: 'Exclusive VIP experiences with premium sophistication.',
    icon: '🥂',
    gradient: 'from-coral to-warm-orange',
    image: '/images/event-fashion.jpg',
  },
  {
    title: 'Stage & Lighting',
    description: 'Stunning stage designs and immersive lighting setups.',
    icon: '💡',
    gradient: 'from-golden to-warm-orange',
    image: '/images/event-dj.jpg',
  },
  {
    title: 'Artist Management',
    description: 'Connecting you with top talent for extraordinary performances.',
    icon: '🎤',
    gradient: 'from-pink to-deep-purple',
    image: '/images/event-concert.jpg',
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="relative bg-white py-24 sm:py-32 overflow-hidden">
      {/* Top curve */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 80L60 70C120 60 240 40 360 30C480 20 600 20 720 25C840 30 960 40 1080 45C1200 50 1320 50 1380 50L1440 50V0H0Z" fill="#FFF8F0"/>
        </svg>
      </div>

      {/* Floating decorations */}
      <div className="absolute top-40 left-10 w-64 h-64 bg-golden/10 rounded-full blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-pink/10 rounded-full blur-3xl animate-float pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-warm-orange/10 text-warm-orange font-semibold text-sm mb-4">
            Our Services
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-deep-purple leading-tight mb-4">
            What We <span className="text-gradient">Create</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-deep-purple/60">
            From intimate gatherings to spectacular productions, we bring every vision to life with style and precision.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="service-card group relative rounded-3xl overflow-hidden cursor-pointer h-80"
            >
              {/* Background Image */}
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} opacity-70 group-hover:opacity-85 transition-opacity duration-500`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-6">
                <div className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-500 origin-left">
                  {service.icon}
                </div>
                <h3 className="font-heading font-bold text-white text-xl mb-2">
                  {service.title}
                </h3>
                <p className="text-white/80 text-sm leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 40L48 45C96 50 192 60 288 65C384 70 480 70 576 65C672 60 768 50 864 45C960 40 1056 40 1152 45C1248 50 1344 60 1392 65L1440 70V100H0Z" fill="#2D1B69"/>
        </svg>
      </div>
    </section>
  );
}
