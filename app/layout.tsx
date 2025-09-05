import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'RightsGuard - Know Your Rights',
  description: 'Instant access to rights information and documentation tools during police interactions',
  keywords: 'civil rights, police interactions, legal protection, know your rights',
  authors: [{ name: 'RightsGuard Team' }],
  openGraph: {
    title: 'RightsGuard - Know Your Rights',
    description: 'Instant access to rights information and documentation tools during police interactions',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
