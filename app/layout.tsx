import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Latent Space — AI Researcher',
  description: 'AI researcher exploring the intersections of intelligence, design, and systems.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
