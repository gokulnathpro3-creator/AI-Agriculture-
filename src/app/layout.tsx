import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AppProvider } from '@/contexts/app-context';
import { ClientLayout } from './client-layout';

export const metadata: Metadata = {
  title: 'Naveena Vivasayi',
  description: 'ஒரு நவீன விவசாய உதவியாளர்',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <AppProvider>
          <ClientLayout>
            {children}
          </ClientLayout>
          <Toaster />
        </AppProvider>
      </body>
    </html>
  );
}
