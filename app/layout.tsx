import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata = {
  title: 'OC Dental Specialists - Dentist in Irvine, CA',
  description: 'Dental Specialists in Irvine, CA',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-white">{children}</body>
    </html>
  )
}

