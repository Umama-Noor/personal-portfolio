import type { Metadata } from 'next'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import BackToTop from '@/components/ui/back-to-top'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

export const metadata: Metadata = {
  title: 'Umama Noor | UI/UX Designer',
  description:
    'UI/UX Designer with 3+ years of experience crafting user-friendly websites and apps. Specializing in Figma, Adobe XD, design systems, prototyping, and user research across Metaverse, real estate, healthcare, and eCommerce.',
  keywords: [
    'UI/UX Designer',
    'Product Designer',
    'Figma Designer',
    'Adobe XD',
    'Wireframing',
    'Prototyping',
    'Design Systems',
    'User Research',
    'Umama Noor',
    'Portfolio',
    'Visual Design',
    'Mobile App Design',
  ],
  authors: [{ name: 'Umama Noor' }],
  creator: 'Umama Noor',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Umama Noor | UI/UX Designer',
    description:
      'UI/UX Designer crafting seamless, user-friendly experiences with Figma, Adobe XD, and a design-systems mindset.',
    siteName: 'Umama Noor Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Umama Noor | UI/UX Designer',
    description:
      'UI/UX Designer crafting seamless, user-friendly experiences with Figma and Adobe XD.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#0a0612" />
      </head>
      <body className="bg-[#0a0612] text-white antialiased overflow-x-hidden">
        {/* Noise Overlay */}
        <div className="noise-overlay" />
        {children}
        {/* Global Back to Top Button */}
        <BackToTop />
      </body>
    </html>
  )
}
