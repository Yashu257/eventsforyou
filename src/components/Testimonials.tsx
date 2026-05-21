import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const testimonials = [
  {
    name: 'Sarah & James',
    role: 'Wedding Couple',
    text: 'Events For You made our wedding magical beyond imagination. Every detail was perfect, and our guests are still talking about it!',
    avatar: '👩‍❤️‍👨',
    rating: 5,
  },
  {
    name: 'Priya Sharma',
    role: 'Corporate Client',
    text: 'Professional, creative, and perfectly executed. Our product launch was a massive success thanks to their incredible team.',
    avatar: '👩‍💼',
    rating: 5,
  },
  {
    name: 'Rahul Mehra',
    role: 'Birthday Celebration',
    text: 'They turned my daughter\'s birthday into a fairy tale. The attention to detail and creativity was absolutely stunning.',
    avatar: '👨‍👧',
    rating: 5,
  },
  {
    name: 'Ananya Patel',
    role: 'Fashion Show Organizer',
    text: 'The stage design and coordination were world-class. Events For You understands luxury and delivers beyond expectations.',
    avatar: '💃',
    rating: 5,
  },
  {
    name: 'Vikram & Meera',
    role: 'Anniversary Couple',
    text: 'Our 25th anniversary celebration was nothing short of spectacular. The team went above and beyond to make it special.',
    avatar: '💑',
    rating: 5,
  },
  {
    name: 'DJ Arjun',
    role: 'Music Festival Artist',
    text: 'Working with Events For You was an incredible experience. The production quality and crowd energy were phenomenal.',
    avatar: '🎧',
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const doubled = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="relative bg-cream py-24 sm:py-32 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 w-80 h-80 bg-pink/10 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-warm-orange/10 rounded-full blur-3xl animate-float-slow pointer-events-none" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-warm-orange/10 text-warm-orange font-semibold text-sm mb-4">
            Testimonials
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-deep-purple leading-tight mb-4">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-deep-purple/60">
            Real stories from real clients who trusted us with their most precious moments.
          </p>
        </motion.div>
      </div>

      {/* Auto-scrolling testimonials */}
      <div className="overflow-hidden">
        <div className="testimonial-track flex gap-6 px-6" style={{ width: 'max-content' }}>
          {doubled.map((t, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-80 sm:w-96 bg-white rounded-3xl p-8 shadow-xl shadow-black/5 border border-white/50 group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="text-golden text-lg">★</span>
                ))}
              </div>
              <p className="text-deep-purple/80 leading-relaxed mb-6 italic font-light">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-warm-orange/20 to-pink/20 flex items-center justify-center text-2xl">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-heading font-bold text-deep-purple">{t.name}</div>
                  <div className="text-sm text-deep-purple/50">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 40L60 50C120 60 240 80 360 85C480 90 600 80 720 70C840 60 960 50 1080 45C1200 40 1320 40 1380 40L1440 40V100H0Z" fill="#2D1B69"/>
        </svg>
      </div>
    </section>
  );
}
