import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Book Your Stay', description: 'Book a room at The Tamarind Tree Hotel, Port Blair. Easy online booking with WhatsApp confirmation.' };
export default function BookingLayout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
