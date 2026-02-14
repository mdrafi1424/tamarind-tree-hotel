import type { Metadata } from 'next';
import Link from 'next/link';
import { PRICING_DATA } from '@/data/site-data';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = { title: 'Pricing', description: 'Room rates and pricing at The Tamarind Tree Hotel, Port Blair. Affordable rates with complimentary breakfast.' };

export default function PricingPage() {
  const formatPrice = (price: number) => price === 0 ? 'Free' : `₹${price.toLocaleString('en-IN')}`;
  return (
    <>
      <PageHeader subtitle="Rates & Pricing" title="Transparent Pricing" description="All room rates include complimentary breakfast, free Wi-Fi, free parking, and access to our restaurant and common areas." />
      <section className="section-padding pb-20 md:pb-28">
        <div className="max-w-[1100px] mx-auto space-y-12">
          {PRICING_DATA.map((section, si) => (
            <ScrollReveal key={section.category} delay={si * 150}>
              <div>
                <h2 className="heading-display text-2xl md:text-3xl mb-6">{section.category}</h2>
                {/* Desktop */}
                <div className="hidden md:block card-luxury overflow-hidden">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-bark-900 text-sand-100">
                        <th className="text-left font-sans text-xs tracking-[0.15em] uppercase py-4 px-6">Description</th>
                        <th className="text-center font-sans text-xs tracking-[0.15em] uppercase py-4 px-6">Off Season</th>
                        <th className="text-center font-sans text-xs tracking-[0.15em] uppercase py-4 px-6">Regular</th>
                        <th className="text-center font-sans text-xs tracking-[0.15em] uppercase py-4 px-6">Peak Season</th>
                      </tr>
                    </thead>
                    <tbody>
                      {section.items.map((item, i) => (
                        <tr key={item.name} className={`border-b border-sand-200/60 last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-sand-50'}`}>
                          <td className="py-4 px-6 font-body text-bark-800">{item.name}</td>
                          <td className="py-4 px-6 text-center font-sans text-sm font-medium text-bark-700">{formatPrice(item.offSeason)}</td>
                          <td className="py-4 px-6 text-center font-sans text-sm font-medium text-bark-700">{formatPrice(item.regular)}</td>
                          <td className="py-4 px-6 text-center font-sans text-sm font-medium text-tamarind-500">{formatPrice(item.peak)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* Mobile */}
                <div className="md:hidden space-y-4">
                  {section.items.map((item) => (
                    <div key={item.name} className="card-luxury p-5">
                      <h3 className="font-body font-semibold text-bark-900 mb-3">{item.name}</h3>
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div><p className="font-sans text-[10px] tracking-wider uppercase text-bark-700/50 mb-1">Off Season</p><p className="font-sans text-sm font-medium">{formatPrice(item.offSeason)}</p></div>
                        <div><p className="font-sans text-[10px] tracking-wider uppercase text-bark-700/50 mb-1">Regular</p><p className="font-sans text-sm font-medium">{formatPrice(item.regular)}</p></div>
                        <div><p className="font-sans text-[10px] tracking-wider uppercase text-tamarind-500 mb-1">Peak</p><p className="font-sans text-sm font-medium text-tamarind-500">{formatPrice(item.peak)}</p></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
          <ScrollReveal>
            <div className="bg-sand-100/60 border border-sand-300/40 rounded-lg p-6 md:p-8">
              <h3 className="font-sans text-xs tracking-[0.2em] uppercase text-tamarind-500 mb-4">Important Notes</h3>
              <ul className="space-y-2 font-body text-sm text-bark-700/70 leading-relaxed">
                <li>• All prices are in INR and inclusive of applicable taxes.</li>
                <li>• Peak season: December to February & major national holidays.</li>
                <li>• Check-in: 11:00 AM | Check-out: 8:00 AM.</li>
                <li>• Children under 6 stay free with existing bedding.</li>
                <li>• Payment accepted: Credit/Debit Cards, UPI, NFC, and Cash.</li>
                <li>• Smoke-free property.</li>
              </ul>
            </div>
          </ScrollReveal>
          <ScrollReveal className="text-center">
            <Link href="/booking" className="btn-primary">Book Your Stay</Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
