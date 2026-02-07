import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import { cookies as cookiesServer } from 'next/headers';

import { siteConfig } from '@constants/site';
import { AppProvider } from '@contexts/AppContext';
import { ThemeProvider, ThemeContextType } from '@contexts/ThemeContext';

import { SidebarProvider } from '../contexts/SidebarContext';

import '@styles/globals.css';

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

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookies = await cookiesServer();
  const themeCookie = cookies.get('theme')?.value;
  const initialTheme: ThemeContextType['theme'] = themeCookie === 'dark' ? 'dark' : 'light';
  return (
    <html lang="en" suppressHydrationWarning data-theme={initialTheme} className={initialTheme}>
      <head />
      <body className={`${outfit.className} grid min-h-screen bg-white duration-300 transition-colors dark:bg-gray-900 font-sans antialiased`}>
        <ThemeProvider initialTheme={initialTheme}>
          <SidebarProvider>
            <AppProvider>
              {children}
              <div id="modal-container" className="absolute" />
            </AppProvider>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
