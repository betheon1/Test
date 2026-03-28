import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SkillSwap — Peer-to-Peer Skills Bartering Marketplace',
  description:
    'Trade your skills, not your money. SkillSwap connects people who want to exchange expertise — from coding to cooking, design to music, and everything in between.',
  keywords: [
    'skill exchange',
    'barter skills',
    'peer to peer',
    'skill swap',
    'learn new skills',
    'trade skills',
    'marketplace',
  ],
  openGraph: {
    title: 'SkillSwap — Trade Skills, Not Money',
    description:
      'The peer-to-peer marketplace where you exchange expertise instead of cash. Join the waitlist today.',
    url: 'https://skillswap.io',
    siteName: 'SkillSwap',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SkillSwap — Trade Skills, Not Money',
    description:
      'The peer-to-peer marketplace where you exchange expertise instead of cash.',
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
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}
