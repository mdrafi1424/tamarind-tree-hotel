'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, SITE_CONFIG } from '@/data/site-data';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled
        ? 'bg-sand-50/95 backdrop-blur-md shadow-[0_1px_20px_rgba(0,0,0,0.06)] py-3'
        : 'bg-transparent py-5'
    }`}>
      <nav className="section-padding flex items-center justify-between max-w-[1400px] mx-auto">
        {/* Logo */}
        <Link href="/" className="relative z-50 flex items-center gap-2">
          <span className="text-2xl">🌳</span>
          <div>
            <span className="font-display text-xl md:text-2xl font-bold tracking-tight text-bark-900">
              The Tamarind
            </span>
            <span className="font-display text-xl md:text-2xl font-light text-tamarind-500 ml-1">
              Tree
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href}
              className={`font-sans text-[13px] tracking-[0.15em] uppercase transition-colors duration-300 ${
                pathname === link.href ? 'text-tamarind-500' : 'text-bark-700 hover:text-tamarind-500'
              }`}>{link.label}</Link>
          ))}
          <Link href="/booking" className="btn-primary ml-2">Book Now</Link>
        </div>

        {/* Mobile Hamburger */}
        <button onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden relative z-50 w-10 h-10 flex items-center justify-center"
          aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen}>
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`block h-[1.5px] bg-bark-900 transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[4.5px]' : ''}`} />
            <span className={`block h-[1.5px] bg-bark-900 transition-all duration-300 ${isOpen ? 'opacity-0 scale-0' : ''}`} />
            <span className={`block h-[1.5px] bg-bark-900 transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[4.5px]' : ''}`} />
          </div>
        </button>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-sand-50 z-40 lg:hidden flex flex-col items-center justify-center gap-6 transition-all duration-500 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}>
          {NAV_LINKS.map((link, i) => (
            <Link key={link.href} href={link.href}
              className={`font-display text-3xl transition-all duration-300 ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              } ${pathname === link.href ? 'text-tamarind-500' : 'text-bark-800 hover:text-tamarind-500'}`}
              style={{ transitionDelay: isOpen ? `${i * 80}ms` : '0ms' }}>{link.label}</Link>
          ))}
          <Link href="/booking"
            className={`btn-primary mt-4 transition-all duration-300 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
            style={{ transitionDelay: isOpen ? `${NAV_LINKS.length * 80}ms` : '0ms' }}>Book Now</Link>
        </div>
      </nav>
    </header>
  );
}
