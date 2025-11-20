import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  metadataBase: new URL('https://rukos.vercel.app'),
  title: {
    default: 'Studio Rukovanjski — Graphic Design Studio',
    template: '%s | Studio Rukovanjski',
  },
  description: 'Independent graphic design studio specializing in visual identities, packaging design, and editorial design. Based in Croatia, serving clients across the region.',
  keywords: ['graphic design', 'visual identity', 'packaging design', 'editorial design', 'Croatia', 'branding', 'design studio', 'grafički dizajn', 'vizualni identitet'],
  authors: [{ name: 'Studio Rukovanjski' }],
  creator: 'Studio Rukovanjski',
  publisher: 'Studio Rukovanjski',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['hr_HR'],
    url: 'https://rukos.vercel.app',
    siteName: 'Studio Rukovanjski',
    title: 'Studio Rukovanjski — Graphic Design Studio',
    description: 'Independent graphic design studio specializing in visual identities, packaging design, and editorial design.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Studio Rukovanjski — Graphic Design Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Studio Rukovanjski — Graphic Design Studio',
    description: 'Independent graphic design studio specializing in visual identities, packaging design, and editorial design.',
    images: ['/og-image.jpg'],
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
  alternates: {
    canonical: 'https://rukos.vercel.app',
    languages: {
      'en': 'https://rukos.vercel.app',
      'hr': 'https://rukos.vercel.app?lang=hr',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/fonts/TyponineSansPro Normal.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/TyponineSansPro Medium.otf"
          as="font"
          type="font/otf"
          crossOrigin="anonymous"
        />
      </head>
      <body suppressHydrationWarning>
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
