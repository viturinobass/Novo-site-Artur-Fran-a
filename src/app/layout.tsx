import type { Metadata } from 'next';
import { cn } from '@/lib/utils';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { EditModeProvider } from '@/context/EditModeProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Zenith Yoga - Calma, Equilíbrio e Bem-Estar',
  description: 'Site moderno, minimalista e responsivo para um professor de Yoga.',
  keywords: ['Yoga', 'Meditação', 'Bem-estar', 'Aulas de Yoga', 'Zenith Yoga'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alegreya:wght@400;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased flex flex-col'
        )}
      >
        <FirebaseClientProvider>
          <EditModeProvider>
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
            <Toaster />
          </EditModeProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
