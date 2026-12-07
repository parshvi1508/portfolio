import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Caveat, Playfair_Display } from 'next/font/google'
import './globals.css'
import { META } from '@/lib/data'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
  weight: ['400', '600'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  weight: ['400', '500'],
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  metadataBase: new URL(META.url),
  title: {
    default: META.title,
    template: `%s | Parshvi Jain`,
  },
  description: META.description,
  authors: [{ name: META.name }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: META.url,
    siteName: META.name,
    title: META.title,
    description: META.description,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: META.title }],
  },
  twitter: {
    card: 'summary_large_image',
    title: META.title,
    description: META.description,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} ${caveat.variable} ${playfair.variable}`}>
      <body>
        {children}
      </body>
    </html>
  )
}
