import './globals.css'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/hooks/use-theme'
import { NavBar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import type { Metadata } from 'next'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Shivam Bhatia - Frontend Developer',
  description: 'Experienced Frontend Developer with 4+ years specializing in React.js, Next.js, and TypeScript. Building scalable web applications for banking, aviation, and government clients.',
  keywords: ['Frontend Developer', 'React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Web Development', 'Gurugram', 'India'],
  authors: [{ name: 'Shivam Bhatia' }],
  creator: 'Shivam Bhatia',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://shivambhatia.dev',
    title: 'Shivam Bhatia - Frontend Developer',
    description: 'Experienced Frontend Developer with 4+ years specializing in React.js, Next.js, and TypeScript. Building scalable web applications for banking, aviation, and government clients.',
    siteName: 'Shivam Bhatia Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shivam Bhatia - Frontend Developer',
    description: 'Experienced Frontend Developer with 4+ years specializing in React.js, Next.js, and TypeScript. Building scalable web applications for banking, aviation, and government clients.',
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
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider defaultTheme="dark" storageKey="shivam-portfolio-theme">
          <div className="relative flex min-h-screen flex-col">
            <NavBar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}