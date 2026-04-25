// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AnnouncementBar from '@/components/layout/AnnouncementBar';

export const metadata: Metadata = {
  title: 'Drop The Vibe — Fashion. Culture. Community.',
  description: 'The platform where fashion enthusiasts discover drops, connect with designers, and feel the vibe.',
  keywords: ['fashion', 'streetwear', 'culture', 'drops', 'community', 'vibe', 'apparel'],
  openGraph: {
    title: 'Drop The Vibe',
    description: 'Fashion. Culture. Community.',
    type: 'website',
  },
  icons: {
    icon: '/dropthevibe_logo.png',

  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-canvas text-ink min-h-screen overflow-x-hidden">
        <AnnouncementBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}