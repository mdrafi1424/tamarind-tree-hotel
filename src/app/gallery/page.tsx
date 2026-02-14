'use client';
import { useState } from 'react';
import Image from 'next/image';
import { GALLERY_IMAGES } from '@/data/site-data';
import PageHeader from '@/components/PageHeader';
import ScrollReveal from '@/components/ScrollReveal';

const categories = ['All', ...Array.from(new Set(GALLERY_IMAGES.map((img) => img.category)))];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const filtered = activeCategory === 'All' ? GALLERY_IMAGES : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  return (
    <>
      <PageHeader subtitle="Visual Journey" title="Gallery" description="Take a look at our hotel, rooms, restaurant, and common areas." />
      <section className="section-padding pb-20 md:pb-28">
        <div className="max-w-[1400px] mx-auto">
          <ScrollReveal className="mb-10">
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className={`font-sans text-[11px] tracking-[0.15em] uppercase px-4 py-2 rounded-sm transition-all duration-300 ${
                    activeCategory === cat ? 'bg-tamarind-500 text-white' : 'bg-sand-100 text-bark-700/60 hover:bg-sand-200'}`}>{cat}</button>
              ))}
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((img, i) => (
              <ScrollReveal key={`${img.src}-${activeCategory}`} delay={(i % 6) * 80}>
                <button onClick={() => setLightbox(i)} className="w-full block relative group rounded-lg overflow-hidden cursor-pointer aspect-[4/3]" aria-label={`View ${img.alt}`}>
                  <Image src={img.src} alt={img.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                  <div className="absolute inset-0 bg-bark-900/0 group-hover:bg-bark-900/30 transition-all duration-500 flex items-center justify-center">
                    <span className="font-sans text-xs tracking-[0.2em] uppercase text-white opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">{img.category}</span>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      {lightbox !== null && (
        <div className="fixed inset-0 z-[60] bg-bark-900/95 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button onClick={() => setLightbox(null)} className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-white hover:text-tamarind-400 transition-colors" aria-label="Close">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          {lightbox > 0 && <button onClick={(e) => { e.stopPropagation(); setLightbox(lightbox - 1); }} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white hover:text-tamarind-400" aria-label="Previous"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg></button>}
          {lightbox < filtered.length - 1 && <button onClick={(e) => { e.stopPropagation(); setLightbox(lightbox + 1); }} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white hover:text-tamarind-400" aria-label="Next"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" /></svg></button>}
          <div className="max-w-4xl max-h-[85vh] relative" onClick={(e) => e.stopPropagation()}>
            <Image src={filtered[lightbox].src} alt={filtered[lightbox].alt} width={900} height={600} className="w-full h-auto max-h-[85vh] object-contain rounded-lg" />
            <p className="text-center mt-4 font-body text-sm text-sand-300/70">{filtered[lightbox].alt}</p>
          </div>
        </div>
      )}
    </>
  );
}
