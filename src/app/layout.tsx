import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import { ThemeProvider } from 'next-themes';

import Header from '@components/reusable/Header';
import { siteConfig } from '@constants/site';

import '@styles/globals.css';
import { SidebarProvider } from '../contexts/SidebarContext';

const outfit = Outfit({
  subsets: ['latin']
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`
  },
  metadataBase: new URL(siteConfig.url),
  description: siteConfig.description,
  keywords: [],
  authors: [],
  creator: '',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name
      }
    ]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={`${outfit.className} grid min-h-screen dark:bg-gray-900 font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SidebarProvider>
            <div className="relative flex h-full w-full flex-col">
              <Header />
              <div className="container grid max-w-screen-2xl flex-1">{children}</div>
            </div>
            <div id="modal-container" className="absolute" />
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
