import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
    title: `${siteConfig.name} - ${siteConfig.title}`,
    description: siteConfig.description,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
        title: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.url,
        type: 'website',
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
            <body>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
