import ScrollReveal from './ScrollReveal';

interface PageHeaderProps { title: string; subtitle?: string; description?: string; }

export default function PageHeader({ title, subtitle, description }: PageHeaderProps) {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 section-padding overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-tamarind-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-ocean-300/10 rounded-full blur-3xl" />
      </div>
      <div className="max-w-[1400px] mx-auto">
        <ScrollReveal>
          {subtitle && <p className="font-sans text-xs tracking-[0.3em] uppercase text-tamarind-500 mb-4">{subtitle}</p>}
          <h1 className="heading-display text-4xl md:text-5xl lg:text-6xl text-balance">{title}</h1>
          {description && <p className="mt-5 font-body text-lg text-bark-700/70 max-w-2xl leading-relaxed">{description}</p>}
          <div className="accent-divider mt-8" />
        </ScrollReveal>
      </div>
    </section>
  );
}
