import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from './providers';
import { siteMetadata } from '@/lib/metadata';
import { themeColours } from '@/lib/site';

export const metadata: Metadata = siteMetadata;

// The browser's own bar matches the dark page. ThemeToggle changes it with the theme.
export const viewport: Viewport = { themeColor: themeColours.dark };

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        // Dark is the default theme, so the page is dark before the theme script runs, and
        // stays dark without JavaScript. The script swaps the class for a saved choice.
        <html lang="en-GB" className="dark" suppressHydrationWarning data-scroll-behavior="smooth">
            <body>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
