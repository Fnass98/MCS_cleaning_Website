
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/toaster'
import WhatsAppButton from '@/components/whatsapp-button'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MCS Cleaning & Facilities - Professional Commercial Cleaning Services | Harrow, Watford, North West London',
  description: 'Professional commercial cleaning services in Harrow, Watford & North West London. CQC compliant healthcare cleaning, office cleaning, end of tenancy, deep cleaning, post-construction. Fully insured, 40+ 5-star reviews. Est. November 2023.',
  keywords: 'commercial cleaning Harrow, commercial cleaning Watford, office cleaning North West London, CQC compliant cleaning, medical cleaning, end of tenancy cleaning, deep cleaning services, post construction cleaning, new build cleaning, Airbnb cleaning, communal cleaning, healthcare facility cleaning, professional cleaning services Harrow, commercial cleaners Watford, cleaning services North West London, insured cleaning services, cleaning contractors London',
  authors: [{ name: 'MCS Cleaning & Facilities' }],
  creator: 'MCS Cleaning & Facilities',
  publisher: 'MCS Cleaning & Facilities',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://mcscleaningfacilities.co.uk'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title: 'MCS Cleaning & Facilities - Professional Commercial Cleaning Services',
    description: 'Professional commercial cleaning services in Harrow, Watford & North West London. CQC compliant, fully insured, 40+ 5-star reviews.',
    url: 'https://mcscleaningfacilities.co.uk',
    siteName: 'MCS Cleaning & Facilities',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MCS Cleaning & Facilities - Professional Commercial Cleaning Services',
    description: 'Professional commercial cleaning services in Harrow, Watford & North West London. CQC compliant, fully insured, 40+ 5-star reviews.',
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
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': 'https://mcscleaningfacilities.co.uk/#business',
      'name': 'MCS Cleaning & Facilities',
      'image': 'https://imgs.search.brave.com/-8vE15PjCgjM6jGXID_GGc1v0co8KOwiBe-vZdZTqUI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bWNzY2xlYW4uY28u/dWsvd3AtY29udGVu/dC91cGxvYWRzLzIw/MTgvMDEvRmFjZWJv/b2tfUHJvZmlsZV9Q/aWMtY29weS00MjV4/MzM0LnBuZw',
      'telephone': '+44 7385 813282',
      'address': {
        '@type': 'PostalAddress',
        'addressLocality': 'Harrow',
        'addressRegion': 'Greater London',
        'addressCountry': 'GB'
      },
      'areaServed': [
        'Harrow',
        'Watford', 
        'Rickmansworth',
        'Northwood',
        'Kenton',
        'Pinner',
        'Hatch End',
        'Wembley',
        'Stanmore',
        'Edgware',
        'Harefield',
        'Northolt',
        'Rayners Lane',
        'Harrow Weald',
        'North West London'
      ],
      'foundingDate': '2023-11',
      'url': 'https://mcscleaningfacilities.co.uk',
      'logo': 'https://imgs.search.brave.com/-8vE15PjCgjM6jGXID_GGc1v0co8KOwiBe-vZdZTqUI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bWNzY2xlYW4uY28u/dWsvd3AtY29udGVu/dC91cGxvYWRzLzIw/MTgvMDEvRmFjZWJv/b2tfUHJvZmlsZV9Q/aWMtY29weS00MjV4/MzM0LnBuZw',
      'sameAs': [
        'https://share.google/QBhyC080WdXwm3MNW'
      ],
      'openingHours': [
        'Mo-Sa 08:00-20:00',
        'Su 08:00-18:00'
      ],
      'priceRange': '££',
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': '5',
        'reviewCount': '40'
      },
      'hasCredential': [
        'Full Public Liability Insurance',
        'CQC Compliant'
      ]
    },
    {
      '@type': 'Service',
      '@id': 'https://mcscleaningfacilities.co.uk/#services',
      'serviceType': 'Commercial Cleaning Services',
      'provider': {
        '@id': 'https://mcscleaningfacilities.co.uk/#business'
      },
      'areaServed': [
        'Harrow',
        'Watford',
        'Rickmansworth', 
        'Northwood',
        'Kenton',
        'Pinner',
        'Hatch End',
        'Wembley',
        'Stanmore',
        'Edgware',
        'Harefield',
        'Northolt',
        'Rayners Lane',
        'Harrow Weald',
        'North West London'
      ],
      'offers': {
        '@type': 'Offer',
        'availability': 'https://schema.org/InStock'
      }
    },
    {
      '@type': 'WebSite',
      '@id': 'https://mcscleaningfacilities.co.uk/#website',
      'url': 'https://mcscleaningfacilities.co.uk',
      'name': 'MCS Cleaning & Facilities',
      'description': 'Professional commercial cleaning services in North West London',
      'publisher': {
        '@id': 'https://mcscleaningfacilities.co.uk/#business'
      },
      'potentialAction': [
        {
          '@type': 'SearchAction',
          'target': {
            '@type': 'EntryPoint',
            'urlTemplate': 'https://mcscleaningfacilities.co.uk/search?q={search_term_string}'
          },
          'query-input': 'required name=search_term_string'
        }
      ]
    }
  ]
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="canonical" href="https://mcscleaningfacilities.co.uk" />
        <meta name="geo.region" content="GB-LON" />
        <meta name="geo.placename" content="Harrow, London" />
        <meta name="geo.position" content="51.5722;-0.3370" />
        <meta name="ICBM" content="51.5722, -0.3370" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <WhatsAppButton />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
