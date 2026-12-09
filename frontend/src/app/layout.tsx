import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import localFont from 'next/font/local'
import { Suspense } from 'react'
import './globals.css'
import Providers from '@/components/providers/Providers'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ScrollProgress from '@/components/layout/ScrollProgress'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

const poppins = Poppins({ 
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
  preload: true,
})

// Fonts stored in src/fonts (SIL Open Font License) rather than fetched from
// Google at build time, so they load even on a slow or offline connection.
const spaceGrotesk = localFont({
  src: '../fonts/SpaceGrotesk-Variable-latin.woff2',
  weight: '300 700',
  variable: '--font-display',
  display: 'swap',
  fallback: ['Inter', 'system-ui', 'sans-serif'],
})

const jetbrainsMono = localFont({
  src: '../fonts/JetBrainsMono-Variable-latin.woff2',
  weight: '100 800',
  variable: '--font-mono',
  display: 'swap',
  fallback: ['ui-monospace', 'monospace'],
})

export const metadata: Metadata = {
  title: 'VES | Vincere Engineering Services: Engineering the future',
  description:
    'Vincere Engineering Services (VES) designs and handles domestic and industrial wiring, electrical design, AI, IoT, software and mechanical design, and is building ELEC-HUB, a low-voltage electrical installation calculator.',
  keywords: ['VES', 'Vincere Engineering Services', 'electrical wiring', 'industrial wiring', 'electrical design', 'BS 7671', 'ELEC-HUB', 'IoT', 'AI', 'software'],
  authors: [{ name: 'Vincere Engineering Services' }],
  icons: {
    icon: [{ url: '/WHITE.png', sizes: '32x32', type: 'image/png' }],
    shortcut: '/WHITE.png',
    apple: [{ url: '/WHITE.png', sizes: '180x180', type: 'image/png' }],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script async src="https://accounts.google.com/gsi/client"></script>
        <link rel="preload" href="/elechub.mp4" as="video" type="video/mp4" />
      </head>
      <body className={`${inter.variable} ${poppins.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased bg-canvas text-ink`}>
        <Providers>
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
