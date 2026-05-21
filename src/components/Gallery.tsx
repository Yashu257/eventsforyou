const galleryImages = [
  { src: '/images/event-wedding.jpg', alt: 'Wedding' },
  { src: '/images/event-concert.jpg', alt: 'Concert' },
  { src: '/images/event-fashion.jpg', alt: 'Fashion' },
  { src: '/images/event-corporate.jpg', alt: 'Corporate' },
  { src: '/images/event-dj.jpg', alt: 'DJ Night' },
  { src: '/images/event-party.jpg', alt: 'Party' },
  { src: '/images/event-luxury.jpg', alt: 'Luxury' },
  { src: '/images/about-collage.jpg', alt: 'Event' },
];

export default function GalleryStrip() {
  const doubled = [...galleryImages, ...galleryImages];

  return (
    <section id="gallery" className="relative bg-white py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-10">
        <span className="inline-block px-4 py-1.5 rounded-full bg-warm-orange/10 text-warm-orange font-semibold text-sm mb-4">
          Gallery
        </span>
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-deep-purple leading-tight">
          Moments We <span className="text-gradient">Captured</span>
        </h2>
      </div>

      {/* Top row - scrolling right */}
      <div className="overflow-hidden mb-4">
        <div className="gallery-strip flex gap-4">
          {doubled.map((img, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-72 sm:w-96 h-52 sm:h-64 rounded-3xl overflow-hidden group cursor-pointer relative"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-purple/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-4 left-4 text-white font-heading font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {img.alt}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom row - scrolling left */}
      <div className="overflow-hidden">
        <div className="gallery-strip flex gap-4" style={{ animationDirection: 'reverse' }}>
          {[...doubled].reverse().map((img, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-60 sm:w-80 h-44 sm:h-56 rounded-3xl overflow-hidden group cursor-pointer relative"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-warm-orange/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
