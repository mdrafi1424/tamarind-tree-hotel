import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ROOMS } from '@/data/site-data';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = { title: 'Rooms', description: 'Explore comfortable rooms at The Tamarind Tree Hotel — AC rooms with free Wi-Fi, breakfast, and modern amenities in Port Blair.' };

export default function RoomsPage() {
  return (
    <>
      <PageHeader subtitle="Accommodations" title="Our Rooms" description="All rooms feature air conditioning, free Wi-Fi, attached bathrooms, and complimentary breakfast. Choose the room that best fits your stay." />
      <section className="section-padding pb-20 md:pb-28">
        <div className="max-w-[1400px] mx-auto space-y-12 lg:space-y-16">
          {ROOMS.map((room, i) => (
            <ScrollReveal key={room.id} delay={100}>
              <article className={`card-luxury grid grid-cols-1 lg:grid-cols-2`}>
                <div className={`relative h-72 md:h-80 lg:h-[450px] overflow-hidden ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                  <Image src={room.image} alt={room.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                </div>
                <div className={`p-8 md:p-10 lg:p-14 flex flex-col justify-center ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  <p className="font-sans text-xs tracking-[0.3em] uppercase text-tamarind-500 mb-2">From {room.currency}{room.price} {room.priceNote}</p>
                  <h2 className="heading-display text-2xl md:text-3xl">{room.name}</h2>
                  <p className="mt-4 text-body">{room.description}</p>
                  <div className="mt-6 flex flex-wrap gap-4 text-sm font-sans text-bark-700/70">
                    <span className="flex items-center gap-1.5">🛏️ {room.bed} Bed</span>
                    <span className="flex items-center gap-1.5">👥 Up to {room.capacity} guests</span>
                    <span className="flex items-center gap-1.5">📐 {room.size}</span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {room.features.map((f) => (
                      <span key={f} className="font-sans text-[11px] tracking-wide uppercase px-3 py-1.5 bg-sand-100 text-bark-700/60 rounded-sm">{f}</span>
                    ))}
                  </div>
                  <Link href="/booking" className="btn-primary mt-8 self-start">Book This Room</Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
