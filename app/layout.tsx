import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://trustedbuildr.pt'),
  title: {
    default: 'TrustedBuildr.pt - Verified Construction Marketplace',
    template: '%s | TrustedBuildr.pt',
  },
  description: 'From Land to Living — Trust Every Build. Verified marketplace for land, off-plan projects, and construction partners in Portugal.',
  keywords: ['real estate Portugal', 'land for sale', 'off-plan projects', 'verified developers', 'construction Portugal', 'Algarve property', 'blockchain escrow'],
  authors: [{ name: 'TrustedBuildr' }],
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    alternateLocale: 'en_US',
    url: 'https://trustedbuildr.pt',
    siteName: 'TrustedBuildr.pt',
    title: 'TrustedBuildr.pt - From Land to Living',
    description: 'Verified marketplace for land, projects, and construction partners in Portugal',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TrustedBuildr.pt',
    description: 'From Land to Living — Trust Every Build',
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
  verification: {
    // Add Google Search Console verification
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" suppressHydrationWarning>
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
