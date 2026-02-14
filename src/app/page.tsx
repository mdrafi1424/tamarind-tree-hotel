import Link from 'next/link';
import Image from 'next/image';
import { ROOMS, SITE_CONFIG, AMENITIES_GROUPED, REVIEWS } from '@/data/site-data';
import ScrollReveal from '@/components/ScrollReveal';

export default function HomePage() {
  return (
    <>
      {/* ═══════════════════════ HERO ═══════════════════════ */}
      <section className="relative h-screen min-h-[600px] max-h-[1000px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/hotel-exterior.jpg" alt="The Tamarind Tree Hotel exterior" fill priority className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-bark-900/80 via-bark-900/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-bark-900/40 via-transparent to-transparent" />
        </div>
        <div className="relative z-10 section-padding max-w-[1400px] mx-auto w-full">
          <div className="max-w-2xl">
            <p className="font-sans text-xs tracking-[0.35em] uppercase text-ocean-300 mb-5 animate-fade-in">
              🌳 Welcome to {SITE_CONFIG.name}
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight animate-fade-up">
              Your Island<br />
              <span className="text-ocean-300">Retreat</span>
            </h1>
            <p className="mt-6 font-body text-lg md:text-xl text-sand-200/80 max-w-lg leading-relaxed animate-fade-up animate-delay-200">
              Warm hospitality, delicious food, and pristine beaches await you in the heart of Sri Vijaya Puram, Andaman Islands.
            </p>
            <div className="mt-4 flex items-center gap-1 animate-fade-up animate-delay-300">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-5 h-5 ${i < Math.round(SITE_CONFIG.rating) ? 'text-yellow-400' : 'text-sand-500/30'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
              <span className="font-sans text-sm text-sand-200/70 ml-2">{SITE_CONFIG.rating} / 5 — {SITE_CONFIG.totalReviews} Google Reviews</span>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 animate-fade-up animate-delay-400">
              <Link href="/booking" className="btn-primary !bg-tamarind-500 hover:!bg-tamarind-600">Book Your Stay</Link>
              <Link href="/rooms" className="btn-outline !border-sand-200/40 !text-sand-100 hover:!bg-sand-100/10">Explore Rooms</Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-fade-in animate-delay-700">
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-sand-200/50">Scroll</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-sand-200/50 to-transparent" />
        </div>
      </section>

      {/* ═══════════════════════ STATS STRIP ═══════════════════════ */}
      <section className="bg-bark-900 py-8 md:py-10">
        <div className="section-padding max-w-[1400px] mx-auto flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { number: '⭐ 4.4', label: 'Google Rating' },
            { number: '38+', label: 'Happy Reviews' },
            { number: '3★', label: 'Star Hotel' },
            { number: '24/7', label: 'Front Desk' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <span className="font-display text-2xl md:text-3xl font-bold text-tamarind-400">{stat.number}</span>
              <p className="font-sans text-[11px] tracking-[0.15em] uppercase text-sand-300/60 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════ ROOMS ═══════════════════════ */}
      <section className="section-spacing section-padding">
        <div className="max-w-[1400px] mx-auto">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-tamarind-500 mb-4">Accommodations</p>
              <h2 className="heading-display text-3xl md:text-4xl lg:text-5xl">Comfortable Rooms</h2>
              <p className="mt-4 font-body text-bark-700/60 leading-relaxed">
                Each room is thoughtfully designed for your comfort with modern amenities, air conditioning, and complimentary breakfast.
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {ROOMS.map((room, i) => (
              <ScrollReveal key={room.id} delay={i * 150}>
                <article className="card-luxury group">
                  <div className="relative h-64 md:h-72 overflow-hidden">
                    <Image src={room.image} alt={room.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                    <div className="absolute top-4 right-4 bg-bark-900/80 backdrop-blur-sm px-3 py-1.5 rounded-sm">
                      <span className="font-sans text-xs text-ocean-300 font-medium">From {room.currency}{room.price}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-bark-900">{room.name}</h3>
                    <p className="mt-2 font-body text-sm text-bark-700/60">{room.shortDesc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {room.features.slice(0, 4).map((f) => (
                        <span key={f} className="font-sans text-[11px] tracking-wide uppercase px-2.5 py-1 bg-sand-100 text-bark-700/70 rounded-sm">{f}</span>
                      ))}
                    </div>
                    <Link href="/booking" className="mt-6 inline-flex items-center gap-2 font-sans text-xs tracking-[0.15em] uppercase text-tamarind-500 hover:text-tamarind-600 transition-colors group/link">
                      Book This Room
                      <svg className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="text-center mt-12">
            <Link href="/rooms" className="btn-outline">View All Rooms</Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════ AMENITIES ═══════════════════════ */}
      <section className="section-spacing bg-bark-900 relative">
        <div className="section-padding max-w-[1400px] mx-auto relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-tamarind-400 mb-4">What We Offer</p>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white">Hotel Amenities</h2>
              <p className="mt-4 font-body text-sand-300/60 leading-relaxed">Everything you need for a comfortable and memorable stay on the islands.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
            {AMENITIES_GROUPED.map((group, i) => (
              <ScrollReveal key={group.title} delay={i * 100}>
                <div className="text-center p-6 rounded-lg border border-sand-200/10 hover:border-tamarind-400/30 transition-all duration-300 group">
                  <span className="text-3xl block mb-3 transition-transform duration-300 group-hover:scale-110">{group.icon}</span>
                  <h3 className="font-sans text-xs tracking-[0.1em] uppercase text-sand-200/80">{group.title}</h3>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ RESTAURANT CTA ═══════════════════════ */}
      <section className="section-spacing section-padding">
        <div className="max-w-[1400px] mx-auto">
          <ScrollReveal>
            <div className="relative rounded-lg overflow-hidden">
              <Image src="/images/restaurant.jpg" alt="Tamarind Tree rooftop restaurant" width={1200} height={500} className="w-full h-64 md:h-80 lg:h-96 object-cover" sizes="100vw" />
              <div className="absolute inset-0 bg-bark-900/60 flex items-center justify-center">
                <div className="text-center px-6">
                  <p className="font-sans text-xs tracking-[0.3em] uppercase text-ocean-300 mb-4">Dine With Us</p>
                  <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-xl mx-auto">
                    Rooftop Restaurant with Sea Views
                  </h2>
                  <p className="mt-4 font-body text-sand-200/70 max-w-md mx-auto">
                    Enjoy delicious Indian cuisine — Halal & Kosher options available. Complimentary breakfast for all guests.
                  </p>
                  <Link href="/contact" className="btn-primary !bg-tamarind-500 hover:!bg-tamarind-600 mt-8">Get in Touch</Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════ REVIEWS ═══════════════════════ */}
      <section className="section-spacing section-padding bg-sand-100/50">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-tamarind-500 mb-6">Guest Reviews</p>
            <div className="space-y-8">
              {REVIEWS.map((review, i) => (
                <div key={i} className="card-luxury p-6 md:p-8 text-left">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(review.rating)].map((_, j) => (
                      <svg key={j} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                  <p className="font-body text-lg text-bark-800 italic">&ldquo;{review.text}&rdquo;</p>
                  <p className="mt-3 font-sans text-xs text-bark-700/50">{review.author}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
