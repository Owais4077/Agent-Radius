import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://agentradius.com'),
  title: "Agent Radius — Pre-Screened & Double Verified Real Estate Leads",
  description: "Harvest today's opportunities, not tomorrow's maybe! Pre-screened, double-verified real estate buyer and seller leads delivered to producing US realtors on autopilot via live warm call transfers.",
  keywords: [
    'Agent Radius',
    'real estate leads',
    'verified buyer leads',
    'verified seller leads',
    'double verified leads',
    'ISA real estate screening',
    'live call transfer real estate',
    'realtor referral network',
    'zip match leads',
    'US real estate referral agreement'
  ],
  authors: [{ name: 'Agent Radius' }],
  creator: 'Agent Radius',
  publisher: 'Agent Radius',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: 'https://agentradius.com',
  },
  openGraph: {
    title: "Agent Radius — Pre-Screened & Double Verified Real Estate Leads",
    description: "Connect with eager buyers and sellers today. 1000+ happy realtors, 300+ listings sold, 3000+ verified leads delivered. Live warm call transfers across your target ZIP codes.",
    url: 'https://agentradius.com',
    siteName: 'Agent Radius',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agent Radius — Harvest Today\'s Opportunities, Not Tomorrow\'s Maybe!',
    description: 'Double-verified, pre-screened buyer and seller leads connected through live calls to top-producing real estate agents.',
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
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#10243A',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://agentradius.com/#organization',
      name: 'Agent Radius',
      legalName: 'Agent Radius — US Real Estate Referral Network',
      url: 'https://agentradius.com',
      logo: 'https://agentradius.com/logo.png',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+1-949-243-8363',
        contactType: 'customer service',
        email: 'support@agentradius.com',
        areaServed: 'US',
        availableLanguage: 'en',
        hoursAvailable: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday'
          ],
          opens: '08:00',
          closes: '19:00'
        }
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: '2605 South Decatur Blvd, Suite 123 Number 455',
        addressLocality: 'Las Vegas',
        addressRegion: 'NV',
        postalCode: '89102',
        addressCountry: 'US'
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.5',
        reviewCount: '1000',
        bestRating: '5',
        worstRating: '1'
      }
    },
    {
      '@type': 'WebSite',
      '@id': 'https://agentradius.com/#website',
      url: 'https://agentradius.com',
      name: 'Agent Radius',
      publisher: {
        '@id': 'https://agentradius.com/#organization'
      }
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="flex flex-col min-h-screen bg-slate-50 text-brand-navy-900 font-sans selection:bg-brand-green-100 selection:text-brand-green-800">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
