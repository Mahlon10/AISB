import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import {
  Geist,
  Geist_Mono,
  Space_Grotesk,
  Audiowide,
  Orbitron,
} from 'next/font/google'
import SiteHeader from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
})
const audiowide = Audiowide({
  variable: '--font-audiowide',
  weight: '400',
  subsets: ['latin'],
})
const orbitron = Orbitron({
  variable: '--font-orbitron',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'AI in Small Business — Research for Ghana&apos;s SMEs',
    template: '%s · AI in Small Business',
  },
  description:
    'A research group advancing applied and agentic AI for small businesses across Ghana. Explore our vision, team, products, and whitepaper.',
  generator: 'v0.app',
  icons: {
    icon: '/fav1.png?v=2',
    apple: '/fav1.png?v=2',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b120f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${audiowide.variable} ${orbitron.variable} bg-transparent`}
    >
      <body className="font-sans antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
