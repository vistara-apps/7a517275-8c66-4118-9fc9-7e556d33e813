import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'RightsGuard - Know Your Rights',
  description: 'Instant access to rights information and documentation tools during police interactions',
  keywords: ['civil rights', 'police interactions', 'legal rights', 'documentation', 'safety'],
  authors: [{ name: 'RightsGuard Team' }],
  creator: 'RightsGuard',
  publisher: 'RightsGuard',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'RightsGuard - Know Your Rights',
    description: 'Instant access to rights information and documentation tools during police interactions',
    url: '/',
    siteName: 'RightsGuard',
    images: [
      {
        url: '/api/og',
        width: 1200,
        height: 630,
        alt: 'RightsGuard - Know Your Rights',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RightsGuard - Know Your Rights',
    description: 'Instant access to rights information and documentation tools during police interactions',
    images: ['/api/og'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // Base Mini App specific metadata
  other: {
    'fc:frame': 'vNext',
    'fc:frame:title': process.env.NEXT_PUBLIC_FRAME_METADATA_TITLE || 'RightsGuard - Know Your Rights',
    'fc:frame:description': process.env.NEXT_PUBLIC_FRAME_METADATA_DESCRIPTION || 'Instant access to rights information during police interactions',
    'fc:frame:image': process.env.NEXT_PUBLIC_FRAME_METADATA_IMAGE || '/api/og',
    'fc:frame:button:1': 'Get Rights Info',
    'fc:frame:button:1:action': 'post',
    'fc:frame:button:2': 'Start Recording',
    'fc:frame:button:2:action': 'post',
    'fc:frame:button:3': 'View Scripts',
    'fc:frame:button:3:action': 'post',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: 'cover',
  },
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'hsl(225 12% 95%)' },
    { media: '(prefers-color-scheme: dark)', color: 'hsl(220 10% 15%)' },
  ],
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: 'hsl(140 60% 50%)' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preload critical resources */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        
        {/* PWA meta tags */}
        <meta name="application-name" content="RightsGuard" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="RightsGuard" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="hsl(140 60% 50%)" />
        <meta name="msapplication-tap-highlight" content="no" />
        
        {/* Security headers */}
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />
        
        {/* Base Mini App specific meta tags */}
        <meta name="frame-options" content="ALLOWALL" />
        <meta name="farcaster:frame" content="vNext" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <div className="miniapp-container safe-area-top safe-area-bottom">
          <Providers>
            <div className="miniapp-content">
              {children}
            </div>
          </Providers>
        </div>
      </body>
    </html>
  );
}

