import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Toaster } from '@/components/ui/toaster'

import localFont from "next/font/local";

const inter = localFont({
  src: [
    {
      path: "../../public/fonts/Inter/Inter-VariableFont_opsz,wght.ttf",
      style: "normal",
    },
    {
      path: "../../public/fonts/Inter/Inter-Italic-VariableFont_opsz,wght.ttf",
      style: "italic",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

// export const metadata = {
//   title: "Portfolio",
//   description: "Ngwa Frank's portfolio",
// };

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en" className={`${inter.variable}`}>
//       <body className="font-sans">{children}</body>
//     </html>
//   );
// }

// const inter = Inter({ 
//   subsets: ['latin'],
//   display: 'swap',
// })

export const metadata: Metadata = {
  title: 'Frank Neba - Full Stack Developer & AI Engineer',
  description: 'Experienced Full Stack Developer and AI Engineer specializing in React, Django, React Native, and Machine Learning. Building innovative digital solutions.',
  keywords: ['Full Stack Developer', 'AI Engineer', 'React', 'Django', 'React Native', 'Machine Learning', 'Web Development', 'Mobile Development'],
  authors: [{ name: 'Frank Neba' }],
  creator: 'Frank Neba',
  metadataBase: new URL('https://frankneba.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://frankneba.com',
    title: 'Frank Neba - Full Stack Developer & AI Engineer',
    description: 'Experienced Full Stack Developer and AI Engineer specializing in React, Django, React Native, and Machine Learning.',
    siteName: 'Frank Neba Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frank Neba - Full Stack Developer & AI Engineer',
    description: 'Experienced Full Stack Developer and AI Engineer specializing in React, Django, React Native, and Machine Learning.',
    creator: '@frankneba',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  )
}