
import type {Metadata} from 'next';
import './globals.css';
import {Navbar} from '@/components/navbar';
import {Footer} from '@/components/footer';
import {Toaster} from '@/components/ui/toaster';
import {TravelAssistant} from '@/components/travel-assistant';

export const metadata: Metadata = {
  title: 'Travora | Explore the World Smarter',
  description: 'A premium travel booking platform with AI-powered trip planning.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 relative">
          {children}
        </main>
        <TravelAssistant />
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
