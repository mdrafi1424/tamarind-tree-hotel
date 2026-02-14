import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/site-data';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = { title: 'Contact', description: 'Contact The Tamarind Tree Hotel & Restaurant, Port Blair. Call, WhatsApp, or visit us at Dudhline Junction, Shadipur Road.' };

export default function ContactPage() {
  return (
    <>
      <PageHeader subtitle="Get in Touch" title="Contact Us" description="We're here to help with reservations, tour packages, and any enquiries about your Andaman trip." />
      <section className="section-padding pb-20 md:pb-28">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <ScrollReveal>
              <div>
                <h2 className="heading-display text-2xl md:text-3xl mb-8">Reach Us Directly</h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-sand-100 flex items-center justify-center flex-shrink-0"><span className="text-lg">📍</span></div>
                    <div>
                      <h3 className="font-sans text-xs tracking-[0.15em] uppercase text-tamarind-500 mb-1">Address</h3>
                      <p className="font-body text-bark-700">{SITE_CONFIG.address}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-sand-100 flex items-center justify-center flex-shrink-0"><span className="text-lg">📞</span></div>
                    <div>
                      <h3 className="font-sans text-xs tracking-[0.15em] uppercase text-tamarind-500 mb-1">Phone / WhatsApp</h3>
                      <a href={`tel:${SITE_CONFIG.phone}`} className="font-body text-bark-700 hover:text-tamarind-500 transition-colors">{SITE_CONFIG.phone}</a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-sand-100 flex items-center justify-center flex-shrink-0"><span className="text-lg">✉️</span></div>
                    <div>
                      <h3 className="font-sans text-xs tracking-[0.15em] uppercase text-tamarind-500 mb-1">Email</h3>
                      <a href={`mailto:${SITE_CONFIG.email}`} className="font-body text-bark-700 hover:text-tamarind-500 transition-colors">{SITE_CONFIG.email}</a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-sand-100 flex items-center justify-center flex-shrink-0"><span className="text-lg">🕐</span></div>
                    <div>
                      <h3 className="font-sans text-xs tracking-[0.15em] uppercase text-tamarind-500 mb-1">Check-in / Check-out</h3>
                      <p className="font-body text-bark-700">Check-in: {SITE_CONFIG.checkinTime} | Check-out: {SITE_CONFIG.checkoutTime}</p>
                      <p className="font-body text-bark-700/60 text-sm mt-1">Front Desk: 24 hours, 7 days a week</p>
                    </div>
                  </div>
                </div>
                <div className="mt-10 rounded-lg overflow-hidden shadow-md">
                  <iframe src={SITE_CONFIG.mapEmbedUrl} width="100%" height="300" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="The Tamarind Tree Hotel Location" className="w-full" />
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="card-luxury p-8 md:p-10">
                <h2 className="heading-display text-2xl mb-2">Send an Enquiry</h2>
                <p className="text-body text-sm mb-8">We typically respond within a few hours.</p>
                <form className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block font-sans text-xs tracking-wider uppercase text-bark-700/60 mb-2">Full Name</label>
                      <input type="text" id="contact-name" className="input-field" placeholder="Your name" required />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block font-sans text-xs tracking-wider uppercase text-bark-700/60 mb-2">Phone</label>
                      <input type="tel" id="contact-phone" className="input-field" placeholder="+91 98765 43210" required />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block font-sans text-xs tracking-wider uppercase text-bark-700/60 mb-2">Subject</label>
                    <input type="text" id="contact-subject" className="input-field" placeholder="Room availability, tour packages..." />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block font-sans text-xs tracking-wider uppercase text-bark-700/60 mb-2">Message</label>
                    <textarea id="contact-message" rows={5} className="input-field resize-none" placeholder="Tell us how we can help..." required />
                  </div>
                  <button type="submit" className="btn-primary w-full">Send Message</button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
