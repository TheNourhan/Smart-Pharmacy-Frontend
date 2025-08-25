import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Smart Pharmacy',
  keywords: ['Smart Pharmacy', 'Pharmacy Management', 'Healthcare'],
  description: 'Smart Pharmacy is a comprehensive pharmacy management system designed to streamline operations, enhance patient care, and improve overall efficiency in healthcare settings.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
