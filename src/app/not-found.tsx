import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center section-padding">
      <div className="text-center max-w-md">
        <p className="font-display text-8xl font-bold text-tamarind-400/30">404</p>
        <h1 className="heading-display text-3xl mt-4">Page Not Found</h1>
        <p className="text-body mt-3 mb-8">The page you&apos;re looking for doesn&apos;t exist. Let us guide you back.</p>
        <Link href="/" className="btn-primary">Return Home</Link>
      </div>
    </section>
  );
}
