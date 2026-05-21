import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

const categories = ['All', 'Weddings', 'Concerts', 'Fashion Shows', 'Corporate Meets', 'DJ Nights', 'Luxury Parties'];

const events = [
  { title: 'Royal Garden Wedding', category: 'Weddings', image: '/images/event-wedding.jpg', size: 'large' },
  { title: 'Summer Music Festival', category: 'Concerts', image: '/images/event-concert.jpg', size: 'medium' },
  { title: 'Milan Fashion Night', category: 'Fashion Shows', image: '/images/event-fashion.jpg', size: 'medium' },
  { title: 'Tech Summit 2024', category: 'Corporate Meets', image: '/images/event-corporate.jpg', size: 'small' },
  { title: 'Neon DJ Night', category: 'DJ Nights', image: '/images/event-dj.jpg', size: 'large' },
  { title: 'Gala Dinner Soirée', category: 'Luxury Parties', image: '/images/event-luxury.jpg', size: 'medium' },
  { title: 'Beach Wedding Bliss', category: 'Weddings', image: '/images/event-party.jpg', size: 'small' },
  { title: 'Acoustic Unplugged', category: 'Concerts', image: '/images/event-concert.jpg', size: 'medium' },
];

export default function Events() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? events : events.filter((e) => e.category === active);

  return (
    <section id="events" className="relative bg-deep-purple py-24 sm:py-32 overflow-hidden">
      {/* Floating shapes */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-warm-orange/10 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-pink/8 rounded-full blur-3xl animate-float-slow pointer-events-none" />

      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-peach font-semibold text-sm mb-4">
            Event Showcase
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            Our <span className="text-gradient-light">Portfolio</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-white/60">
            Explore our curated collection of extraordinary events that define luxury and creativity.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? 'bg-gradient-to-r from-warm-orange to-pink text-white shadow-lg shadow-warm-orange/30'
                  : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid - Asymmetrical */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((event, i) => (
              <motion.div
                key={event.title}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`img-zoom relative rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer group ${
                  event.size === 'large'
                    ? 'col-span-2 row-span-2 h-64 sm:h-full min-h-[280px]'
                    : event.size === 'medium'
                    ? 'col-span-1 row-span-2 h-48 sm:h-full min-h-[220px]'
                    : 'col-span-1 row-span-1 h-36 sm:h-48'
                }`}
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-purple/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-warm-orange/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs mb-2">
                    {event.category}
                  </span>
                  <h3 className="font-heading font-bold text-white text-lg">
                    {event.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L48 55C96 50 192 40 288 35C384 30 480 30 576 35C672 40 768 50 864 55C960 60 1056 60 1152 55C1248 50 1344 40 1392 35L1440 30V100H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
