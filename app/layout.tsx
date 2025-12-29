import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Gurvinder's Audio Adda - AI Assistant",
  description: 'Your digital guide to engaging audio stories in Hindi, Punjabi, and English',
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
