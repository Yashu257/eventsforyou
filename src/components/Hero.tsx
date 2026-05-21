import { motion } from 'framer-motion';

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Luxury Event"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-deep-purple/70 via-deep-purple/50 to-deep-purple/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-warm-orange/20 via-transparent to-pink/20" />
      </div>

      {/* Floating Abstract Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-warm-orange/20 rounded-full blur-3xl animate-float" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-pink/15 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-golden/20 rounded-full blur-3xl animate-float-fast" />
        <div className="absolute top-1/3 right-1/3 w-48 h-48 bg-soft-green/15 rounded-full blur-3xl animate-float" />
        
        {/* Geometric shapes */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute top-32 right-32 w-20 h-20 border-2 border-white/10 rounded-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-40 left-32 w-16 h-16 border-2 border-peach/20 rounded-full"
        />
        <motion.div
          animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-20 w-4 h-4 bg-golden/40 rounded-full"
        />
        <motion.div
          animate={{ y: [10, -10, 10], x: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 right-40 w-3 h-3 bg-peach/50 rounded-full"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium">
            <span className="w-2 h-2 bg-golden rounded-full animate-pulse" />
            Crafting unforgettable experiences
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="hero-heading font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mb-8"
        >
          Turning Moments
          <br />
          <span className="text-gradient-light">Into Memories</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="max-w-2xl mx-auto text-lg sm:text-xl text-white/80 leading-relaxed mb-12"
        >
          We create luxury weddings, corporate events, concerts, private
          celebrations, and unforgettable experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => handleScroll('#contact')}
            className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-warm-orange to-pink text-white font-bold text-lg shadow-2xl shadow-warm-orange/30 hover:shadow-warm-orange/50 transition-all duration-500 hover:scale-105"
            style={{ animation: 'pulse-glow 2s ease-in-out infinite' }}
          >
            <span className="relative z-10 flex items-center gap-2">
              Plan Your Event
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </button>
          <button
            onClick={() => handleScroll('#events')}
            className="px-8 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold text-lg hover:bg-white/20 transition-all duration-300 hover:scale-105"
          >
            Explore Events
          </button>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {[
            { num: '500+', label: 'Events' },
            { num: '100+', label: 'Clients' },
            { num: '10+', label: 'Cities' },
            { num: '5+', label: 'Years' },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-2xl px-4 py-4">
              <div className="text-2xl sm:text-3xl font-heading font-bold text-white">{stat.num}</div>
              <div className="text-sm text-white/70">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-white/60 rounded-full" style={{ animation: 'scroll-hint 2s ease-in-out infinite' }} />
        </div>
      </motion.div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 82C1248 74 1344 58 1392 50L1440 42V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z" fill="#FFF8F0"/>
        </svg>
      </div>
    </section>
  );
}
