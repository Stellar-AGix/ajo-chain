import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = { title: 'AjoChain – Community Savings on Stellar', description: 'Digital rotating savings pools powered by Stellar' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" /></head>
      <body style={{ fontFamily: "'Outfit', sans-serif", background: '#0d1117', color: '#e6edf3', margin: 0 }}>{children}</body>
    </html>
  )
}
