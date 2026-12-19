import type { Metadata, Viewport } from 'next';
import { Hanken_Grotesk, Young_Serif } from 'next/font/google';
import type { ReactNode } from 'react';
import { SITE_URL } from '@/content/site';
import '@/styles/globals.css';
import '@/styles/pages.css';

const hanken = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-hanken' });
const youngSerif = Young_Serif({ subsets: ['latin'], weight: '400', variable: '--font-young-serif' });

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  verification: process.env.META_DOMAIN_VERIFICATION ? { other: { 'facebook-domain-verification': process.env.META_DOMAIN_VERIFICATION } } : undefined,
};
export const viewport: Viewport = { themeColor: '#08332B' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${hanken.variable} ${youngSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
