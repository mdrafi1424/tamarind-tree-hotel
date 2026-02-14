import Link from 'next/link';
import { SITE_CONFIG, NAV_LINKS } from '@/data/site-data';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-bark-900 text-sand-200 relative overflow-hidden">
      <div className="h-[2px] bg-gradient-to-r from-transparent via-tamarind-500 to-transparent" />
      <div className="section-padding max-w-[1400px] mx-auto py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 mb-4">
              <span className="text-2xl">🌳</span>
              <div>
                <span className="font-display text-xl font-bold text-white">The Tamarind</span>
                <span className="font-display text-xl font-light text-tamarind-400 ml-1">Tree</span>
              </div>
            </Link>
            <p className="font-body text-sm text-sand-400 leading-relaxed max-w-xs">
              Your island retreat in the Andamans. Warm hospitality, delicious food, and comfortable stays in Sri Vijaya Puram.
            </p>
            <div className="mt-4 flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-4 h-4 ${i < Math.round(SITE_CONFIG.rating) ? 'text-yellow-400' : 'text-sand-500/30'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              ))}
              <span className="font-sans text-xs text-sand-400 ml-1">{SITE_CONFIG.rating} ({SITE_CONFIG.totalReviews} reviews)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-xs tracking-[0.2em] uppercase text-tamarind-400 mb-5">Explore</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-body text-sm text-sand-300 hover:text-tamarind-400 transition-colors duration-300">{link.label}</Link>
                </li>
              ))}
              <li><Link href="/booking" className="font-body text-sm text-sand-300 hover:text-tamarind-400 transition-colors duration-300">Book Now</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-xs tracking-[0.2em] uppercase text-tamarind-400 mb-5">Contact</h3>
            <ul className="space-y-3 font-body text-sm text-sand-300">
              <li>{SITE_CONFIG.addressShort}</li>
              <li><a href={`tel:${SITE_CONFIG.phone}`} className="hover:text-tamarind-400 transition-colors">{SITE_CONFIG.phone}</a></li>
              <li><a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-tamarind-400 transition-colors">{SITE_CONFIG.email}</a></li>
              <li className="pt-2 text-sand-400">Check-in: {SITE_CONFIG.checkinTime}</li>
              <li className="text-sand-400">Check-out: {SITE_CONFIG.checkoutTime}</li>
            </ul>
          </div>

          {/* Social & Map */}
          <div>
            <h3 className="font-sans text-xs tracking-[0.2em] uppercase text-tamarind-400 mb-5">Follow Us</h3>
            <div className="flex gap-4 mb-6">
              {Object.entries(SITE_CONFIG.socials).map(([platform, url]) => (
                <a key={platform} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Follow us on ${platform}`}
                  className="w-10 h-10 rounded-full border border-sand-400/30 flex items-center justify-center text-sand-300 hover:border-tamarind-400 hover:text-tamarind-400 transition-all duration-300">
                  {platform === 'instagram' && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  )}
                  {platform === 'facebook' && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  )}
                </a>
              ))}
            </div>
            <a href={SITE_CONFIG.mapLink} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-sans text-xs tracking-wider uppercase text-sand-400 hover:text-tamarind-400 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"/></svg>
              Get Directions
            </a>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-sand-400/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-sand-400/60">© {currentYear} {SITE_CONFIG.name} Hotel & Restaurant. All rights reserved.</p>
          <div className="flex gap-6 font-sans text-xs text-sand-400/60">
            <a href="#" className="hover:text-tamarind-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-tamarind-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
