import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';

import { siteConfig } from '@constants/site';
import { ThemeProvider } from '@contexts/ThemeContext';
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
      <body className={`${outfit.className} grid min-h-screen bg-white duration-300 transition-colors dark:bg-gray-900 font-sans antialiased`}>
        <ThemeProvider>
          <SidebarProvider>
            {children}
            <div id="modal-container" className="absolute" />
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
