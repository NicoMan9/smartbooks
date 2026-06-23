import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@/contexts/AuthContext';
import { LocaleProvider } from '@/contexts/LocaleContext';
import BottomNav from '@/components/BottomNav';
import LocaleHtml from '@/components/LocaleHtml';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SmartBooks Ideas',
  description: 'Trova l\'idea giusta per il tuo prossimo libretto. Idee personalizzate ogni giorno.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body className={`${inter.className} bg-gray-50 min-h-screen pb-20`}>
        <AuthProvider>
          <LocaleProvider>
            <LocaleHtml />
            {children}
            <BottomNav />
          </LocaleProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
