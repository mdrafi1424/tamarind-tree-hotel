import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_CONFIG, AMENITIES_GROUPED } from '@/data/site-data';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = { title: 'About Us', description: 'Learn about The Tamarind Tree Hotel & Restaurant — a 3-star hotel in Sri Vijaya Puram, Andaman Islands, known for great food and warm hospitality.' };

export default function AboutPage() {
  return (
    <>
      <PageHeader subtitle="Our Story" title="About The Tamarind Tree" description="A 3-star hotel in the heart of Sri Vijaya Puram, known for warm hospitality, mind-blowing food, and comfortable rooms." />
      <section className="section-padding pb-16 md:pb-24">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <ScrollReveal>
              <div className="relative">
                <Image src="/images/hotel-exterior.jpg" alt="The Tamarind Tree Hotel" width={700} height={500} className="rounded-lg w-full h-auto object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-tamarind-500 text-white p-4 md:p-6 rounded-lg">
                  <span className="font-display text-3xl md:text-4xl font-bold">4.4</span>
                  <p className="font-sans text-[10px] tracking-wider uppercase mt-1">Google Rating</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div>
                <h2 className="heading-display text-2xl md:text-3xl mb-6">Welcome to Your Andaman Home</h2>
                <div className="space-y-4 text-body">
                  <p>The Tamarind Tree Hotel & Restaurant is a well-rated 3-star property located at Dudhline Junction on Shadipur Road in Sri Vijaya Puram (Port Blair), Andaman and Nicobar Islands.</p>
                  <p>We are just 1.1 miles from Corbyn&apos;s Cove Beach and conveniently close to Veer Savarkar International Airport. Our hotel features a bar, a multi-cuisine restaurant with panoramic sea views, and comfortable rooms fitted with modern amenities.</p>
                  <p>Whether you&apos;re visiting the Andamans for the stunning beaches, snorkelling and diving, or simply to unwind on an island paradise, The Tamarind Tree is your ideal base. Our guests consistently praise our delicious food, friendly staff, and unbeatable value.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Amenities Detail */}
      <section className="section-spacing section-padding bg-bark-900 relative">
        <div className="max-w-[1400px] mx-auto relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-xl mx-auto mb-14">
              <p className="font-sans text-xs tracking-[0.3em] uppercase text-tamarind-400 mb-4">Facilities</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white">Everything You Need</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {AMENITIES_GROUPED.map((group, i) => (
              <ScrollReveal key={group.title} delay={i * 100}>
                <div className="p-6 border border-sand-200/10 rounded-lg hover:border-tamarind-400/30 transition-all duration-300">
                  <span className="text-2xl block mb-3">{group.icon}</span>
                  <h3 className="font-display text-lg font-semibold text-white mb-3">{group.title}</h3>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="font-body text-sm text-sand-300/60 flex items-center gap-2">
                        <svg className="w-3.5 h-3.5 text-ocean-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="section-spacing section-padding">
        <div className="max-w-[1400px] mx-auto text-center">
          <ScrollReveal>
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-tamarind-500 mb-4">Location Highlights</p>
            <h2 className="heading-display text-2xl md:text-3xl mb-8">Perfectly Located</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mb-10">
              {[
                { label: 'Corbyn\'s Cove Beach', dist: '1.1 mi' },
                { label: 'VIR Savarkar Airport', dist: 'Nearby' },
                { label: 'City Centre', dist: 'Central' },
                { label: 'Ferry Terminal', dist: 'Short drive' },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <p className="font-display text-xl font-bold text-ocean-500">{item.dist}</p>
                  <p className="font-sans text-xs text-bark-700/60 mt-1">{item.label}</p>
                </div>
              ))}
            </div>
            <Link href="/booking" className="btn-primary">Book Your Stay</Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
