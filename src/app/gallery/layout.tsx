import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Gallery', description: 'Photo gallery of The Tamarind Tree Hotel — rooms, restaurant, lobby, and surroundings in Port Blair, Andaman.' };
export default function GalleryLayout({ children }: { children: React.ReactNode }) { return <>{children}</>; }
